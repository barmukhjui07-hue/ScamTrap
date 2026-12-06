from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
from urllib.parse import urlparse

app = FastAPI(title="ScamTrap API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class MessageRequest(BaseModel):
    message: str

# Each signal has: words to look for, points added to the risk score,
# and a simple reason that AI Dadi can explain later.
SIGNAL_RULES = {
    "OTP request": {
        "words": ["otp", "one time password", "verification code", "cvv", "pin"],
        "points": 30,
        "reason": "It asks for a secret code (OTP/PIN/CVV). Real banks never ask for this.",
    },
    "Bank/KYC warning": {
        "words": ["kyc", "bank account", "account suspended", "account blocked", "update your pan"],
        "points": 20,
        "reason": "It mentions KYC or your bank account to scare you into acting.",
    },
    "Urgency": {
        "words": ["immediately", "urgent", "urgently", "within 24 hours", "last chance", "act now"],
        "points": 15,
        "reason": "It creates panic by saying you must act very fast.",
    },
    "Threat": {
        "words": ["will be blocked", "will be suspended", "legal action", "arrest", "penalty"],
        "points": 20,
        "reason": "It threatens you with a block, penalty, or legal trouble.",
    },
    "Payment request": {
        "words": ["send money", "pay now", "transfer", "processing fee", "registration fee"],
        "points": 25,
        "reason": "It asks you to send money.",
    },
    "Prize/lottery": {
        "words": ["lottery", "you have won", "lucky draw", "prize", "winner", "cashback"],
        "points": 25,
        "reason": "It says you won something. This is a very common trick.",
    },
    "Click-the-link push": {
        "words": ["click here", "click the link", "click below", "tap the link"],
        "points": 10,
        "reason": "It pushes you to click a link.",
    },
}

def analyse_message(message):
    """Returns the list of signal names found in the message."""
    text = message.lower()
    found = []

    for category, rule in SIGNAL_RULES.items():
        for word in rule["words"]:
            # \b makes sure we match whole words only
            pattern = r"\b" + re.escape(word) + r"\b"
            if re.search(pattern, text):
                found.append(category)
                break

    return found

def extract_phone_numbers(message):
    return re.findall(
        r'(?<!\d)(?:\+91[- ]?)?[6-9]\d{9}(?!\d)',
        message
    )

def extract_urls(message):
    return re.findall(
        r'(https?://\S+|www\.\S+)',
        message,
        flags=re.IGNORECASE
    )

def extract_upi_ids(message):
    pattern = r'\b[a-zA-Z0-9._-]+@[a-zA-Z][a-zA-Z0-9]{2,}\b'
    return re.findall(pattern, message)

def calculate_risk(signals, urls, phone_numbers, upi_ids):
    """Adds up points and builds a list of simple reasons."""
    score = 0
    reasons = []

    for name in signals:
        score += SIGNAL_RULES[name]["points"]
        reasons.append(SIGNAL_RULES[name]["reason"])

    if urls:
        score += 15
        reasons.append("It contains a link. Scammers use fake links to steal information.")
    if upi_ids:
        score += 10
        reasons.append("It contains a UPI ID, which may be used to collect money from you.")
    if phone_numbers:
        score += 10
        reasons.append("It asks you to contact a phone number.")

    score = min(score, 100)

    if score >= 60:
        level = "High"
    elif score >= 30:
        level = "Medium"
    else:
        level = "Low"

    return score, level, reasons

@app.get("/")
def home():
    return {"message": "ScamTrap API is running!"}

@app.post("/analyse-message")
def analyse(request: MessageRequest):
    message = request.message

    signals = analyse_message(message)
    phone_numbers = extract_phone_numbers(message)
    upi_ids = extract_upi_ids(message)
    urls = extract_urls(message)

    score, level, reasons = calculate_risk(signals, urls, phone_numbers, upi_ids)

    return {
        "suspicious_indicators": signals,
        "phone_numbers": phone_numbers,
        "upi_ids": upi_ids,
        "urls": urls,
        "risk_score": score,
        "risk_level": level,
        "reasons": reasons,
    }
class UrlRequest(BaseModel):
    url: str
@app.post("/analyse-url")
def analyse_url(request: UrlRequest):
    raw = request.url.strip()

    if not raw:
        return {
            "risk_score": 0,
            "risk_level": "Low",
            "reasons": ["No URL was provided."],
            "normalized_domain": "",
        }

    normalized_input = raw if raw.startswith(("http://", "https://")) else f"http://{raw}"
    parsed = urlparse(normalized_input)
    hostname = parsed.hostname or ""
    hostname = hostname.lower()

    is_https = raw.lower().startswith("https://")
    has_ip_address = bool(re.match(r"^\d{1,3}(\.\d{1,3}){3}$", hostname))
    has_suspicious_tld = hostname.endswith((".xyz", ".top", ".click", ".shop", ".work"))
    has_many_hyphens = hostname.count("-") >= 3

    score = 0
    reasons = []

    if not is_https:
        score += 15
        reasons.append("The URL does not use HTTPS.")

    if has_ip_address:
        score += 25
        reasons.append("The website uses an IP address instead of a domain name.")

    if has_suspicious_tld:
        score += 20
        reasons.append("The domain uses a TLD that is sometimes seen in suspicious links.")

    if has_many_hyphens:
        score += 15
        reasons.append("The domain contains many hyphens.")

    score = min(score, 100)

    if score >= 50:
        level = "High"
    elif score >= 20:
        level = "Medium"
    else:
        level = "Low"

    return {
        "risk_score": score,
        "risk_level": level,
        "reasons": reasons,
        "normalized_domain": hostname,
    }