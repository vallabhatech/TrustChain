import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pastel-pink via-pastel-purple to-pastel-blue px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <motion.img
            src="/mahika.jpg"
            alt="Mahika Dachireddy"
            className="w-40 h-40 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-xl"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-gray-800 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Mahika Dachireddy
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            CSE Student | Tech Enthusiast | Problem Solver
          </motion.p>
          
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Passionate about building innovative solutions and exploring the endless possibilities of technology
          </motion.p>
        </motion.div>

        <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:scale-110 transform"
          >
            <Github className="w-6 h-6 text-gray-800" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:scale-110 transform"
          >
            <Linkedin className="w-6 h-6 text-blue-600" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:scale-110 transform"
          >
            <Twitter className="w-6 h-6 text-blue-400" />
          </a>
          <a
            href="mailto:mahika@example.com"
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 hover:scale-110 transform"
          >
            <Mail className="w-6 h-6 text-red-500" />
          </a>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a
            href="#about"
            className="inline-block px-8 py-3 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Learn More About Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
