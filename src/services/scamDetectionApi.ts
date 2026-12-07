import {
  AnalyzeMessageRequest,
  AnalyzeMessageResponse,
  AnalyzeUrlRequest,
  AnalyzeUrlResponse,
  ExtractedPhone,
  ExtractedUrl,
  SampleSmsPreset,
  SampleUrlPreset,
  SuspiciousIndicator,
  UrlCheckDetail,
} from '../types/scamtrap';

/**
 * ScamTrap Frontend API Adapter
 * --------------------------------------------------------------------------
 * This module is intentionally structured so you can swap the demo functions
 * below with real `fetch(...)` calls to your Python / Streamlit API backend
 * (for example, FastAPI/Flask wrapping your existing Streamlit detection logic)
 * without changing any React UI components.
 *
 * Example future integration:
 *   const res = await fetch(`${API_BASE_URL}/api/analyze-message`, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   return res.json();
 */

export const SAMPLE_SMS_PRESETS: SampleSmsPreset[] = [
  {
    id: 'bank-kyc',
    title: 'Urgent Bank KYC Notice',
    category: 'Banking Impersonation',
    message:
      'URGENT: Dear customer, your SBI bank account will be blocked within 24 hours due to pending KYC update. Click http://bit.ly/sbi-kyc-verify-now immediately or call +91-9820411923 to avoid suspension.',
  },
  {
    id: 'parcel-fee',
    title: 'Unpaid Parcel Delivery Fee',
    category: 'Delivery Scam',
    message:
      'IndiaPost Alert: Your package #IN4829 could not be delivered because the address is incomplete. Pay Rs. 25 redelivery fee within 12 hours at http://indiapost-track-help.xyz/pay or call 1800-555-0194.',
  },
  {
    id: 'prize-win',
    title: 'Unexpected Lottery Reward',
    category: 'Prize & Reward Trap',
    message:
      'Congratulations! Your mobile number won Rs. 5,00,000 in the Mega Festive Lucky Draw! Claim your prize today by sending your bank details & OTP on WhatsApp to +91 90123 45678 via https://claim-reward-fest.top/win.',
  },
  {
    id: 'friendly-reminder',
    title: 'Everyday Safe Reminder',
    category: 'Benign Example',
    message:
      'Hi beta, dinner is ready at 8 PM. Please pick up fresh coriander on your way home if the shop near the corner is still open.',
  },
];

export const SAMPLE_URL_PRESETS: SampleUrlPreset[] = [
  {
    id: 'short-link',
    title: 'Shortened Bank Link',
    category: 'Hidden Destination',
    url: 'http://bit.ly/sbi-kyc-verify-now',
  },
  {
    id: 'lookalike-domain',
    title: 'Lookalike Delivery Site',
    category: 'Suspicious Domain',
    url: 'http://indiapost-track-help.xyz/pay?id=4829',
  },
  {
    id: 'official-site',
    title: 'Official HTTPS Portal',
    category: 'Standard Format',
    url: 'https://www.rbi.org.in/commonman/English/Scripts/AgainstFraud.aspx',
  },
];

const URL_SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'cutt.ly', 'rb.gy'];

const SUSPICIOUS_TLDS = ['.xyz', '.top', '.click', '.tk', '.ml', '.ga', '.info', '.buzz'];

const DEMO_PATTERNS: Array<{
  id: string;
  label: string;
  regex: RegExp;
  severity: 'caution' | 'warning';
  explanation: string;
}> = [
  {
    id: 'urgency',
    label: 'Rushed or Fear-Based Urgency',
    regex: /\b(urgent|immediately|within \d+ hours?|blocked|suspended|last chance|act now|expire|today only)\b/i,
    severity: 'warning',
    explanation:
      'Scammers often push you to hurry so you do not have time to pause, double-check, or ask a family member.',
  },
  {
    id: 'credentials-otp',
    label: 'Requests Sensitive Details or OTP',
    regex: /\b(otp|pin|cvv|password|bank details|kyc|aadhaar|pan card|verify account)\b/i,
    severity: 'warning',
    explanation:
      'Real banks and government offices never ask you to share your OTP, PIN, or full banking details through a text link.',
  },
  {
    id: 'prize-money',
    label: 'Too-Good-To-Be-True Reward',
    regex: /\b(won|winner|lottery|lucky draw|prize|jackpot|free gift|cashback|rs\.?\s?[\d,]+)\b/i,
    severity: 'caution',
    explanation:
      'Unexpected prize messages are a classic trap used to collect personal information or small "processing" fees.',
  },
  {
    id: 'payment-pressure',
    label: 'Small Fee or Payment Request',
    regex: /\b(pay|fee|charge|redelivery|refund|claim|transfer)\b/i,
    severity: 'caution',
    explanation:
      'Asking for a tiny fee or offering an unexpected refund is often a way to steal card or UPI details on a fake page.',
  },
];

function extractPhoneNumbers(text: string): ExtractedPhone[] {
  const phoneRegex = /(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{3,4}\)?[\s-]?)?\d{3,5}[\s-]?\d{4,5}/g;
  const matches = text.match(phoneRegex) || [];
  const cleaned = Array.from(
    new Set(
      matches
        .map((item) => item.trim())
        .filter((item) => {
          const digits = item.replace(/\D/g, '');
          return digits.length >= 7 && digits.length <= 15;
        })
    )
  );

  return cleaned.map((value) => ({
    value,
    note: 'Found inside message text. Always verify official customer care numbers on the back of your card or official website instead of calling numbers from an SMS.',
  }));
}

function extractUrls(text: string): ExtractedUrl[] {
  const urlRegex = /(https?:\/\/[^\s]+|(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?)/gi;
  const matches = text.match(urlRegex) || [];
  const unique = Array.from(new Set(matches.map((m) => m.replace(/[.,!?;:]+$/, ''))));

  return unique.map((raw) => {
    const withProtocol = raw.startsWith('http://') || raw.startsWith('https://') ? raw : `http://${raw}`;
    let domain = raw;
    try {
      domain = new URL(withProtocol).hostname.toLowerCase();
    } catch {
      domain = raw.split('/')[0].toLowerCase();
    }
    const isShortener = URL_SHORTENERS.some((s) => domain === s || domain.endsWith(`.${s}`));
    const isHttps = raw.toLowerCase().startsWith('https://');

    let note = 'Inspect the domain carefully before opening.';
    if (isShortener) {
      note = 'Shortened link hides the final destination website.';
    } else if (!isHttps) {
      note = 'Uses unencrypted HTTP instead of HTTPS.';
    }

    return {
      value: raw,
      domain,
      isShortener,
      isHttps,
      note,
    };
  });
}

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Simulated Demo SMS Analyzer (clearly labeled as Demo Result).
 * Does NOT perform real ML/AI scam detection yet.
 */

export async function analyzeSmsMessage(
  request: AnalyzeMessageRequest
): Promise<AnalyzeMessageResponse> {
  const text = request.message.trim();

  const response = await fetch('https://scamtrap-1.onrender.com/analyse-message', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message: text }),
  });

  if (!response.ok) {
    throw new Error('ScamTrap Python API is not responding.');
  }

  const data: {
  suspicious_indicators: string[];
  phone_numbers: string[];
  upi_ids: string[];
  urls: string[];
  risk_score: number;
  risk_level: string;
  reasons: string[];
} = await response.json();

  const explanations: Record<string, string> = {
    'OTP request':
      'Never share your OTP with anyone. It can authorize sensitive transactions.',
    'Bank/KYC warning':
      'Scammers may impersonate banks and use KYC warnings to create fear.',
    'Urgency':
      'Scammers often rush people so they act without verifying the message.',
    'Threat':
      'Threatening account blocks or legal action can be used to pressure victims.',
    'Payment request':
      'Unexpected payment requests should always be verified independently.',
  };

  const indicators: SuspiciousIndicator[] =
    data.suspicious_indicators.map((item, index) => ({
      id: `python-indicator-${index}`,
      label: item,
      matchedText: item,
      explanation:
        explanations[item] ||
        'This message contains a pattern that deserves careful verification.',
      severity: 'warning',
    }));

  const phoneNumbers: ExtractedPhone[] = data.phone_numbers.map((value) => ({
    value,
    note: 'Found in the message. Verify the number independently before calling.',
  }));

  const urls: ExtractedUrl[] = data.urls.map((value) => {
    const normalized =
      value.startsWith('http://') || value.startsWith('https://')
        ? value
        : `http://${value}`;

    let domain = value;

    try {
      domain = new URL(normalized).hostname.toLowerCase();
    } catch {
      domain = value.split('/')[0].toLowerCase();
    }

    const isShortener = URL_SHORTENERS.some(
      (shortener) => domain === shortener || domain.endsWith(`.${shortener}`)
    );

    const isHttps = value.toLowerCase().startsWith('https://');

    return {
      value,
      domain,
      isShortener,
      isHttps,
      note: isShortener
        ? 'This shortened link may hide its destination.'
        : isHttps
          ? 'HTTPS is present, but it does not guarantee the website is safe.'
          : 'This link uses HTTP instead of HTTPS. Verify it carefully.',
    };
  });

  const riskLevel: AnalyzeMessageResponse['riskLevel'] =
  data.risk_level === 'High'
    ? 'high-caution'
    : data.risk_level === 'Medium'
      ? 'review-needed'
      : 'looks-calm';

const summaryTitle =
  data.risk_level === 'High'
    ? 'High risk: Multiple suspicious signals detected'
    : data.risk_level === 'Medium'
      ? 'Medium risk: Please review this message'
      : 'Low risk: No common warning patterns detected';

const summaryDescription =
  `ScamTrap calculated a risk score of ${data.risk_score}/100 using rule-based checks.`;

const dadiExplanation =
  data.reasons.length > 0
    ? `Beta, I found these warning signs: ${data.reasons.join(' ')} Please verify independently before acting.`
    : 'Beta, I did not find common warning signs. Still, verify unexpected messages independently.';
  return {
    isDemoResult: false,
    analyzedAt: formatTimeNow(),
    originalMessage: text,
    riskLevel,
    riskScore: data.risk_score,
    reasons: data.reasons,
    summaryTitle,
    summaryDescription,
    indicators,
    phoneNumbers,
    urls,
    dadiExplanation,
    nextSteps: [
      'Do not click unfamiliar links or call numbers from unexpected messages.',
      'Verify the message through the official bank or organization app.',
      'Never share your OTP, PIN, or passwords.',
    ],
  };
}

/**
 * Simulated Demo URL Inspector (clearly labeled as Demo Result).
 */
export async function analyzeUrl(request: AnalyzeUrlRequest): Promise<AnalyzeUrlResponse> {
  const response = await fetch('https://scamtrap-1.onrender.com/analyse-url', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url: request.url,
    }),
  });

  if (!response.ok) {
    throw new Error('URL analysis request failed.');
  }

  const data = await response.json();

  const riskLevel: AnalyzeUrlResponse['riskLevel'] =
    data.risk_level === 'High'
      ? 'high-caution'
      : data.risk_level === 'Medium'
        ? 'review-needed'
        : 'looks-calm';

  const summaryTitle =
    data.risk_level === 'High'
      ? 'High Risk: Several URL warning signs detected'
      : data.risk_level === 'Medium'
        ? 'Medium Risk: Please review this website'
        : 'Low Risk: No common URL warning patterns detected';

  const summaryDescription =
    `ScamTrap calculated a risk score of ${data.risk_score}/100 using rule-based URL checks.`;

  const reasons: string[] = data.reasons || [];

  const dadiAdvice =
    reasons.length > 0
      ? `Beta, I noticed these warning signs: ${reasons.join(' ')} Please verify the website independently before proceeding.`
      : 'Beta, I did not find common warning patterns in this URL. Still, please verify the website independently.';

  const checks: UrlCheckDetail[] = [
    {
      id: 'backend-risk-check',
      title: 'Backend URL Risk Check',
      finding:
        reasons.length > 0
          ? reasons.join(' ')
          : 'No common warning patterns were detected by our rule-based checks.',
      status:
        data.risk_level === 'High'
          ? 'warning'
          : data.risk_level === 'Medium'
            ? 'caution'
            : 'safe-note',
    },
  ];

  return {
    isDemoResult: false,
    analyzedAt: formatTimeNow(),
    submittedUrl: request.url.trim(),
    normalizedDomain: data.normalized_domain,
    riskLevel,
    riskScore: data.risk_score,
    reasons,
    summaryTitle,
    summaryDescription,
    checks,
    dadiAdvice,
    safeHabits: [
      'Read the website domain carefully before proceeding.',
      'Be cautious of domains with many hyphens or unfamiliar extensions.',
      'When in doubt, visit the organization’s official website by typing it yourself.',
    ],
  };
}
/**
 * Friendly AI Dadi Demo Conversation Helper
 */
export async function askAiDadi(
  userQuestion: string,
  contextMessage?: string
): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const q = userQuestion.toLowerCase();

  if (q.includes('clicked') || q.includes('tapped') || q.includes('already')) {
    return 'First, do not panic, beta — we will handle it step by step! If you clicked a suspicious link, close the browser tab right away and do NOT type any password, PIN, or OTP. If you shared bank or card details, call your bank using the official number on the back of your debit/credit card and tell a family member immediately.';
  }

  if (q.includes('urgency') || q.includes('hurry') || q.includes('24 hours') || q.includes('blocked')) {
    return 'Scammers love saying "Your account will be blocked in 24 hours!" because panic makes people act fast without thinking. Real banks give proper notice through official letters, apps, or branch visits — they never force you to click a random SMS link in a rush.';
  }

  if (q.includes('otp') || q.includes('pin') || q.includes('password')) {
    return 'Think of your OTP like the key to your front door, dear. Even a helpful bank employee or delivery person never needs your OTP to "cancel" a charge or "verify" your account. Never read an OTP out loud or type it into a link from a text message.';
  }

  if (q.includes('bank') || q.includes('kyc')) {
    return 'If an SMS claims to be from your bank about KYC or account suspension, do not use the link or phone number inside that text. Instead, open your official banking app on your phone, or call the trusted helpline printed on your passbook or bank card.';
  }

  if (contextMessage && contextMessage.trim().length > 0) {
    return `Looking gently at the message you pasted ("${contextMessage.slice(0, 65)}${contextMessage.length > 65 ? '...' : ''}"), my advice as AI Dadi is to stay calm and verify the sender independently. Remember, this is a demo preview reply — when connected to our full detection engine later, I will combine live checks with simple advice like this!`;
  }

  return 'That is a wonderful question, dear! As a beginner rule of thumb: pause whenever a message creates sudden fear or promises free rewards, check the sender carefully, and never share an OTP or click unfamiliar shortened links. (Note: This is a friendly demo preview response while our Python detection engine is being connected.)';
}
