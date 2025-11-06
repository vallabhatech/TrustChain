import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="min-h-screen py-20 px-4 bg-gradient-to-br from-pastel-blue to-pastel-green">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Hello! I'm Mahika
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                I'm a Computer Science Engineering student at CVR College of Engineering, 
                passionate about technology and innovation. Currently in my journey towards 
                graduating in 2027, I'm constantly exploring new technologies and building 
                projects that solve real-world problems.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                My interests span across web development, software engineering, and emerging 
                technologies. I believe in continuous learning and enjoy collaborating with 
                others to create impactful solutions.
              </p>
              <p className="text-gray-600 leading-relaxed">
                When I'm not coding, you'll find me exploring new tech trends, contributing 
                to open-source projects, or brainstorming the next big idea.
              </p>
            </div>
            
            <div className="space-y-4">
              <motion.div
                className="bg-gradient-to-r from-pastel-pink to-pastel-purple p-6 rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-xl font-semibold text-white mb-2">🎓 Education</h4>
                <p className="text-white/90">CSE Student at CVR College</p>
              </motion.div>
              
              <motion.div
                className="bg-gradient-to-r from-pastel-blue to-pastel-green p-6 rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-xl font-semibold text-white mb-2">💡 Interests</h4>
                <p className="text-white/90">Web Dev, Software Engineering, AI/ML</p>
              </motion.div>
              
              <motion.div
                className="bg-gradient-to-r from-pastel-yellow to-pastel-peach p-6 rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-xl font-semibold text-white mb-2">🎯 Goal</h4>
                <p className="text-white/90">Creating innovative tech solutions</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
