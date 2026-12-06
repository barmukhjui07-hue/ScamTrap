import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'scamtrap_dadi_mascot_data_url';

interface DadiMascotContextValue {
  mascotSrc: string | null;
  uploadError: string | null;
  uploadMascotFile: (file: File) => void;
  clearMascot: () => void;
}

const DadiMascotContext = createContext<DadiMascotContextValue | undefined>(undefined);

export function DadiMascotProvider({ children }: { children: React.ReactNode }) {
  const [mascotSrc, setMascotSrc] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    // Also support dropping an exact file at public/ai-dadi.png if the user adds it to the repo
    if (mascotSrc) return;
    let active = true;
    const probe = new Image();
    probe.onload = () => {
      if (active) setMascotSrc('/ai-dadi.png');
    };
    probe.src = '/ai-dadi.png';
    return () => {
      active = false;
    };
  }, [mascotSrc]);

  const uploadMascotFile = (file: File) => {
    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a PNG, JPG, WebP, or GIF image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image file is larger than 5 MB. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) {
        setUploadError('Could not read the selected image.');
        return;
      }
      setMascotSrc(result);
      try {
        localStorage.setItem(STORAGE_KEY, result);
      } catch {
        // Ignore storage quota errors while keeping in-memory display working
      }
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  const clearMascot = () => {
    setMascotSrc(null);
    setUploadError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <DadiMascotContext.Provider value={{ mascotSrc, uploadError, uploadMascotFile, clearMascot }}>
      {children}
    </DadiMascotContext.Provider>
  );
}

export function useDadiMascot() {
  const ctx = useContext(DadiMascotContext);
  if (!ctx) {
    throw new Error('useDadiMascot must be used inside DadiMascotProvider');
  }
  return ctx;
}
