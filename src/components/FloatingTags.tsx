import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingTag {
  id: number;
  label: string;
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
  delay: number;
  duration: number;
  opacity: number;
}

const tags = [
  'React.js', 'Node.js', 'MongoDB', 'TypeScript', 'Express.js',
  'Full Stack', 'REST API', 'Tailwind CSS', 'Redux', 'JWT',
  'MERN Stack', 'Git', 'JavaScript', 'C++', 'Razorpay',
  'Web Dev', 'Framer Motion', 'Bhopal', 'CodeChef', 'LeetCode',
];

const FloatingTags = () => {
  const [floatingTags, setFloatingTags] = useState<FloatingTag[]>([]);

  useEffect(() => {
    const generated: FloatingTag[] = tags.map((label, i) => {
      const angle = (i / tags.length) * Math.PI * 2;
      const radius = 25 + Math.random() * 30;
      return {
        id: i,
        label,
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        size: i < 5 ? 'lg' : i < 12 ? 'md' : 'sm',
        delay: Math.random() * 3,
        duration: 15 + Math.random() * 15,
        opacity: i < 8 ? 0.9 : 0.4 + Math.random() * 0.3,
      };
    });
    setFloatingTags(generated);
  }, []);

  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-sm px-5 py-2.5 font-semibold',
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingTags.map((tag) => (
        <motion.div
          key={tag.id}
          className={`floating-tag absolute ${sizeClasses[tag.size]}`}
          style={{
            left: `${tag.x}%`,
            top: `${tag.y}%`,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, tag.opacity, tag.opacity, 0],
            scale: [0.8, 1, 1, 0.8],
            x: [0, Math.random() * 60 - 30, Math.random() * 40 - 20, 0],
            y: [0, Math.random() * 60 - 30, Math.random() * 40 - 20, 0],
          }}
          transition={{
            duration: tag.duration,
            repeat: Infinity,
            delay: tag.delay,
            ease: 'easeInOut',
          }}
        >
          {tag.label}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingTags;
