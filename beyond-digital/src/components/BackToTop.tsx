import { ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BackToTopProps {
  progress: number;
  visible: boolean;
  onClick: () => void;
}

export function BackToTop({ progress, visible, onClick }: BackToTopProps) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, Math.max(0, progress)));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={onClick}
          data-cursor="TOP"
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#101015]/80 backdrop-blur-xl flex items-center justify-center text-[#F5F5F7] shadow-[0_0_25px_rgba(139,92,246,0.28)] border border-white/10 hover:border-[#38BDF8]/60 transition-colors"
        >
          <svg className="absolute inset-0 -rotate-90" width="48" height="48" viewBox="0 0 48 48">
            <defs>
              <linearGradient id="topRingGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <circle cx="24" cy="24" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none" />
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="url(#topRingGrad)"
              strokeWidth="1.8"
              fill="none"
              strokeDasharray={circumference}
              style={{ strokeDashoffset: `calc(${circumference} * (1 - var(--page-progress, 0)))` }}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp size={16} className="relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
