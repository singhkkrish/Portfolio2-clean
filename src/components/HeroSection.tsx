import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Github, Mail, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import FloatingTags from './FloatingTags';
import AnimatedDesktop from './AnimatedDesktop';

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const stats = [
    { value: "IIIT", label: "Bhopal", sublabel: "B.Tech IT '27" },
    { value: "1000+", label: "Users", sublabel: "Served" },
    { value: "3★", label: "CodeChef", sublabel: "Top 0.58%" },
    { value: "400+", label: "Problems", sublabel: "Solved" },
  ];

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden flex items-center">
      {/* Wellfound-style floating tags in background */}
      <FloatingTags />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/90 to-background pointer-events-none z-10" />
      
      <motion.div 
        style={{ y, opacity }}
        className="container px-6 py-4 relative z-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text */}
            <div className="text-center lg:text-left">
              
              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-4"
              >
                <span className="block text-foreground">Krish</span>
                <span className="block gradient-text">Singh</span>
              </motion.h1>
              
              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed"
              >
                Building scalable products with <span className="text-primary">React</span>, <span className="text-accent">Node.js</span> & <span className="text-secondary">MongoDB</span>. 
                Passionate about creating seamless digital experiences.
              </motion.p>
              
              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
              >
                <a 
                  href="https://github.com/singhkkrish" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline group"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a href="mailto:krish212004singh@gmail.com" className="btn-outline">
                  <Mail className="w-4 h-4" />
                  Email Me
                </a>
                <a 
                  href="https://drive.google.com/file/d/14VkR-rANkD5JYUreuBh26pOT0cfKxeab/view?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline group"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
                <a href="#contact" className="btn-gradient group">
                  Let's Connect
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>

            {/* Right side - Animated Desktop */}
            <div className="hidden lg:block">
              <AnimatedDesktop />
            </div>
          </div>
          
          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className="stat-card text-center py-4 md:py-6"
              >
                <div className="metric-value text-2xl md:text-3xl mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm font-medium text-foreground">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1.5"
        >
          <motion.div 
            animate={{ opacity: [0.5, 1, 0.5], y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
