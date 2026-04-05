import { motion, useInView } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const experiences = [
    {
      number: "01",
      title: "Twitter Clone",
      company: "Personal Project",
      date: "2026",
      description: "Full-stack Twitter clone with React, Node.js, Express & MongoDB featuring advanced auth, multi-language support (6 languages), subscription-based posting with Razorpay, audio tweets, push notifications, and browser-based login tracking.",
      tech: ["React 18", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Tailwind CSS", "Mailgun", "Twilio"],
      liveUrl: "https://twitterclone-frontend-bt0f.onrender.com",
      repoUrl: "https://github.com/singhkkrish/TWITTERCLONE",
      gradient: "from-primary to-accent"
    },
    {
      number: "02",
      title: "TraceIt - Lost & Found Platform",
      company: "Personal Project",
      date: "2025",
      description: "Engineered full-stack web application using MERN architecture with RESTful APIs, serving 1000+ active users with 99% uptime.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
      liveUrl: "https://traceit-frontend.onrender.com",
      repoUrl: "https://github.com/singhkkrish/TRACEIT",
      gradient: "from-accent to-secondary"
    },
    {
      number: "03",
      title: "Restaurant POS System",
      company: "Personal Project",
      date: "2025",
      description: "Constructed end-to-end POS solution with Redux Toolkit for state management, deployed on Render supporting 100+ concurrent users.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "Razorpay"],
      liveUrl: "https://restaurant-pos-frontend-8oj5.onrender.com/",
      repoUrl: "https://github.com/singhkkrish/Restaurant",
      gradient: "from-secondary to-primary"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="experience" ref={sectionRef} className="py-32 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label">Featured Work</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Projects
          </h2>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8 max-w-5xl"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glow-card p-10 md:p-12 relative group"
            >
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 overflow-hidden">
                <div className={`absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br ${exp.gradient} opacity-20 group-hover:opacity-40 transition-opacity blur-xl`} />
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 overflow-hidden">
                <div className={`absolute -bottom-10 -right-10 w-20 h-20 bg-gradient-to-br ${exp.gradient} opacity-20 group-hover:opacity-40 transition-opacity blur-xl`} />
              </div>
              
              {/* Number badge with gradient */}
              <motion.div 
                className={`absolute -top-5 -left-5 w-16 h-16 rounded-2xl flex items-center justify-center font-mono text-lg font-bold bg-gradient-to-br ${exp.gradient}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                style={{ boxShadow: '0 0 30px hsl(var(--primary) / 0.4)' }}
              >
                {exp.number}
              </motion.div>
              
              <div className="flex flex-wrap items-start justify-between gap-4 mb-8 pt-6">
                <div>
                  <h3 className="text-2xl md:text-4xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {exp.title}
                  </h3>
                  <div className="flex items-center gap-3 text-muted-foreground text-lg">
                    <span>{exp.company}</span>
                    <motion.span 
                      className="w-2 h-2 rounded-full bg-primary"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="font-mono">{exp.date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 relative z-20">
                  <a 
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-muted/50 hover:bg-muted hover:scale-110 transition-all border border-border/50 cursor-pointer"
                    title="View Repository"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href={exp.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 hover:from-primary/40 hover:to-secondary/40 hover:scale-110 hover:rotate-12 transition-all border border-primary/30 cursor-pointer"
                    style={{ boxShadow: '0 0 20px hsl(var(--primary) / 0.2)' }}
                    title="View Live Site"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </a>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg md:text-xl">
                {exp.description}
              </p>
              
              {/* Tech stack */}
              <div className="flex flex-wrap gap-3 mb-10">
                {exp.tech.map((tech, techIndex) => (
                  <motion.span 
                    key={tech} 
                    className="skill-tag text-base px-5 py-2.5"
                    whileHover={{ scale: 1.1, y: -3 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + techIndex * 0.05 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
              
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
