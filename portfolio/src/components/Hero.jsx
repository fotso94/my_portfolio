import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaAws, FaDocker, FaReact } from 'react-icons/fa';
import { SiKubernetes, SiTerraform } from 'react-icons/si';

const Hero = () => {
  const floatingIcons = [
    { Icon: FaAws, delay: 0, position: 'top-20 left-10' },
    { Icon: SiKubernetes, delay: 0.2, position: 'top-40 right-20' },
    { Icon: FaDocker, delay: 0.4, position: 'bottom-40 left-20' },
    { Icon: SiTerraform, delay: 0.6, position: 'bottom-20 right-10' },
    { Icon: FaReact, delay: 0.8, position: 'top-60 right-40' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Animated Background Icons */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {floatingIcons.map(({ Icon, delay, position }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay,
              duration: 1,
              repeat: Infinity,
              repeatType: 'reverse',
              repeatDelay: 2,
            }}
            className={`absolute ${position}`}
          >
            <Icon className="text-primary-500 text-6xl" />
          </motion.div>
        ))}
      </div>

      <div className="section-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-primary-500 text-xl md:text-2xl font-semibold mb-4"
            >
              Hello, I'm
            </motion.h2>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl font-bold mb-6 text-white"
            >
              Stephane Fotso
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-6"
            >
              <h3 className="text-2xl md:text-3xl text-gray-300 mb-2">
                AWS Cloud Architect & DevSecOps Engineer
              </h3>
              <p className="text-lg text-gray-400">
                Passionate about <span className="gradient-text font-semibold">Automation</span> & Cloud Innovation
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-gray-400 text-lg mb-8 max-w-2xl"
            >
              7+ years of AWS expertise | 14+ years in IT | Specializing in secure, scalable cloud solutions 
              and infrastructure automation for mission-critical federal workloads.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <a href="#contact" className="btn-primary">
                Get In Touch
              </a>
              <a href="#projects" className="btn-secondary">
                View My Work
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-6"
            >
              <a
                href="https://linkedin.com/in/stephanefotso"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaLinkedin size={28} />
              </a>
              <a
                href="https://github.com/fotso94"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaGithub size={28} />
              </a>
              <a
                href="mailto:s92fotso@gmail.com"
                className="text-gray-400 hover:text-primary-500 transition-colors duration-300"
              >
                <FaEnvelope size={28} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(249, 115, 22, 0.3)',
                    '0 0 40px rgba(249, 115, 22, 0.5)',
                    '0 0 20px rgba(249, 115, 22, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="rounded-full overflow-hidden border-4 border-primary-500 w-64 h-64 md:w-96 md:h-96"
              >
                <img
                  src="/IMG_6015.jpeg"
                  alt="Stephane Fotso"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Decorative Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-24 h-24 border-4 border-primary-500 rounded-full opacity-20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-4 -left-4 w-32 h-32 border-4 border-primary-600 rounded-full opacity-20"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400"
        >
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

