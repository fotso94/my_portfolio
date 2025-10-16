import React from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaCertificate, FaShieldAlt, FaCloud } from 'react-icons/fa';
import { SiKubernetes, SiTerraform } from 'react-icons/si';

const Certifications = () => {
  const certifications = [
    {
      name: 'AWS Certified Solutions Architect Professional',
      issuer: 'Amazon Web Services',
      year: '2023',
      icon: FaAws,
      color: 'from-orange-500 to-yellow-500',
      featured: true,
    },
    {
      name: 'AWS Certified Security Specialty',
      issuer: 'Amazon Web Services',
      year: '2023',
      icon: FaShieldAlt,
      color: 'from-red-500 to-pink-500',
      featured: true,
    },
    {
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Cloud Native Computing Foundation',
      year: '2025',
      icon: SiKubernetes,
      color: 'from-blue-500 to-cyan-500',
      featured: true,
    },
    {
      name: 'HashiCorp Certified: Terraform Associate',
      issuer: 'HashiCorp',
      year: '2025',
      icon: SiTerraform,
      color: 'from-purple-500 to-indigo-500',
      featured: true,
    },
    {
      name: 'Microsoft Certified: Azure Administrator Associate (AZ-104)',
      issuer: 'Microsoft',
      year: '2025',
      icon: FaCloud,
      color: 'from-blue-600 to-blue-400',
      featured: true,
    },
    {
      name: 'Oracle Certified Professional Java SE7',
      issuer: 'Oracle',
      year: '2015',
      icon: FaCertificate,
      color: 'from-red-600 to-orange-600',
      featured: false,
    },
    {
      name: 'Cisco Certified CCNA V4',
      issuer: 'Cisco',
      year: '2009',
      icon: FaCertificate,
      color: 'from-blue-700 to-blue-500',
      featured: false,
    },
  ];

  const education = [
    {
      degree: 'Bachelor in Computer Science (Software Engineering)',
      institution: 'Adventist University',
      location: 'Nanga Eboko, Cameroon',
      year: '2011',
    },
    {
      degree: 'High School Diploma',
      institution: 'City of Palms',
      location: 'Douala, Cameroon',
      year: '2007',
    },
  ];

  return (
    <section id="certifications" className="section-container bg-dark-800">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Certifications & <span className="gradient-text">Education</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-12"></div>

        {/* Featured Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Professional Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.filter(cert => cert.featured).map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="card group relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`} />
                
                <div className="relative z-10">
                  <div className={`bg-gradient-to-r ${cert.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <cert.icon className="text-white text-3xl" />
                  </div>
                  
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
                    {cert.name}
                  </h4>
                  <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
                  <p className="text-primary-500 font-semibold text-sm">{cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Certifications */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Additional Certifications</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.filter(cert => !cert.featured).map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card flex items-center gap-4"
              >
                <div className={`bg-gradient-to-r ${cert.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <cert.icon className="text-white text-2xl" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{cert.name}</h4>
                  <p className="text-gray-400 text-sm">{cert.issuer} • {cert.year}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="card"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaCertificate className="text-primary-500 text-2xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-2">{edu.degree}</h4>
                    <p className="text-gray-400 text-sm mb-1">{edu.institution}</p>
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                    <p className="text-primary-500 font-semibold text-sm mt-2">{edu.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;

