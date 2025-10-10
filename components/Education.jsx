import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { staggerContainer, staggerContainerReverse, staggerChild } from '../utils/motionVariants';

export default function Education() {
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
  const education = [
    {
      degree: "Bachelor of Commerce (Accounting)",
      institution: "University of Colombo",
      year: "2015",
      description: "Specialized in Financial Accounting and Auditing"
    },
    {
      degree: "ACCA (Association of Chartered Certified Accountants)",
      institution: "ACCA Global",
      year: "2017",
      description: "Professional qualification in accounting and finance"
    }
  ];

  const certifications = [
    "Certified Internal Auditor (CIA)",
    "Project Management Professional (PMP)",
    "Risk Management Certification",
    "Financial Analysis Certification"
  ];

  return (
    <section id="education" className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileNotInView={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 0.2 }}
        >
          Education & Certifications
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileNotInView={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            viewport={{ amount: 0.2 }}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-900 dark:text-white">Education</h3>
            <motion.div 
              className="space-y-6"
              variants={scrollDirection === 'down' ? staggerContainer : staggerContainerReverse}
              initial="initial"
              whileInView="animate"
              whileNotInView="initial"
              viewport={{ amount: 0.2 }}
            >
              {education.map((edu, index) => (
                <motion.div 
                  key={index}
                  variants={staggerChild}
                  className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg"
                >
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{edu.degree}</h4>
                  <p className="text-accent-light dark:text-accent-dark font-medium mb-1">{edu.institution}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{edu.year}</p>
                  <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileNotInView={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.6 }}
            viewport={{ amount: 0.2 }}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-900 dark:text-white">Certifications</h3>
            <motion.div 
              className="grid gap-4"
              variants={scrollDirection === 'down' ? staggerContainer : staggerContainerReverse}
              initial="initial"
              whileInView="animate"
              whileNotInView="initial"
              viewport={{ amount: 0.2 }}
            >
              {certifications.map((cert, index) => (
                <motion.div 
                  key={index}
                  variants={staggerChild}
                  className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg border-l-4 border-accent-light dark:border-accent-dark"
                >
                  <p className="text-gray-900 dark:text-white font-medium">{cert}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}