import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const MESSAGES = [
  { text: "Hoot hoot! 🦉 I'm Wiso, your study abroad guide!", emoji: "👋" },
  { text: "I'll help you plan your journey to Europe — totally FREE, no consultants needed!", emoji: "🌍" },
  { text: "Scroll down and I'll walk you through everything — costs, universities, visa & more!", emoji: "📚" },
];

function useTypingText(text: string, active: boolean, speed = 30) {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) return;
    indexRef.current = 0;
    setDisplayed('');
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.substring(0, indexRef.current + 1));
        indexRef.current += 1;
      } else {
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, speed);

    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [text, active, speed]);

  return { displayed, done: displayed.length === text.length };
}

export function MascotIntro() {
  const [visible, setVisible] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [bouncing, setBouncing] = useState(false);

  const currentMsg = MESSAGES[msgIndex];
  const { displayed, done } = useTypingText(currentMsg.text, visible && !dismissed, 28);

  // Show after a short delay on first visit
  useEffect(() => {
    const seen = sessionStorage.getItem('wiso-intro-seen');
    if (seen) return;
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  // Bounce the mascot when a new message starts
  useEffect(() => {
    if (visible) {
      setBouncing(true);
      const t = setTimeout(() => setBouncing(false), 600);
      return () => clearTimeout(t);
    }
  }, [msgIndex, visible]);

  const handleNext = () => {
    if (!done) return; // wait for typing to finish
    if (msgIndex < MESSAGES.length - 1) {
      setMsgIndex(i => i + 1);
    } else {
      handleDismiss();
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem('wiso-intro-seen', '1');
    setTimeout(() => setVisible(false), 500);
  };

  const isLast = msgIndex === MESSAGES.length - 1;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mascot-intro"
          initial={{ y: 180, opacity: 0 }}
          animate={{ y: dismissed ? 180 : 0, opacity: dismissed ? 0 : 1 }}
          exit={{ y: 180, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="fixed bottom-6 right-6 z-[999] flex items-end gap-3 pointer-events-none"
          style={{ maxWidth: 380 }}
        >
          {/* Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 20 }}
            className="pointer-events-auto relative bg-white rounded-3xl rounded-br-none shadow-2xl border border-indigo-100 p-5 mb-4 flex-1 overflow-hidden"
            style={{ minWidth: 248, boxShadow: '0 20px 50px -10px rgba(79,70,229,0.25), 0 4px 16px -4px rgba(0,0,0,0.08)' }}
          >
            {/* Gradient header strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 rounded-t-3xl" />

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {/* Progress dots */}
            <div className="flex gap-1.5 mb-3">
              {MESSAGES.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === msgIndex ? 'w-6 bg-primary' : i < msgIndex ? 'w-3 bg-primary/40' : 'w-3 bg-gray-200'
                  }`}
                />
              ))}
            </div>

            {/* Message */}
            <p className="text-gray-800 text-sm font-medium leading-relaxed pr-4 min-h-[3.5rem]">
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1em] bg-gray-700 ml-0.5 align-middle animate-cursor" />
              )}
            </p>

            {/* Action button */}
            <AnimatePresence>
              {done && (
                <motion.button
                  key={`btn-${msgIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={handleNext}
                  className={`mt-4 w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-200 active:scale-95 ${
                    isLast
                      ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-indigo-300/50 hover:shadow-indigo-400/60 hover:scale-[1.02]'
                      : 'bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-600 border border-indigo-100 hover:from-indigo-100 hover:to-violet-100'
                  }`}
                >
                  {isLast ? "🚀 Let's Start!" : 'Next →'}
                </motion.button>
              )}
            </AnimatePresence>

            {/* Bubble tail pointing to owl */}
            <div className="absolute -bottom-3 right-0 w-6 h-6 overflow-hidden">
              <div className="w-6 h-6 bg-white border-r border-b border-blue-100 rotate-45 translate-x-3 -translate-y-3" />
            </div>
          </motion.div>

          {/* Owl Mascot */}
          <motion.div
            className="pointer-events-auto flex-shrink-0 cursor-pointer select-none"
            animate={bouncing ? { y: [0, -18, 0], rotate: [0, -8, 8, 0] } : { y: [0, -8, 0] }}
            transition={
              bouncing
                ? { duration: 0.5, ease: 'easeInOut' }
                : { duration: 3, ease: 'easeInOut', repeat: Infinity }
            }
            onClick={done ? handleNext : undefined}
            title="Click to continue"
          >
            <div className="relative">
              <img
                src={`${import.meta.env.BASE_URL}images/wiso-v2.png`}
                alt="Wiso the Owl"
                className="w-28 h-28 object-contain"
                style={{ filter: 'drop-shadow(0 8px 28px rgba(99,60,240,0.45)) drop-shadow(0 2px 8px rgba(6,182,212,0.3))' }}
                draggable={false}
              />
              {/* Emoji expression bubble */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={msgIndex}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="absolute -top-2 -right-2 text-xl bg-white rounded-full w-9 h-9 flex items-center justify-center shadow-md border border-gray-100"
                >
                  {currentMsg.emoji}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
