import React from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaRocket, FaShieldAlt, FaDatabase, FaRobot, FaChartLine } from 'react-icons/fa';
import { SiKubernetes, SiTerraform } from 'react-icons/si';

const Projects = () => {
  const projects = [
    {
      title: 'Secure SFTP Automation Platform',
      client: 'U.S. Office of Personnel Management',
      description: 'Designed and deployed automated SFTP workflows using AWS Transfer Family, Service Catalog, and GuardDuty for secure file transfers with malware scanning.',
      technologies: ['AWS Transfer Family', 'Lambda', 'Step Functions', 'GuardDuty', 'Service Catalog', 'S3'],
      icon: FaShieldAlt,
      color: 'from-red-500 to-pink-500',
      highlights: [
        'Automated file transfer workflows with malware protection',
        'Self-service deployment via Service Catalog',
        'Reduced setup time from hours to minutes',
      ],
    },
    {
      title: 'Multi-Account AWS GovCloud Infrastructure',
      client: 'U.S. Office of Personnel Management',
      description: 'Architected secure, compliant AWS GovCloud infrastructure with multi-account governance, Transit Gateway networking, and comprehensive security controls.',
      technologies: ['AWS GovCloud', 'Terraform', 'Transit Gateway', 'IAM', 'Security Hub', 'Config'],
      icon: FaAws,
      color: 'from-orange-500 to-yellow-500',
      highlights: [
        'Multi-account governance with SCPs and permission boundaries',
        'Hybrid cloud integration with site-to-site VPN',
        'Automated compliance checks and remediation',
      ],
    },
    {
      title: 'Legacy Application Modernization',
      client: 'U.S. Office of Personnel Management',
      description: 'Migrated legacy Java applications to containerized microservices on Amazon EKS, implementing CI/CD pipelines with DevSecOps best practices.',
      technologies: ['EKS', 'Docker', 'Helm', 'Jenkins', 'Checkov', 'Trivy', 'Spring Boot'],
      icon: SiKubernetes,
      color: 'from-blue-500 to-cyan-500',
      highlights: [
        'Containerized legacy Java apps with Docker',
        'Automated deployments with Helm charts',
        'Embedded security scanning in CI/CD pipeline',
      ],
    },
    {
      title: 'GenAI Solution with Amazon Bedrock',
      client: 'U.S. Office of Personnel Management - OIG',
      description: 'Implemented secure GenAI configuration using Amazon Bedrock with private LLM endpoints, VPC integration, and comprehensive audit logging.',
      technologies: ['Amazon Bedrock', 'VPC', 'Lambda', 'API Gateway', 'CloudWatch', 'IAM'],
      icon: FaRobot,
      color: 'from-purple-500 to-indigo-500',
      highlights: [
        'Private LLM endpoints behind VPC gateways',
        'Auditable API access with CloudWatch',
        'Secure GenAI use cases for federal workloads',
      ],
    },
    {
      title: 'BI & Analytics Data Platform',
      client: 'U.S. Office of Personnel Management',
      description: 'Built comprehensive BI and analytics workflows using S3 data lakes, AWS Glue for ETL, Athena for querying, and QuickSight for visualization.',
      technologies: ['S3', 'AWS Glue', 'Athena', 'QuickSight', 'Lambda', 'EventBridge'],
      icon: FaChartLine,
      color: 'from-green-500 to-emerald-500',
      highlights: [
        'Serverless data lake architecture',
        'Automated ETL with AWS Glue',
        'Near real-time insights with QuickSight',
      ],
    },
    {
      title: 'Database Migration & Modernization',
      client: 'Grants Solutions',
      description: 'Migrated MongoDB databases to DynamoDB using AWS DMS and Schema Conversion Tool, reducing operational overhead while improving scalability.',
      technologies: ['AWS DMS', 'DynamoDB', 'MongoDB', 'Schema Conversion Tool', 'Lambda'],
      icon: FaDatabase,
      color: 'from-yellow-500 to-orange-500',
      highlights: [
        'Zero-downtime migration strategy',
        'Improved scalability and performance',
        'Reduced operational costs',
      ],
    },
    {
      title: 'Infrastructure as Code Framework',
      client: 'Multiple Federal Clients',
      description: 'Developed comprehensive IaC framework using Terraform and CloudFormation for standardized, repeatable infrastructure deployments across multiple AWS accounts.',
      technologies: ['Terraform', 'CloudFormation', 'AWS CDK', 'Git', 'Jenkins'],
      icon: SiTerraform,
      color: 'from-purple-600 to-blue-600',
      highlights: [
        'Standardized infrastructure provisioning',
        'Multi-account deployment automation',
        'Version-controlled infrastructure',
      ],
    },
    {
      title: 'DevSecOps CI/CD Pipeline',
      client: 'Multiple Federal Clients',
      description: 'Built comprehensive CI/CD pipelines with embedded security scanning, compliance checks, and automated rollbacks for federal applications.',
      technologies: ['Jenkins', 'CodePipeline', 'Checkov', 'Trivy', 'SonarQube', 'Nexus'],
      icon: FaRocket,
      color: 'from-red-600 to-orange-600',
      highlights: [
        'Automated security scanning with Checkov & Trivy',
        'Compliance enforcement in pipeline',
        'Automated rollback capabilities',
      ],
    },
  ];

  return (
    <section id="projects" className="section-container bg-dark-900">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-primary-500 mx-auto mb-4"></div>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Automation-focused projects showcasing cloud architecture, DevSecOps, and infrastructure modernization
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="card group"
            >
              <div className={`bg-gradient-to-r ${project.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <project.icon className="text-white text-3xl" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors duration-300">
                {project.title}
              </h3>
              
              <p className="text-primary-500 font-semibold text-sm mb-4">{project.client}</p>
              
              <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Achievements:</h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-2 text-gray-400 text-sm">
                      <span className="text-primary-500 mt-1">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs bg-dark-700 text-gray-300 px-3 py-1 rounded-full border border-dark-600 group-hover:border-primary-500 transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;

