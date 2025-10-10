import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { staggerContainer, staggerContainerReverse, staggerChild } from '../utils/motionVariants';

export default function Skills() {
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);
  const skills = [
    { name: "Financial Auditing", level: 95 },
    { name: "Risk Assessment", level: 90 },
    { name: "Project Management", level: 88 },
    { name: "Team Leadership", level: 92 },
    { name: "Client Relations", level: 85 },
    { name: "Compliance", level: 93 }
  ];

  return (
    <section id="skills" className="py-12 md:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileNotInView={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 0.2 }}
        >
          Skills
        </motion.h2>
        <motion.div 
          className="grid md:grid-cols-2 gap-8"
          variants={scrollDirection === 'down' ? staggerContainer : staggerContainerReverse}
          initial="initial"
          whileInView="animate"
          whileNotInView="initial"
          viewport={{ amount: 0.2 }}
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={staggerChild}
              className="mb-6"
            >
              <div className="flex justify-between mb-2">
                <span className="text-gray-900 dark:text-white font-medium">{skill.name}</span>
                <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <motion.div 
                  className="bg-accent-light dark:bg-accent-dark h-3 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  whileNotInView={{ width: 0 }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  viewport={{ amount: 0.2 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}