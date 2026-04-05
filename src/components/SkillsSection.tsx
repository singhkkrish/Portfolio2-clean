import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SkillsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Languages",
      skills: ["HTML", "CSS", "JavaScript", "C", "C++", "TypeScript"],
      gradient: "from-primary to-accent"
    },
    {
      title: "Frontend",
      skills: ["React.js", "Tailwind CSS", "Redux", "Framer Motion", "Lucide Icons", "React Router"],
      gradient: "from-accent to-secondary"
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST API", "JWT", "Razorpay", "Mailgun", "Twilio"],
      gradient: "from-secondary to-primary"
    },
    {
      title: "Tools & Libraries",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Multer", "bcryptjs", "ua-parser-js", "geoip-lite"],
      gradient: "from-primary via-accent to-secondary"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" ref={sectionRef} className="py-32 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label">Expertise</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Tech Stack
          </h2>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8 max-w-5xl"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -8 }}
              className="glow-card p-10 relative overflow-hidden group"
            >
              {/* Gradient accent line - thicker */}
              <div 
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${category.gradient}`}
              />
              
              {/* Corner glow effect */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-30 transition-opacity blur-3xl`} />
              
              <h3 className="text-xl font-semibold mb-8 flex items-center gap-4">
                <motion.span 
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.gradient}`}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ 
                      duration: 0.4, 
                      delay: catIndex * 0.15 + skillIndex * 0.08 
                    }}
                    whileHover={{ 
                      scale: 1.12,
                      y: -5,
                      boxShadow: "0 0 25px hsl(var(--primary) / 0.4)"
                    }}
                    className="skill-tag cursor-default text-base px-5 py-3"
                  >
                    {skill}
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

export default SkillsSection;
