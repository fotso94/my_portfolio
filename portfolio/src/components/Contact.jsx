import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 's92fotso@gmail.com',
      link: 'mailto:s92fotso@gmail.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '202-360-2285',
      link: 'tel:+12023602285',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Silver Spring, MD 20903',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: FaLinkedin,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/stephanefotso',
      color: 'hover:text-blue-500',
    },
    {
      icon: FaGithub,
      name: 'GitHub',
      url: 'https://github.com/fotso94',
      color: 'hover:text-gray-400',
    },
  ];

  return (
    <section id="contact" className="section-container bg-dark-800">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-4"></div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, innovative projects, or partnerships in cloud architecture and DevSecOps.
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="bg-primary-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-primary-500 text-xl" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{item.label}</p>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-white font-semibold hover:text-primary-500 transition-colors duration-300"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      className={`bg-dark-700 w-12 h-12 rounded-lg flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 border border-dark-600 hover:border-primary-500`}
                    >
                      <social.icon className="text-2xl" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="card bg-gradient-to-br from-dark-800 to-dark-700"
            >
              <h3 className="text-2xl font-bold text-white mb-4">Let's Work Together</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                I'm currently available for consulting opportunities, cloud architecture projects, and DevSecOps implementations. 
                Whether you need help with AWS migrations, infrastructure automation, or security best practices, I'd love to hear from you.
              </p>
              
              <div className="space-y-4">
                <div className="bg-dark-900/50 p-4 rounded-lg border border-dark-600">
                  <h4 className="text-white font-semibold mb-2">Areas of Interest</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="text-primary-500">▹</span>
                      Cloud Architecture & Migration
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary-500">▹</span>
                      DevSecOps Implementation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary-500">▹</span>
                      Infrastructure Automation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary-500">▹</span>
                      GenAI & ML Solutions
                    </li>
                  </ul>
                </div>

                <a
                  href="mailto:s92fotso@gmail.com"
                  className="btn-primary w-full text-center block"
                >
                  Send Me an Email
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

