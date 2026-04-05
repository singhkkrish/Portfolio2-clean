import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { useRef } from 'react';

const EducationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="education" ref={sectionRef} className="py-32 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label">Background</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Education
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -8, scale: 1.01 }}
          className="glow-card p-10 md:p-12 max-w-4xl relative overflow-hidden"
        >
          {/* Gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary" />
          
          {/* Corner glows */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary to-accent opacity-20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-secondary to-primary opacity-20 blur-3xl" />
          
          <div className="flex items-start gap-8">
            <motion.div 
              className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0"
              whileHover={{ scale: 1.1, rotate: 10 }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ boxShadow: '0 0 30px hsl(var(--primary) / 0.4)' }}
            >
              <GraduationCap className="w-10 h-10 text-primary-foreground" />
            </motion.div>
            
            <div className="flex-1">
              <h3 className="text-2xl md:text-4xl font-bold mb-3">
                B.Tech in Information Technology
              </h3>
              <p className="text-xl text-primary mb-5 font-medium">
                IIIT Bhopal
              </p>
              
              <div className="flex flex-wrap gap-5 text-muted-foreground text-lg">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Bhopal, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>2023 - 2027</span>
                </div>
              </div>
              
              {/* Additional info cards */}
              <div className="grid sm:grid-cols-2 gap-6 mt-8 pt-8 border-t border-border/50">
                <motion.div 
                  className="p-6 rounded-2xl bg-muted/30 border border-border/30"
                  whileHover={{ scale: 1.03, y: -3 }}
                >
                  <div className="text-3xl font-bold gradient-text">Current</div>
                  <div className="text-base text-muted-foreground mt-1">2nd Year</div>
                </motion.div>
                <motion.div 
                  className="p-6 rounded-2xl bg-muted/30 border border-border/30"
                  whileHover={{ scale: 1.03, y: -3 }}
                >
                  <div className="text-3xl font-bold gradient-text">Focus</div>
                  <div className="text-base text-muted-foreground mt-1">Full Stack Development</div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
