import { motion } from 'framer-motion';
import { staggerContainer, staggerChild } from '../utils/motionVariants';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Desktop Split Background */}
      <motion.div 
        className="hidden md:block absolute inset-0 bg-gray-200 dark:bg-gray-700"
        style={{
          clipPath: 'polygon(0 0, 60% 0, 45% 100%, 0 100%)'
        }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      
      <motion.div 
        className="hidden md:block absolute inset-0 bg-black dark:bg-gray-900"
        style={{
          clipPath: 'polygon(45% 0, 100% 0, 100% 100%, 60% 100%)'
        }}
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Mobile Background */}
      <motion.div 
        className="md:hidden absolute inset-0 bg-white dark:bg-gray-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative z-10 min-h-screen flex flex-col md:flex-row">
        {/* Mobile Layout */}
        <div className="md:hidden w-full min-h-screen relative">
          {/* Full-width hero image */}
          <motion.div 
            className="w-full h-screen relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="/YohanChathuranga.webp" 
              alt="Yohan Rodrigo" 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="w-full h-full bg-gray-400 hidden items-center justify-center">
              <span className="text-8xl text-gray-600">👤</span>
            </div>
          </motion.div>
          
          {/* Diagonal gray overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gray-600 dark:bg-gray-700 transform -skew-y-3 origin-bottom-left"></div>
          
          {/* Content overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
            {/* Text content on left */}
            <motion.div 
              className="text-left z-10"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.p 
                variants={staggerChild}
                className="text-sm text-white dark:text-gray-200 mb-1 font-light"
              >
                Hi, I am
              </motion.p>
              <motion.h1 
                variants={staggerChild}
                className="text-2xl font-bold text-white dark:text-white mb-1 leading-tight"
              >
                Yohan Rodrigo
              </motion.h1>
              <motion.p 
                variants={staggerChild}
                className="text-xs text-white/80 dark:text-gray-300 font-light"
              >
                Audit Project Manager / KPMG Maldives
              </motion.p>
            </motion.div>
            
            {/* Social icons on right */}
            <motion.div 
              className="flex flex-col space-y-3 z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a href="mailto:yohan.chathu01@gmail.com" className="w-10 h-10 bg-white dark:bg-gray-200 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-4 h-4 text-gray-600 dark:text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/yohan-rodrigo/" className="w-10 h-10 bg-white dark:bg-gray-200 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <svg className="w-4 h-4 text-gray-600 dark:text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd"/>
                </svg>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Desktop Content */}
        <div className="hidden md:flex w-1/2 items-center justify-center p-8">
          <motion.div 
            className="text-left max-w-md"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.p 
              variants={staggerChild}
              className="text-2xl text-gray-800 dark:text-gray-300 mb-4 font-light"
            >
              Hi, I am
            </motion.p>
            <motion.h1 
              variants={staggerChild}
              className="text-6xl font-bold text-black dark:text-white mb-6 leading-tight"
            >
              Yohan Chathuranga Rodrigo
            </motion.h1>
            <motion.p 
              variants={staggerChild}
              className="text-xl text-gray-600 dark:text-gray-400 mb-12 font-light"
            >
              Audit Project Manager / KPMG Maldives
            </motion.p>
            
            {/* Desktop Social Icons */}
            <motion.div 
              variants={staggerChild}
              className="flex space-x-4"
            >
              <a href="mailto:yohan.chathu01@gmail.com" className="w-12 h-12 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/yohan-rodrigo/" className="w-12 h-12 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd"/>
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Profile Image */}
        <div className="hidden md:flex w-1/2 items-center justify-center p-8 overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 19% 100%)' }}>
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="/YohanChathuranga.webp" 
              alt="Yohan Rodrigo" 
              className="h-screen w-auto object-cover scale-x-[-1]"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="h-screen w-96 bg-gray-400 rounded-full hidden items-center justify-center">
              <span className="text-8xl text-gray-600">👤</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}