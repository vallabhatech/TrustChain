import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
            Education
          </h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="flex items-start gap-6">
              <div className="bg-gradient-to-br from-pastel-purple to-pastel-pink p-4 rounded-2xl">
                <FaGraduationCap className="text-4xl text-gray-800" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  Bachelor of Technology in Computer Science Engineering
                </h3>
                <p className="text-xl text-purple-600 font-semibold mb-4">
                  CVR College of Engineering
                </p>
                <div className="flex flex-col md:flex-row gap-4 text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <FaCalendar className="text-purple-500" />
                    <span>Expected Graduation: 2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-purple-500" />
                    <span>Hyderabad, India</span>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Pursuing a comprehensive curriculum in computer science with focus on 
                  software engineering, data structures, algorithms, web development, 
                  and emerging technologies. Actively participating in coding competitions 
                  and technical workshops to enhance practical skills.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
