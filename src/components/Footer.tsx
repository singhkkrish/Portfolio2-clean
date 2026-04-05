import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/singhkkrish"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/krish-singh-6903652ba/"
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:krish212004singh@gmail.com"
    }
  ];

  return (
    <footer className="relative border-t border-border/30 bg-background/50 backdrop-blur-sm">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container px-6 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.a 
            href="#" 
            className="text-3xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            K<span className="gradient-text">S</span>
          </motion.a>
          
          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 rounded-full bg-muted/50 hover:bg-primary/20 border border-border/50 hover:border-primary/30 transition-all group"
                title={link.label}
              >
                <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>
          
          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-muted-foreground">
            <span>© {currentYear} Krish Singh.</span>                        
          </div>
          
          {/* Back to top */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, y: -2 }}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            Back to top
            <ArrowUpRight className="w-3 h-3" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
