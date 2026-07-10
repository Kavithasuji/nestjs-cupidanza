import React from 'react';
import { motion } from 'framer-motion';

interface OrganizerCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glassmorphism?: boolean;
}

const OrganizerCard: React.FC<OrganizerCardProps> = ({
  children,
  className = '',
  hover = false,
  glassmorphism = false,
}) => {
  const baseStyles = 'bg-white rounded-16 shadow-md overflow-hidden';
  const hoverStyles = hover ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer' : '';
  const glassStyles = glassmorphism
    ? 'bg-white/70 backdrop-blur-md border border-white/20'
    : '';

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      className={`${baseStyles} ${hoverStyles} ${glassStyles} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default OrganizerCard;
