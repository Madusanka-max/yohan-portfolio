import { motion } from 'framer-motion';
import { staggerContainer, staggerChild } from '../utils/motionVariants';

export default function Experience() {
  const experiences = [
    {
      title: "Senior Audit Project Manager",
      company: "KPMG Maldives",
      period: "2021 - Present",
      description: "Leading audit teams and managing complex financial audits for major clients across various industries."
    },
    {
      title: "Audit Manager",
      company: "KPMG Maldives",
      period: "2019 - 2021",
      description: "Managed audit engagements and supervised junior staff while ensuring quality deliverables."
    },
    {
      title: "Senior Auditor",
      company: "KPMG Maldives",
      period: "2017 - 2019",
      description: "Conducted detailed financial audits and risk assessments for diverse client portfolios."
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2 
          className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.h2>
        <motion.div 
          className="relative"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-accent-light dark:bg-accent-dark"></div>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              variants={staggerChild}
              className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                  <p className="text-accent-light dark:text-accent-dark font-semibold mb-2">{exp.company}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exp.period}</p>
                  <p className="text-gray-700 dark:text-gray-300">{exp.description}</p>
                </div>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent-light dark:bg-accent-dark rounded-full border-4 border-white dark:border-gray-900"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}