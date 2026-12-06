import React, { useRef, useState } from 'react';
import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useDadiMascot } from '../context/DadiMascotContext';

interface DadiMascotFrameProps {
  variant?: 'hero' | 'homepage' | 'avatar';
  className?: string;
}

export function DadiMascotFrame({ variant = 'hero', className = '' }: DadiMascotFrameProps) {
  const { mascotSrc, uploadError, uploadMascotFile, clearMascot } = useDadiMascot();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadMascotFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadMascotFile(file);
    }
  };

  if (variant === 'avatar') {
    if (mascotSrc) {
      return (
        <div
          className={`h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#e5e0f5] bg-white dark:border-[#3b3175] dark:bg-[#1a163b] ${className}`}
        >
          <img
            src={mascotSrc}
            alt="AI Dadi mascot"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      );
    }

    return (
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d6e4ff] bg-[#eef5ff] text-xs font-semibold text-[#2563eb] dark:border-[#3b3175] dark:bg-[#221c4a] dark:text-[#c4b5fd] ${className}`}
        aria-label="AI Dadi avatar placeholder"
      >
        Dadi
      </div>
    );
  }

  if (variant === 'homepage') {
    return (
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative flex w-full items-start justify-end ${
          isDragging ? 'opacity-90' : ''
        } ${className}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload your AI Dadi mascot image"
        />

        {/* Soft ambient lavender/violet aura seamlessly integrated into the homepage canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 bottom-4 -z-10 w-3/4 rounded-full bg-[#c4b5fd]/35 blur-3xl dark:bg-[#7c5cff]/28"
        />

        {/* Cohesive composition: Speech Bubble BESIDE her face (left) + AI Dadi Mascot (right) */}
        <div className="relative flex w-full flex-col-reverse items-center gap-4 sm:flex-row sm:items-start sm:justify-end sm:gap-0">
          {/* Speech Bubble positioned beside AI Dadi's face, pointing directly toward her mouth */}
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[300px] rounded-[24px] border border-[#dcd2fa] bg-[#f4efff]/95 px-5 py-4 text-left shadow-[0_14px_38px_-10px_rgba(124,92,255,0.28)] backdrop-blur-md dark:border-[#6d52e8]/55 dark:bg-[#1d1642]/88 dark:shadow-[0_16px_46px_-10px_rgba(124,92,255,0.48)] sm:mt-8 sm:-mr-3 sm:w-[270px] lg:mt-10 lg:w-[285px]"
          >
            {/* Curved / triangular SVG tail pointing right directly toward AI Dadi's mouth on sm+ */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 24"
              className="pointer-events-none hidden sm:block absolute -right-[23px] top-12 h-6 w-7"
            >
              <path
                d="M 0 2 C 11 5, 20 8, 27 11 C 20 15, 11 18, 0 22 Z"
                className="fill-[#f4efff] dark:fill-[#1d1642]"
              />
              <path
                d="M 1 2 C 11 5, 20 8, 27 11 C 20 15, 11 18, 1 22"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-[#dcd2fa] dark:stroke-[#6d52e8]/60"
              />
            </svg>

            {/* Upward pointer toward her mouth when stacked on extra-small mobile screens */}
            <div
              aria-hidden="true"
              className="sm:hidden absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#dcd2fa] bg-[#f4efff] dark:border-[#6d52e8]/55 dark:bg-[#1d1642]"
            />

            <p className="font-display text-[15px] font-semibold text-[#4d32d1] dark:text-[#e9e4ff]">
              Namaste Beta! 💗
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#2d264d] dark:text-[#e2dcff]">
              Welcome to ScamTrap. Main hoon AI Dadi. Koi suspicious message ya link aaye, toh ghabrana mat. Aao, hum milkar uske scam ke signs samjhenge aur tumhe safe rakhenge!
            </p>
          </motion.div>

          {/* AI Dadi Mascot — borderless, larger, face-focused, naturally blended on the right */}
          <div className="relative flex shrink-0 flex-col items-center sm:items-end">
            {mascotSrc ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col items-center"
              >
                <img
                  src={mascotSrc}
                  alt="AI Dadi welcoming you to ScamTrap"
                  referrerPolicy="no-referrer"
                  className="h-[310px] w-auto max-w-[270px] object-contain object-top drop-shadow-[0_24px_38px_rgba(95,66,232,0.22)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] dark:drop-shadow-[0_24px_44px_rgba(124,92,255,0.36)] sm:h-[370px] sm:max-w-[300px] lg:h-[410px] lg:max-w-[320px]"
                />

                {/* Subtle hover/focus controls tucked gently below without any box or card */}
                <div className="mt-1 flex items-center gap-2.5 text-[11px] text-[#6e6a86] opacity-75 transition-opacity group-hover:opacity-100 focus-within:opacity-100 dark:text-[#9c94c2]">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:text-[#5f42e8] dark:hover:text-[#e9e4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Change image</span>
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={clearMascot}
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:text-[#1a1829] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa]"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex min-h-[260px] w-[240px] flex-col items-center justify-center px-3 py-6 text-center sm:min-h-[340px] sm:w-[260px]">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
                >
                  <ImagePlus className="h-4 w-4" />
                  <span>Upload AI Dadi Image</span>
                </button>
                <p className="mt-2.5 text-xs leading-relaxed text-[#6e6a86] dark:text-[#9c94c2]">
                  Drop your exact AI Dadi image here to place her naturally beside her welcome bubble.
                </p>
                {uploadError && (
                  <p className="mt-2 text-xs font-medium text-[#b91c1c] dark:text-[#fca5a5]" role="alert">
                    {uploadError}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-200 ${
        isDragging
          ? 'border-[#5f42e8] bg-[#f2eefc] dark:border-[#a78bfa] dark:bg-[#1e1945]'
          : 'border-[#e5e0f5] bg-white shadow-[0_12px_36px_-18px_rgba(95,66,232,0.18)] dark:border-[#2e2760] dark:bg-gradient-to-br dark:from-[#151231] dark:via-[#110f26] dark:to-[#131938] dark:shadow-[0_18px_48px_-16px_rgba(124,92,255,0.28)]'
      } ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload your AI Dadi mascot image"
      />

      {mascotSrc ? (
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex min-h-[280px] w-full flex-1 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#f8f7fc] to-[#eef5ff] p-4 dark:from-[#1a163a] dark:to-[#131b3a]">
            <img
              src={mascotSrc}
              alt="AI Dadi mascot"
              referrerPolicy="no-referrer"
              className="max-h-[300px] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ece8f8] pt-3.5 dark:border-[#272152]">
            <span className="text-xs text-[#6e6a86] dark:text-[#b8b2d8]">
              AI Dadi · Exact uploaded image
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#e5e0f5] bg-white px-3 py-1.5 text-xs font-medium text-[#1a1829] transition-colors hover:bg-[#f2eefc] dark:border-[#342c6b] dark:bg-[#1a163b] dark:text-[#e9e4ff] dark:hover:bg-[#262052] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#5f42e8] dark:text-[#a78bfa]" />
                Change Image
              </button>
              <button
                type="button"
                onClick={clearMascot}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#e5e0f5] bg-white px-3 py-1.5 text-xs font-medium text-[#6e6a86] transition-colors hover:bg-[#f8f7fc] hover:text-[#1a1829] dark:border-[#342c6b] dark:bg-[#1a163b] dark:text-[#b8b2d8] dark:hover:bg-[#262052] dark:hover:text-[#f5f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
                aria-label="Remove uploaded AI Dadi image"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[310px] flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#cfc6f0] bg-gradient-to-br from-[#f6f3fe] via-white to-[#eef5ff] px-6 py-8 text-center dark:border-[#3c3378] dark:from-[#1b1640] dark:via-[#13102b] dark:to-[#141c3d]">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e5e0f5] bg-white text-[#5f42e8] shadow-xs dark:border-[#3b3175] dark:bg-[#221c4a] dark:text-[#c4b5fd] dark:shadow-[0_0_24px_-6px_rgba(167,139,250,0.45)]">
            <ImagePlus className="h-6 w-6" />
          </div>
          <h3 className="font-display text-base font-semibold text-[#1a1829] dark:text-[#f5f3ff]">
            AI Dadi Mascot Showcase
          </h3>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#4e4a67] dark:text-[#b8b2d8]">
            Upload your exact AI Dadi mascot image here (or drag &amp; drop). It renders untouched across the homepage and chat.
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#5f42e8] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-[#4d32d1] hover:to-[#4338ca] dark:from-[#7c5cff] dark:to-[#6366f1] dark:shadow-[0_8px_24px_-6px_rgba(124,92,255,0.65)] dark:hover:from-[#8b6eff] dark:hover:to-[#7074ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f42e8] dark:focus-visible:outline-[#a78bfa] whitespace-nowrap shrink-0"
          >
            <ImagePlus className="h-4 w-4" />
            Upload AI Dadi Image
          </button>
          <p className="mt-3 text-xs text-[#6e6a86] dark:text-[#8e86b3]">
            PNG, JPG, or WebP · Kept locally in your browser
          </p>
          {uploadError && (
            <p className="mt-3 text-xs font-medium text-[#b91c1c] dark:text-[#fca5a5]" role="alert">
              {uploadError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
