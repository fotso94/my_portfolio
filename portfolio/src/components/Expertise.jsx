import React from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaCode, FaShieldAlt } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiDocker } from 'react-icons/si';

const Expertise = () => {
  const expertiseAreas = [
    {
      icon: FaAws,
      title: 'Cloud Architecture',
      subtitle: 'AWS Solutions Architect',
      description: 'Designing and implementing secure, scalable AWS GovCloud infrastructure with multi-account governance, hybrid cloud integration, and compliance-focused solutions.',
      skills: [
        'AWS GovCloud Architecture',
        'Multi-Account Strategy',
        'VPC & Networking (TGW, VPN)',
        'Serverless Solutions',
        'Data Lakes & Analytics',
        'Cost Optimization',
      ],
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: FaCode,
      title: 'Software Engineering',
      subtitle: 'Full-Stack Development',
      description: 'Building modern, scalable applications with expertise in Java/J2EE, microservices architecture, and cloud-native development using containerization and orchestration.',
      skills: [
        'Java/J2EE & Spring Boot',
        'Microservices Architecture',
        'React.js & TypeScript',
        'RESTful & SOAP APIs',
        'Database Design (RDS, DynamoDB)',
        'Event-Driven Architecture',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaShieldAlt,
      title: 'DevSecOps',
      subtitle: 'Security & Automation',
      description: 'Implementing comprehensive DevSecOps practices with Infrastructure as Code, CI/CD pipelines, security automation, and compliance enforcement for federal workloads.',
      skills: [
        'Terraform & CloudFormation',
        'CI/CD (Jenkins, CodePipeline)',
        'Kubernetes & EKS',
        'Security Automation',
        'Ansible Configuration Mgmt',
        'Compliance & Governance',
      ],
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="expertise" className="section-container bg-dark-900">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          My <span className="gradient-text">Expertise</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-3 gap-8">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="card group"
            >
              <div className={`bg-gradient-to-r ${area.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <area.icon className="text-white text-3xl" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{area.title}</h3>
              <p className="text-primary-500 font-semibold mb-4">{area.subtitle}</p>
              <p className="text-gray-400 mb-6 leading-relaxed">{area.description}</p>
              
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Key Skills:</h4>
                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="text-xs bg-dark-700 text-gray-300 px-3 py-1 rounded-full border border-dark-600 hover:border-primary-500 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { Icon: FaAws, name: 'AWS' },
              { Icon: SiKubernetes, name: 'Kubernetes' },
              { Icon: SiTerraform, name: 'Terraform' },
              { Icon: SiDocker, name: 'Docker' },
            ].map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="flex flex-col items-center"
              >
                <tech.Icon className="text-primary-500 text-5xl mb-2" />
                <span className="text-gray-400 text-sm">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Expertise;

