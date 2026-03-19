import { motion } from "framer-motion";

interface FinalMessageProps {
  visible: boolean;
}

export const FinalMessage = ({ visible }: FinalMessageProps) => {
  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
    >
      <div className="text-center">
        <motion.h1
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-primary neon-glow animate-pulse-glow"
          style={{
            fontFamily: "'Arial Black', 'Helvetica Neue', sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          HAPPY
        </motion.h1>
        <motion.h1
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-primary neon-glow animate-pulse-glow mt-2"
          style={{
            fontFamily: "'Arial Black', 'Helvetica Neue', sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          BIRTHDAY
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-8"
        >
          <span className="text-2xl md:text-3xl text-primary/80 neon-glow-subtle font-bold">
            🎂 🎉 🎁
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};