import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const CursorFollower = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 200 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Main glow cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.5,
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Outer glow */}
        <div 
          className="absolute rounded-full"
          style={{
            width: 80,
            height: 80,
            left: -40,
            top: -40,
            background: `radial-gradient(circle, hsl(var(--primary) / 0.3), hsl(var(--secondary) / 0.1), transparent 70%)`,
            filter: 'blur(10px)',
          }}
        />
        {/* Inner core */}
        <div 
          className="absolute rounded-full"
          style={{
            width: 20,
            height: 20,
            left: -10,
            top: -10,
            background: `radial-gradient(circle, hsl(var(--primary)), hsl(var(--secondary)))`,
            boxShadow: `0 0 20px hsl(var(--primary) / 0.8), 0 0 40px hsl(var(--secondary) / 0.5)`,
          }}
        />
      </motion.div>

      {/* Trail particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
          style={{
            x: useSpring(cursorX, { damping: 30 + i * 5, stiffness: 150 - i * 20 }),
            y: useSpring(cursorY, { damping: 30 + i * 5, stiffness: 150 - i * 20 }),
            translateX: '-50%',
            translateY: '-50%',
            width: 12 - i * 2,
            height: 12 - i * 2,
            background: `radial-gradient(circle, hsl(var(--primary) / ${0.6 - i * 0.1}), hsl(var(--accent) / ${0.4 - i * 0.08}))`,
            boxShadow: `0 0 ${10 - i * 2}px hsl(var(--primary) / ${0.5 - i * 0.1})`,
          }}
          animate={{
            opacity: isVisible ? 0.8 - i * 0.15 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
      ))}
    </>
  );
};

export default CursorFollower;
