import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { useRef } from 'react';

const WorkExperienceSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const highlights = [
    "Built a full-stack app with React, Node.js, Express & MongoDB",
    "Implemented auth, payments, notifications & multi-language support",
    "Focused on security, scalability and real-world edge cases",
  ];

  return (
    <section id="work-experience" ref={sectionRef} className="py-32 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label">Career</div>
          <h2 className="text-4xl md:text-6xl font-bold">Experience</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -8, scale: 1.01 }}
          className="glow-card p-10 md:p-12 max-w-4xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary" />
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
              <Briefcase className="w-10 h-10 text-primary-foreground" />
            </motion.div>

            <div className="flex-1">
              <h3 className="text-2xl md:text-4xl font-bold mb-3">
                Full Stack Web Development Intern
              </h3>
              <p className="text-xl text-primary mb-5 font-medium">ElevanceSkills</p>

              <div className="flex flex-wrap gap-5 text-muted-foreground text-lg mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Dec 2025 – Jan 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Remote</span>
                </div>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Completed a Full Stack Web Development Internship, building a production-ready application and gaining hands-on experience in end-to-end system development.
              </p>

              <div className="space-y-4 pt-6 border-t border-border/50">
                {highlights.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground text-base">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                {["React", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Tailwind CSS"].map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="skill-tag text-base px-5 py-2.5"
                    whileHover={{ scale: 1.1, y: -3 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkExperienceSection;
