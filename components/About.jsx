import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/motionVariants';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                As an experienced Audit Project Manager at KPMG Maldives, I bring precision, 
                analytical thinking, and leadership to every project. With a strong background 
                in financial auditing and project management, I ensure compliance and excellence 
                in all deliverables.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                My expertise spans across risk assessment, financial analysis, team leadership, 
                and client relationship management. I am passionate about maintaining the highest 
                standards of professional integrity while driving operational efficiency.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-bold text-accent-light dark:text-accent-dark">5+</h3>
                <p className="text-gray-600 dark:text-gray-400">Years Experience</p>
              </div>
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-bold text-accent-light dark:text-accent-dark">50+</h3>
                <p className="text-gray-600 dark:text-gray-400">Projects Completed</p>
              </div>
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-bold text-accent-light dark:text-accent-dark">15+</h3>
                <p className="text-gray-600 dark:text-gray-400">Team Members Led</p>
              </div>
              <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-2xl font-bold text-accent-light dark:text-accent-dark">100%</h3>
                <p className="text-gray-600 dark:text-gray-400">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}