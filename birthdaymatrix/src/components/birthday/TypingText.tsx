import { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  onComplete?: () => void;
  speed?: number;
}

export const TypingText = ({
  text,
  onComplete,
  speed = 150,
}: TypingTextProps) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");
    let index = 0;

    const interval = setInterval(() => {
      index += 1;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);

        setTimeout(() => {
          onComplete?.();
        }, 1200);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-20">
      <h1 className="text-2xl md:text-4xl font-bold text-primary text-center px-6 leading-relaxed">
        {displayedText}
        <span className="animate-pulse">|</span>
      </h1>
    </div>
  );
};
``