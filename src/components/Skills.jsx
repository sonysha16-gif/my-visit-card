import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skills = ['Сайты', 'Боты', 'Приложения', 'Автоматизации'];

const Skills = () => {
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="text-center h-12 md:h-14">
      <AnimatePresence mode="wait">
        <motion.p
          key={skills[index]}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
          className="text-cyan-400 font-bold text-2xl md:text-3xl tracking-wide"
        >
          {skills[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default Skills;