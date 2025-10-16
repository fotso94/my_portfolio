import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaCloud, FaShieldAlt, FaRobot } from 'react-icons/fa';

const About = () => {
  const highlights = [
    {
      icon: FaCloud,
      title: '7+ Years',
      description: 'AWS Cloud Architecture',
    },
    {
      icon: FaCode,
      title: '14+ Years',
      description: 'IT Experience',
    },
    {
      icon: FaShieldAlt,
      title: 'Security First',
      description: 'DevSecOps Expert',
    },
    {
      icon: FaRobot,
      title: 'Automation',
      description: 'IaC & CI/CD Specialist',
    },
  ];

  return (
    <section id="about" className="section-container bg-dark-800">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              Transforming Cloud Infrastructure Through Automation
            </h3>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              I'm an <span className="text-primary-500 font-semibold">AWS Certified Solutions Architect Professional</span> and 
              <span className="text-primary-500 font-semibold"> DevSecOps Engineer</span> with a proven track record of designing, 
              deploying, and securing scalable cloud environments for mission-critical federal workloads.
            </p>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              With over 14 years in IT and a strong foundation in Java development, I've evolved into a cloud architecture 
              specialist who is passionate about <span className="text-primary-500 font-semibold">automation and innovation</span>. 
              My expertise spans AWS GovCloud, Infrastructure as Code, container orchestration, and implementing comprehensive 
              DevSecOps practices.
            </p>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Currently, I'm expanding my expertise in <span className="text-primary-500 font-semibold">AI/ML and GenAI solutions</span> on 
              AWS, building intelligent, secure, and automated cloud-native applications that push the boundaries of what's possible 
              in cloud computing.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              I'm deeply committed to securing cloud environments, ensuring adherence to federal compliance standards, 
              implementing least privilege principles, and maintaining continuous monitoring best practices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="card text-center"
              >
                <item.icon className="text-primary-500 text-5xl mx-auto mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

