import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaAws, FaReact } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-dark-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Spiritual Quote */}
          <div className="mb-8">
            <div className="text-2xl md:text-3xl font-bold mb-4">
              <span className="gradient-text">"I can do all things through Christ who strengthens me"</span>
            </div>
            <div className="text-gray-400 text-sm italic">
              - Philippians 4:13
            </div>
          </div>

          {/* Divider */}
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-cyan-500 mx-auto mb-6"></div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm mb-4">
            © {currentYear} Stephane Fotso. All rights reserved.
          </div>

          {/* Tagline */}
          <div className="text-gray-400 text-sm">
            <span className="gradient-text font-semibold">Passionate about Automation</span> •
            Cloud Architecture • DevSecOps • Innovation
          </div>

          {/* Quick Links */}
          <div className="mt-6 flex justify-center gap-6 text-sm">
            <a href="#home" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
              Home
            </a>
            <a href="#about" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
              About
            </a>
            <a href="#expertise" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
              Expertise
            </a>
            <a href="#projects" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
              Projects
            </a>
            <a href="#contact" className="text-gray-400 hover:text-primary-500 transition-colors duration-300">
              Contact
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

