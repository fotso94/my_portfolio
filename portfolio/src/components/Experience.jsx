import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      title: 'AWS Cloud Architect / DevOps Engineer',
      company: 'Unissant Inc.',
      client: 'U.S. Office of Personnel Management (OPM)',
      location: 'Remote / Washington, D.C.',
      period: 'January 2023 – Present',
      highlights: [
        'Architected secure AWS GovCloud infrastructure supporting OPM\'s modernization initiatives',
        'Designed SFTP workflows with AWS Transfer Family, Service Catalog, and GuardDuty integration',
        'Built CI/CD pipelines with CodePipeline, Jenkins, embedding Checkov and Trivy for DevSecOps',
        'Migrated legacy Java applications to containerized EKS workloads using Helm charts',
        'Implemented IaC with Terraform and CloudFormation for multi-account governance',
        'Developed BI workflows using S3, Glue, Athena, and QuickSight',
        'Prototyped GenAI solutions with Amazon Bedrock for secure federal use cases',
      ],
    },
    {
      title: 'Sr AWS Cloud Engineer',
      company: 'Dovel Technologies',
      client: 'Grants Solutions',
      location: 'Washington, D.C.',
      period: 'December 2018 – June 2023',
      highlights: [
        'Led architecture and implementation of AWS Cloud solutions for Grants Solutions',
        'Designed multi-account governance with IAM policies and Service Control Policies',
        'Migrated MongoDB to DynamoDB using AWS DMS and Schema Conversion Tool',
        'Provisioned containerized microservices with ECS, Docker, and CI/CD automation',
        'Wrote CloudFormation templates and AWS CDK (Java) for infrastructure as code',
        'Re-architected legacy processes into Spring Boot microservices',
        'Built React.js and TypeScript UI applications integrated with backend services',
      ],
    },
    {
      title: 'Sr Software Engineer / AWS Cloud Engineer',
      company: 'Salient CRGT',
      client: 'FDA / FURLS / FSMA',
      location: 'Washington, D.C.',
      period: 'September 2016 – December 2018',
      highlights: [
        'Developed full-stack applications using Angular JS, React JS, and Java/J2EE',
        'Implemented containerization strategy using Docker and Kubernetes',
        'Provisioned cloud networking architectures with VPC, Security Groups, and Load Balancers',
        'Configured CI/CD processes with Docker containers for branching purposes',
        'Developed RESTful Web Services consumed by Angular JS applications',
        'Worked with Hibernate ORM and Spring Framework for data persistence',
      ],
    },
    {
      title: 'Sr Java/J2EE Developer',
      company: 'EBS Solutions Inc',
      client: 'Health Management Information System',
      location: 'Washington, D.C.',
      period: 'July 2015 – August 2016',
      highlights: [
        'Designed and implemented publishing framework with AngularJS and jQuery',
        'Developed RESTful and SOAP Web Services for data exchange',
        'Configured Spring, Hibernate, and EJB integration',
        'Implemented J2EE design patterns (MVC, DAO, Singleton, Factory)',
        'Utilized JMS on IBM WebSphere MQ for asynchronous message processing',
      ],
    },
  ];

  return (
    <section id="experience" className="section-container bg-dark-800">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Professional <span className="gradient-text">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-12"></div>

        <div className="max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-0 md:left-1/2 top-16 w-0.5 h-full bg-primary-500/30 transform md:-translate-x-1/2 ml-4 md:ml-0" />
              )}

              <div className="card relative">
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 bg-primary-500 rounded-full transform md:-translate-x-1/2 -ml-2 md:ml-0 glow" />

                <div className="ml-8 md:ml-0">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <p className="text-primary-500 font-semibold text-lg mb-1">{exp.company}</p>
                      {exp.client && (
                        <p className="text-gray-400 text-sm mb-2">Client: {exp.client}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <FaCalendar className="text-primary-500" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-primary-500" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, hIndex) => (
                      <motion.li
                        key={hIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * hIndex }}
                        className="flex items-start gap-3 text-gray-400"
                      >
                        <span className="text-primary-500 mt-1">▹</span>
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;

