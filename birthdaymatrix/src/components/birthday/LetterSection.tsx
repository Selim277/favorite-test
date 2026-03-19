"use client"

import { motion } from "framer-motion"

interface LetterSectionProps {
  visible: boolean
}

export const LetterSection = ({ visible }: LetterSectionProps) => {
  if (!visible) return null

  const letterText = `My Dearest Ashu,

On this very special day, I want you to know how incredibly grateful I am to have you in my life. Your birthday isn't just a celebration of another year - it's a celebration of all the joy, laughter, and beautiful memories you bring to this world.

You have this amazing ability to light up any room you enter, to make people smile even on their darkest days, and to spread kindness wherever you go. Your heart is pure gold, and your spirit is absolutely infectious.

Thank you for being the wonderful, amazing, absolutely fantastic person that you are. The world is so much brighter because you're in it.

Happy Birthday, beautiful soul (Ashu)!

With all my love and warmest wishes,
Form Sid`

  const fallingStars = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
    x: Math.random() * 100,
  }))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="
        fixed inset-0 z-30
        flex items-center justify-center
        bg-black/90
        overflow-y-auto
      "
    >      {/* 🌌 Background gradient */}

      {/* ★ Static stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-white-200 text-sm md:text-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
            }}
          >
            sid
          </motion.span>
        ))}
      </div>

      {/* ★ Falling stars */}
      {fallingStars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute text-white-200 text-lg pointer-events-none"
          style={{ left: `${star.x}%` }}
          initial={{ y: "-10vh" }}
          animate={{ y: "110vh" }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ★
        </motion.span>
      ))}

      {/* 💌 Letter */}
      <motion.div
        className="
          relative z-10
          w-full max-w-2xl
          mx-4 sm:mx-auto
          p-5 sm:p-8
          bg-black/60 backdrop-blur
          rounded-xl
          border border-white/20
          text-white text-center
        "
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <pre className="whitespace-pre-wrap font-serif text-sm sm:text-lg leading-relaxed">
          {letterText}
        </pre>
      </motion.div>
    </motion.div>
  )
}
