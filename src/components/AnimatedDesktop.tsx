import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const AnimatedDesktop = () => {
  const fullText = "Krish Singh";
  const subtitle = "Full Stack Developer";
  const [displayText, setDisplayText] = useState('');
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setShowSubtitle(true);
      }
    }, 120);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(blink);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative mx-auto"
      style={{ maxWidth: 480 }}
    >
      {/* Monitor */}
      <div className="relative">
        {/* Screen bezel */}
        <div
          className="rounded-2xl p-1"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.3), hsl(var(--secondary) / 0.4))',
          }}
        >
          <div className="bg-background rounded-xl overflow-hidden relative" style={{ aspectRatio: '16/10' }}>
            {/* Screen content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
              {/* Top bar */}
              <div className="absolute top-0 left-0 right-0 h-7 bg-muted/60 flex items-center px-3 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'hsl(0 80% 60%)' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'hsl(45 80% 60%)' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'hsl(var(--accent))' }} />
                <span className="text-[10px] text-muted-foreground ml-auto font-mono">portfolio.tsx</span>
              </div>

              {/* Code-like content */}
              <div className="text-center mt-4">
                <div className="text-xs text-muted-foreground font-mono mb-2 opacity-60">
                  {'// Welcome to my world'}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  <span className="gradient-text">{displayText}</span>
                  <span
                    className="inline-block w-0.5 h-7 ml-1 align-middle"
                    style={{
                      background: 'hsl(var(--primary))',
                      opacity: cursorVisible ? 1 : 0,
                    }}
                  />
                </h2>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showSubtitle ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-2"
                >
                  <span className="text-sm font-mono" style={{ color: 'hsl(var(--primary))' }}>
                    {'<'}<span className="text-accent">Developer</span>{' />'}
                  </span>
                </motion.div>

                {/* Floating code snippets */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showSubtitle ? 0.5 : 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mt-4 space-y-1 text-[10px] font-mono text-muted-foreground text-left mx-auto"
                  style={{ maxWidth: 200 }}
                >
                  <div><span className="text-secondary">const</span> <span className="text-accent">skills</span> = [</div>
                  <div className="pl-3">"React", "Node.js",</div>
                  <div className="pl-3">"MongoDB", "TypeScript"</div>
                  <div>];</div>
                </motion.div>
              </div>
            </div>

            {/* Screen glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center, hsl(var(--primary) / 0.08), transparent 70%)',
              }}
            />
          </div>
        </div>

        {/* Stand */}
        <div className="flex flex-col items-center">
          <div
            className="w-16 h-6"
            style={{
              background: 'linear-gradient(180deg, hsl(var(--border)), hsl(var(--muted)))',
            }}
          />
          <div
            className="w-28 h-2 rounded-b-lg"
            style={{
              background: 'linear-gradient(180deg, hsl(var(--muted)), hsl(var(--border)))',
            }}
          />
        </div>
      </div>

      {/* Ambient glow behind monitor */}
      <div
        className="absolute -inset-10 -z-10 blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(ellipse, hsl(var(--primary) / 0.4), hsl(var(--accent) / 0.2), transparent 70%)',
        }}
      />
    </motion.div>
  );
};

export default AnimatedDesktop;
