import { motion } from 'framer-motion';
import { staggerContainer, staggerChild } from '../utils/motionVariants';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden">
      {/* Left Side - Light Gray */}
      <motion.div 
        className="absolute inset-0 bg-gray-200 dark:bg-gray-700"
        style={{
          clipPath: 'polygon(0 0, 60% 0, 45% 100%, 0 100%)'
        }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      
      {/* Right Side - Black */}
      <motion.div 
        className="absolute inset-0 bg-black dark:bg-gray-900"
        style={{
          clipPath: 'polygon(45% 0, 100% 0, 100% 100%, 60% 100%)'
        }}
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative z-10 min-h-screen flex">
        {/* Left Content */}
        <div className="w-1/2 flex items-center justify-center p-8">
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
              Yohan Rodrigo
            </motion.h1>
            <motion.p 
              variants={staggerChild}
              className="text-xl text-gray-600 dark:text-gray-400 mb-12 font-light"
            >
              Audit Project Manager / KPMG Maldives
            </motion.p>
            <motion.div 
              variants={staggerChild}
              className="flex space-x-4"
            >
              <a href="mailto:yohan@example.com" className="w-12 h-12 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
              </a>
              <a href="https://github.com" className="w-12 h-12 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd"/>
                </svg>
              </a>
              <a href="https://linkedin.com" className="w-12 h-12 bg-gray-800 dark:bg-gray-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd"/>
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Content - Profile Image */}
        <div className="w-1/2 flex items-center justify-center p-8">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="/YohanChathuranga.png" 
              alt="Yohan Rodrigo" 
              className="h-screen w-auto object-cover"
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