import React from 'react';
import { motion } from 'framer-motion';

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      
      style={{ 
        width: '100%',       
        minHeight: '100%',   
        display: 'flex',     
        flexDirection: 'column',
        flex: 1        
      }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;