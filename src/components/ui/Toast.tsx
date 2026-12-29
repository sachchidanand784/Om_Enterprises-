import { AnimatePresence, motion } from 'framer-motion';
import { useUI } from '../../context/UIContext';

export function Toast() {
  const { toastMessage } = useUI();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 bg-ink px-5 py-3 text-[12px] tracking-[0.02em] text-bone shadow-xl"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
