import { motion, useInView } from 'framer-motion';
import { Trophy, Star, Code, Award, Cloud } from 'lucide-react';
import { useRef } from 'react';

const AchievementsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const achievements = [
    {
      icon: Trophy,
      value: "1624",
      label: "CodeChef Rating",
      sublabel: "3-Star • singh_krish",
      gradient: "from-primary to-accent"
    },
    {
      icon: Star,
      value: "Top 0.58%",
      label: "Global Rank 164",
      sublabel: "CodeChef Starters 199",
      gradient: "from-primary to-accent"
    },
    {
      icon: Code,
      value: "400+",
      label: "Problems Solved",
      sublabel: "LeetCode & CodeChef",
      gradient: "from-accent to-secondary"
    },
    {
      icon: Award,
      value: "Top 10%",
      label: "Consistent Ranking",
      sublabel: "Multiple Contests",
      gradient: "from-secondary to-primary"
    },
    {
      icon: Cloud,
      value: "Certified",
      label: "Oracle OCI",
      sublabel: "AI Developer Pro",
      gradient: "from-secondary to-accent"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="achievements" ref={sectionRef} className="py-32 relative">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="section-label">Recognition</div>
          <h2 className="text-4xl md:text-6xl font-bold">
            Achievements
          </h2>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              variants={itemVariants}
              whileHover={{ 
                y: -12,
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="glow-card p-8 text-center group relative overflow-hidden"
            >
              {/* Animated background gradient on hover */}
              <motion.div 
                className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />
              
              {/* Corner accents */}
              <div className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br ${achievement.gradient} opacity-20 group-hover:opacity-40 transition-opacity blur-2xl`} />
              <div className={`absolute -bottom-10 -left-10 w-20 h-20 bg-gradient-to-br ${achievement.gradient} opacity-20 group-hover:opacity-40 transition-opacity blur-2xl`} />
              
              {/* Floating icon with gradient background */}
              <motion.div
                className={`w-18 h-18 rounded-3xl bg-gradient-to-br ${achievement.gradient} flex items-center justify-center mx-auto mb-6 relative`}
                style={{ width: 72, height: 72, boxShadow: '0 0 30px hsl(var(--primary) / 0.3)' }}
                whileHover={{ scale: 1.15, rotate: 10 }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
              >
                <achievement.icon className="w-9 h-9 text-primary-foreground" />
              </motion.div>
              
              <motion.div 
                className="text-4xl md:text-5xl font-bold mb-3"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {achievement.value}
              </motion.div>
              <div className="text-base font-medium text-foreground mb-2">
                {achievement.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {achievement.sublabel}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
