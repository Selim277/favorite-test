import { motion } from "framer-motion";

interface MemorySectionProps {
  visible: boolean;
}

export const MemorySection = ({ visible }: MemorySectionProps) => {
  if (!visible) return null;

  // Assuming 4 images are available in public folder: img1.jpg, img2.jpg, etc.
  const images = [
    "/img1.jpeg",
    "/img2.jpeg",
    "/img3.jpeg",
    "/img4.jpeg",
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="fixed inset-0 bg-black flex items-center justify-center z-30 pointer-events-none"
    >
      <div className="grid grid-cols-2 gap-4 p-8">
        {images.map((src, index) => (
          <motion.img
            key={index}
            src={src}
            alt={`Memory ${index + 1}`}
            className="w-full h-48 object-cover rounded-lg shadow-lg"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          />
        ))}
      </div>
    </motion.div>
  );
};
