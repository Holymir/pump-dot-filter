import React from 'react';
import { motion } from 'framer-motion';

interface CustomComponentProps {
  title: string;
  description: string;
}

const CustomComponent: React.FC<CustomComponentProps> = ({ title, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>{title}</h1>
      <p>{description}</p>
    </motion.div>
  );
};

export default CustomComponent;