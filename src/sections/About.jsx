import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
            About Me
          </h2>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg text-gray-700 mb-6 leading-relaxed"
            >
              Hello! I'm Mahika Dachireddy, a passionate Computer Science Engineering student 
              at CVR College of Engineering, expected to graduate in 2027. I have a deep interest 
              in software development, web technologies, and creating innovative solutions to 
              real-world problems.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-gray-700 mb-6 leading-relaxed"
            >
              I enjoy working with modern web frameworks and technologies, constantly learning 
              and exploring new tools to enhance my skill set. My goal is to leverage technology 
              to build impactful applications that make a difference.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-lg text-gray-700 leading-relaxed"
            >
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or working on personal projects that challenge me to grow 
              as a developer.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
