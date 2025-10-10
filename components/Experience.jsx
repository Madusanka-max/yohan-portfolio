import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Experience() {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const experienceSection = document.getElementById('experience');
      
      if (experienceSection) {
        const rect = experienceSection.getBoundingClientRect();
        const sectionHeight = rect.height;
        const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (sectionHeight + window.innerHeight)));
        const newIndex = Math.floor(scrollProgress * experiences.length);
        
        if (currentScrollY > lastScrollY) {
          // Scrolling down
          setVisibleIndex(Math.min(experiences.length - 1, newIndex));
        } else {
          // Scrolling up
          setVisibleIndex(Math.max(0, experiences.length - 1 - newIndex));
        }
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);
  const experiences = [

  {
    "title": "Audit Project Manager",
    "company": "KPMG Maldives",
    "period": "Apr 2023 – Present",
    "description": "Develop and execute comprehensive audit plans, set scopes, and timelines. Lead audit teams, conduct risk assessments, and perform substantive testing. Coordinate with the Information Risk Management team and other departments. Maintain regular client communication and present audit findings and recommendations. Mentor and develop team members while ensuring adherence to KPMG’s methodologies and maintaining high audit quality."
  },
  {
    "title": "Audit Supervisor",
    "company": "Ernst and Young Sri Lanka",
    "period": "May 2022 – Apr 2023",
    "description": "Oversee audit engagements to ensure efficiency and adherence to professional standards. Develop audit plans and supervise fieldwork to ensure effective execution. Lead and mentor audit teams, ensuring task allocation and quality compliance. Serve as the primary client contact, effectively communicating audit findings and recommendations. Ensure quality control by reviewing documentation for accuracy and compliance."
  },
  {
    "title": "Audit Supervisor",
    "company": "Ernst and Young Sri Lanka",
    "period": "Oct 2021 – May 2022",
    "description": "Led and supervised audit teams in planning, execution, and completion of audits across various industries. Served as the primary point of contact, ensuring clear communication and effectively addressing client concerns. Conducted detailed financial analysis, internal control evaluations, and substantive testing to detect control weaknesses and financial irregularities. Prepared and presented audit findings and recommendations to clients, management, and senior executives."
  },
  {
    "title": "Senior Accountant",
    "company": "Ernst and Young Sri Lanka",
    "period": "Sep 2020 – Oct 2021",
    "description": "Lead and manage audit engagements, ensuring compliance with professional standards and regulatory requirements. Develop and implement detailed audit plans, ensuring timely execution and quality control. Communicate audit findings, recommendations, and improvements to clients, maintaining strong client relationships."
  },
  {
    "title": "Audit Senior",
    "company": "Ernst and Young Sri Lanka",
    "period": "Nov 2019 – Sep 2020",
    "description": "Supervised and reviewed the work of junior staff, providing on-the-job training and performance feedback. Coordinated with clients to gather audit evidence, clarify issues, and deliver audit updates. Performed substantive and analytical procedures on financial statements and critical areas such as revenue, receivables, and provisions. Evaluated internal controls and provided recommendations for process improvements and risk mitigation."
  },
  {
    "title": "Audit Junior",
    "company": "Ernst and Young Sri Lanka",
    "period": "Feb 2019 – Nov 2019",
    "description": "Assisted in planning and performing audit engagements under the supervision of seniors, ensuring timely completion of assigned tasks. Supported the team in gathering audit evidence through client coordination and reviewing supporting documentation for accuracy and completeness. Communicated with clients to resolve basic audit queries and assisted in follow-up for pending information. Supported seniors in finalizing audit deliverables and preparing management letters highlighting control weaknesses and recommendations."
  }
  ];

  return (
    <section id="experience" className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-16 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.h2>
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-accent-light dark:bg-accent-dark"></div>
          <div className="md:hidden absolute left-6 w-1 h-full bg-accent-light dark:bg-accent-dark"></div>
          
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ 
                opacity: index === visibleIndex ? 1 : 0.3,
                y: index === visibleIndex ? 0 : 50,
                scale: index === visibleIndex ? 1 : 0.9,
                filter: index === visibleIndex ? 'blur(0px)' : 'blur(4px)'
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: 'blur(0px)'
              }}
              whileNotInView={{
                opacity: 0,
                y: 50,
                scale: 0.9,
                filter: 'blur(4px)'
              }}
              viewport={{ amount: 0.25 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative mb-8 md:mb-12"
            >
              <div className="md:hidden w-full pl-16">
                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                  <p className="text-accent-light dark:text-accent-dark font-semibold mb-2">{exp.company}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exp.period}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{exp.description}</p>
                </div>
              </div>
              
              <div className={`hidden md:flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{exp.title}</h3>
                    <p className="text-accent-light dark:text-accent-dark font-semibold mb-2">{exp.company}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{exp.period}</p>
                    <p className="text-gray-700 dark:text-gray-300">{exp.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent-light dark:bg-accent-dark rounded-full border-4 border-white dark:border-gray-800"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}