import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const educationData = [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "CVR College of Engineering",
      location: "Hyderabad, India",
      duration: "2023 - 2027",
      description: "Pursuing B.Tech with a focus on software development, algorithms, and emerging technologies.",
    },
  ];

  return (
    <section id="education" className="min-h-screen py-20 px-4 bg-gradient-to-br from-pastel-green to-pastel-yellow">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education
        </motion.h2>

        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-br from-pastel-purple to-pastel-pink rounded-xl">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {edu.degree}
                  </h3>
                  <h4 className="text-xl text-gray-700 mb-4">
                    {edu.institution}
                  </h4>
                  
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-5 h-5" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-5 h-5" />
                      <span>{edu.duration}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 bg-white rounded-2xl shadow-xl p-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Relevant Coursework
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Data Structures',
              'Algorithms',
              'Web Development',
              'Database Systems',
              'Operating Systems',
              'Computer Networks',
              'Software Engineering',
              'Object-Oriented Programming'
            ].map((course, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-r from-pastel-blue to-pastel-purple text-white px-4 py-3 rounded-lg text-center font-medium shadow-md"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {course}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
