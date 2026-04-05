import { motion } from 'framer-motion';

const MorphingBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Primary blob */}
      <motion.div
        className="blob blob-1 w-[600px] h-[600px] -top-48 -left-48"
        animate={{
          x: [0, 100, 50, 0],
          y: [0, 50, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Accent blob */}
      <motion.div
        className="blob blob-2 w-[500px] h-[500px] top-1/3 -right-48"
        animate={{
          x: [0, -80, -40, 0],
          y: [0, 80, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Secondary blob */}
      <motion.div
        className="blob blob-3 w-[400px] h-[400px] bottom-0 left-1/4"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -60, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Small floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          style={{
            width: Math.random() * 8 + 4,
            height: Math.random() * 8 + 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `linear-gradient(135deg, 
              hsl(var(--primary) / ${0.3 + Math.random() * 0.4}), 
              hsl(var(--accent) / ${0.3 + Math.random() * 0.4})
            )`,
          }}
          animate={{
            y: [0, -100 - Math.random() * 100, 0],
            x: [0, Math.random() * 100 - 50, 0],
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
        />
      ))}
    </div>
  );
};

export default MorphingBlobs;
