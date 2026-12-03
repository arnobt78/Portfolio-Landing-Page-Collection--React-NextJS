"use client";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Keep keyboard focus inside the consent dialog and return it when dismissed.
const Modal = ({ onDecline, onAccept }) => {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const buttons = dialogRef.current?.querySelectorAll("button");
    buttons?.[0]?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onDecline();
      } else if (event.key === "Tab" && buttons?.length) {
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onDecline]);

  return createPortal(
    <div className="fixed inset-0 z-[100] bg-background/60 backdrop-blur-sm flex items-center justify-center">
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="music-consent-title"
        className="bg-background/20 border border-accent/30 border-solid backdrop-blur-[6px] py-8 px-6 xs:px-10 sm:px-16 rounded shadow-glass-inset text-center space-y-8">
        <p id="music-consent-title" className="font-light">Do you like to play the background music?</p>
        <div className="flex items-center justify-center space-x-4">
          <button type="button" onClick={onAccept} className="px-4 py-2 border border-accent/30 border-solid hover:shadow-glass-sm rounded mr-2">Yes</button>
          <button type="button" onClick={onDecline} className="px-4 py-2 border border-accent/30 border-solid hover:shadow-glass-sm rounded">No</button>
        </div>
      </div>
    </div>,
    document.getElementById("my-modal"),
  );
};

// Storage is optional: private browsing can make localStorage unavailable.
function rememberConsent(value) {
  try {
    localStorage.setItem("musicConsent", String(value));
    localStorage.setItem("consentTime", new Date().toISOString());
  } catch {
    // The control continues to work for this visit without persistent storage.
  }
}

const Sound = () => {
  const audioRef = useRef(null);
  const soundButtonRef = useRef(null);
  const resumeCleanupRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const play = useCallback(() => {
    // Playback may be rejected by the browser; audio events reflect actual state.
    audioRef.current?.play().catch(() => setIsPlaying(false));
  }, []);

  // Browser storage is unavailable during server rendering, so consent is read after hydration.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let consent;
    let consentTime;
    try {
      consent = localStorage.getItem("musicConsent");
      consentTime = localStorage.getItem("consentTime");
    } catch {
      setShowModal(true);
      return;
    }
    if (!consentTime || !["true", "false"].includes(consent) ||
        Date.parse(consentTime) + 3 * 24 * 60 * 60 * 1000 <= Date.now() ||
        !Number.isFinite(Date.parse(consentTime))) {
      setShowModal(true);
      return;
    }
    if (consent !== "true") return;

    // Keep trying after a rejected play request until playback actually starts.
    const events = ["click", "keydown"];
    const resume = (event) => {
      // The sound button handles its own keyboard, touch and click interactions.
      if (soundButtonRef.current?.contains(event.target)) return;
      if (event.type === "keydown" && event.key === "Escape") return;
      if (audioRef.current?.paused) play();
    };
    events.forEach((event) => document.addEventListener(event, resume));
    const cleanup = () => events.forEach((event) => document.removeEventListener(event, resume));
    resumeCleanupRef.current = cleanup;
    return () => {
      cleanup();
      resumeCleanupRef.current = null;
    };
  }, [play]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const decline = useCallback(() => {
    audioRef.current?.pause();
    rememberConsent(false);
    setShowModal(false);
  }, []);
  const accept = useCallback(() => {
    rememberConsent(true);
    setShowModal(false);
    play();
  }, [play]);
  const toggle = () => {
    resumeCleanupRef.current?.();
    resumeCleanupRef.current = null;
    if (audioRef.current?.paused) {
      rememberConsent(true);
      play();
    } else {
      rememberConsent(false);
      audioRef.current?.pause();
    }
  };

  return (
    <div className="fixed top-4 right-2.5 xs:right-4 z-50 group">
      {showModal && <Modal onDecline={decline} onAccept={accept} />}
      <audio ref={audioRef} loop preload="none" onPlay={() => { resumeCleanupRef.current?.(); resumeCleanupRef.current = null; setIsPlaying(true); }} onPause={() => setIsPlaying(false)} onError={() => setIsPlaying(false)}>
        <source src="/audio/birds39-forest-20772.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      <motion.button
        ref={soundButtonRef}
        type="button"
        onClick={toggle}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="w-10 h-10 xs:w-14 xs:h-14 text-foreground rounded-full flex items-center justify-center cursor-pointer z-50 p-2.5 xs:p-4 custom-bg"
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
      >
        {isPlaying ? <Volume2 className="w-full h-full text-foreground group-hover:text-accent" strokeWidth={1.5} /> : <VolumeX className="w-full h-full text-foreground group-hover:text-accent" strokeWidth={1.5} />}
      </motion.button>
    </div>
  );
};

export default Sound;
