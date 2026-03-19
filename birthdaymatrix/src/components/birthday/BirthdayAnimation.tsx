import { useState, useCallback, useEffect } from "react";
import { MatrixRain } from "./MatrixRain";
import { ParticleText } from "./ParticleText";
import { FinalScreen } from "./FinalScreen";
import { AudioControl } from "./AudioControl";
import { ParticleImage } from "./ParticleImage";
import { TypingText } from "./TypingText";
import { LoginGate } from "./LoginGate";

type AnimationPhase =
  | "countdown-1"
  | "countdown-2"
  | "countdown-3"
  | "happy"
  | "birthday"
  | "to"
  | "you"
  | "final";

type ParticlePhase = "assembling" | "stable" | "exploding" | "hidden";

const SEQUENCE: { text: string; phase: AnimationPhase }[] = [
  { text: "1", phase: "countdown-1" },
  { text: "2", phase: "countdown-2" },
  { text: "3", phase: "countdown-3" },
  { text: "HAPPY", phase: "happy" },
  { text: "BIRTHDAY", phase: "birthday" },
  { text: "Ya Koky ❤️", phase: "to" },
  {
    text: "kol sana w enty tyba ya malooka w 3obal milion sana ya habibty w th''y kol el nfsk fih w tb'a sana helwa 3aliky yarb 3arf shofty kteer el sana dih w sana t'ila 3aliky bs enty adha w adod ya koky wana ins hfdl gmbk w nfdl sohab w e5wat daimn ins❤️ b3eed 3n enk bt5iby kteer el sarha y3ny 🫣 bs yala el lila 3ed b'a Enjoy your day ya maloka ❤️",
    phase: "you",
  },
];

export const BirthdayAnimation = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [particlePhase, setParticlePhase] =
    useState<ParticlePhase>("assembling");
  const [showFinal, setShowFinal] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showIntroImage, setShowIntroImage] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const currentSequence = SEQUENCE[currentIndex];

  // يبدأ الأنيميشن فقط بعد ما اللوجين ينجح
  useEffect(() => {
    if (!isUnlocked) return;

    const timer = setTimeout(() => {
      setHasStarted(true);
    }, 600);

    return () => clearTimeout(timer);
  }, [isUnlocked]);

  // لما الصورة تظهر قبل التايب، تستنى شوية وبعدها تروح لمرحلة الكتابة
  useEffect(() => {
    if (showIntroImage) {
      const timer = setTimeout(() => {
        setShowIntroImage(false);
        setCurrentIndex((prev) => prev + 1); // ينقل من "to" إلى "you"
        setParticlePhase("assembling");
      }, 4000); // مدة ظهور الصورة: 4 ثواني

      return () => clearTimeout(timer);
    }
  }, [showIntroImage]);

  const handlePhaseComplete = useCallback(() => {
    if (particlePhase === "assembling") {
      setParticlePhase("stable");
    } else if (particlePhase === "stable") {
      setParticlePhase("exploding");
    } else if (particlePhase === "exploding") {
      if (currentIndex < SEQUENCE.length - 1) {
        // لو خلصنا مرحلة "to" نعرض الصورة الأول قبل التايب إفكت
        if (currentSequence.phase === "to") {
          setParticlePhase("hidden");
          setShowIntroImage(true);
        } else {
          setCurrentIndex((prev) => prev + 1);
          setParticlePhase("assembling");
        }
      } else {
        setParticlePhase("hidden");
        setShowFinal(true);
      }
    }
  }, [particlePhase, currentIndex, currentSequence.phase]);

  const handleTypingComplete = useCallback(() => {
    setParticlePhase("hidden");
    setShowFinal(true);
  }, []);

  // لو اللوجين لسه ما نجحش، اعرض شاشة الدخول فقط
  if (!isUnlocked) {
    return <LoginGate onSuccess={() => setIsUnlocked(true)} />;
  }

  return (
    <div className="fixed inset-0 bg-background overflow-hidden">
      {/* Matrix rain background */}
      <MatrixRain opacity={showFinal ? 0.3 : 0.7} />

      {/* الصورة قبل الكتابة */}
      <ParticleImage
        src="/koky.jpeg"
        width={460}
        gap={2}
        floatDuration={1800}
        visible={showIntroImage}
      />

      {/* Particle text animation / Typing */}
      {hasStarted && !showFinal && currentSequence && !showIntroImage && (
        currentSequence.phase === "you" ? (
          <TypingText
            key={currentSequence.phase}
            text={currentSequence.text}
            onComplete={handleTypingComplete}
          />
        ) : (
          <ParticleText
            key={currentSequence.phase}
            text={currentSequence.text}
            phase={particlePhase}
            onPhaseComplete={handlePhaseComplete}
          />
        )
      )}

      {/* Final static message */}
      <FinalScreen visible={showFinal} />

      {/* Audio control */}
      <AudioControl autoPlay={false} />

      {/* Start prompt */}
      {!hasStarted && (
        <div className="fixed inset-0 flex items-center justify-center z-30">
          <div className="text-primary/60 text-lg animate-pulse">
            Loading...
          </div>
        </div>
      )}
    </div>
  );
};