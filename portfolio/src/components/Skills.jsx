import React from 'react';
import { motion } from 'framer-motion';
import {
  FaAws,
  FaDocker,
  FaJava,
  FaReact,
  FaPython,
  FaGitAlt,
  FaLinux,
  FaDatabase,
  FaCloud
} from 'react-icons/fa';
import {
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiSpring,
  SiMongodb,
  SiPostgresql,
  SiTypescript
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Cloud Platforms',
      skills: [
        { name: 'AWS', icon: FaAws, level: 95 },
        { name: 'AWS GovCloud', icon: FaAws, level: 90 },
        { name: 'Azure', icon: FaCloud, level: 75 },
      ],
    },
    {
      category: 'Infrastructure as Code',
      skills: [
        { name: 'Terraform', icon: SiTerraform, level: 90 },
        { name: 'CloudFormation', icon: FaAws, level: 85 },
        { name: 'Ansible', icon: SiAnsible, level: 85 },
      ],
    },
    {
      category: 'Containers & Orchestration',
      skills: [
        { name: 'Kubernetes', icon: SiKubernetes, level: 90 },
        { name: 'Docker', icon: FaDocker, level: 95 },
        { name: 'EKS', icon: SiKubernetes, level: 85 },
        { name: 'Helm', icon: SiKubernetes, level: 80 },
      ],
    },
    {
      category: 'CI/CD & DevOps',
      skills: [
        { name: 'Jenkins', icon: SiJenkins, level: 90 },
        { name: 'AWS CodePipeline', icon: FaAws, level: 85 },
        { name: 'Git', icon: FaGitAlt, level: 95 },
        { name: 'Linux', icon: FaLinux, level: 90 },
      ],
    },
    {
      category: 'Programming Languages',
      skills: [
        { name: 'Java/J2EE', icon: FaJava, level: 95 },
        { name: 'Python', icon: FaPython, level: 85 },
        { name: 'TypeScript', icon: SiTypescript, level: 80 },
        { name: 'JavaScript', icon: FaReact, level: 85 },
      ],
    },
    {
      category: 'Frameworks & Libraries',
      skills: [
        { name: 'Spring Boot', icon: SiSpring, level: 90 },
        { name: 'React.js', icon: FaReact, level: 85 },
        { name: 'Hibernate', icon: FaJava, level: 85 },
      ],
    },
    {
      category: 'Databases',
      skills: [
        { name: 'DynamoDB', icon: FaDatabase, level: 85 },
        { name: 'RDS', icon: FaDatabase, level: 90 },
        { name: 'MongoDB', icon: SiMongodb, level: 80 },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 85 },
      ],
    },
    {
      category: 'AWS Services',
      skills: [
        { name: 'EC2, VPC, S3', icon: FaAws, level: 95 },
        { name: 'Lambda, Step Functions', icon: FaAws, level: 90 },
        { name: 'EKS, ECS, Fargate', icon: FaAws, level: 90 },
        { name: 'IAM, Security Hub', icon: FaAws, level: 95 },
        { name: 'Glue, Athena, QuickSight', icon: FaAws, level: 80 },
        { name: 'Bedrock (GenAI)', icon: FaAws, level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="section-container bg-dark-900">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              className="card"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-dark-600 pb-3">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: skillIndex * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className="text-primary-500 text-xl" />
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.05 }}
                        className="bg-gradient-to-r from-primary-500 to-primary-600 h-full rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Microservices Architecture',
              'Event-Driven Architecture',
              'RESTful APIs',
              'SOAP Web Services',
              'Security Best Practices',
              'Federal Compliance (FedRAMP)',
              'Agile/Scrum',
              'Site Reliability Engineering',
              'Disaster Recovery',
              'Cost Optimization',
              'Performance Tuning',
              'Monitoring & Logging',
            ].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="bg-dark-800 text-gray-300 px-4 py-2 rounded-full border border-dark-600 hover:border-primary-500 transition-all duration-300 text-sm"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;

