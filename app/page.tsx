'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import {
  navigationLinks,
  services,
  whatWeDoServices,
  upcomingProjects,
  teamMembers,
  partners,
  footerData,
  socialLinks
} from '@/data/data';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Header: Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white shadow-sm relative"
      >
        <div className="flex items-center space-x-4 sm:space-x-8">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <Image
              src="/logo.png"
              alt="Company Logo"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
          </motion.div>
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            {navigationLinks.map((link, index) => (
              <motion.div
                key={link.label}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              >
                <Link 
                  href={link.href} 
                  className="text-gray-700 hover:text-blue-600 font-medium text-sm lg:text-base transition-colors duration-300 relative group"
                >
                  {link.label}
                  <motion.div
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"
                    whileHover={{ width: "100%" }}
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <motion.button 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block bg-blue-500 text-white px-4 sm:px-6 py-2 rounded-md hover:bg-blue-600 transition-colors font-medium text-sm lg:text-base"
          >
            Get started
          </motion.button>
          
          {/* Mobile menu toggle */}
          <motion.button 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors z-50 relative"
          >
            <motion.svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </motion.svg>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={closeMobileMenu}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 30,
              opacity: { duration: 0.2 }
            }}
            className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 md:hidden"
          >
        <div className="flex flex-col h-full">
          {/* Sidebar: header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Image
                src="/logo.png"
                alt="Company Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="text-lg font-bold text-gray-900">Menu</span>
            </div>
            <button 
              onClick={closeMobileMenu}
              className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Sidebar: links */}
          <div className="flex-1 py-6">
            <nav className="space-y-2 px-6">
              {navigationLinks.map((link) => (
                <Link 
                  key={link.label}
                  href={link.href} 
                  onClick={closeMobileMenu}
                  className="flex items-center py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors group"
                >
                  <span className="text-blue-500 mr-3 group-hover:text-blue-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Sidebar: footer */}
          <div className="p-6 border-t border-gray-200">
            <button 
              onClick={closeMobileMenu}
              className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium text-center"
            >
              Get Started
            </button>
            
            {/* Sidebar: social */}
            <div className="flex justify-center space-x-4 mt-4">
              {socialLinks.slice(0, 3).map((social) => (
                <a 
                  key={social.name}
                  href={social.href}
                  className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative bg-gray-900 px-4 sm:px-6 min-h-[calc(100vh-80px)] flex items-center py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-white text-center lg:text-left">
              <motion.p 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="text-blue-400 text-sm sm:text-base lg:text-lg mb-4 font-medium"
              >
                Gold Coast's Most Trusted IT Company
              </motion.p>
              
              <motion.h1 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight"
              >
                <motion.span 
                  initial={{ color: "#ffffff" }}
                  animate={{ color: "#60a5fa" }}
                  transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
                  className="text-blue-400"
                >
                  Find
                </motion.span> All Your It Solutions Here
              </motion.h1>
              
              <motion.p 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="text-gray-300 text-sm sm:text-base lg:text-lg mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Boost online sales with custom e-commerce platforms and marketing automation solutions that scale with your business.
              </motion.p>
              
              <motion.div 
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#1f2937" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="border border-white text-white px-6 sm:px-8 py-3 rounded-md hover:bg-white hover:text-gray-900 transition-colors font-medium text-sm sm:text-base"
                >
                  View Our Work
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "#2563eb" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="bg-blue-500 text-white px-6 sm:px-8 py-3 rounded-md hover:bg-blue-600 transition-colors font-medium text-sm sm:text-base"
                >
                  View Our Team
                </motion.button>
              </motion.div>
            </div>
            <motion.div 
              initial={{ x: 100, opacity: 0, scale: 0.8 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
              className="relative flex items-center justify-center mt-8 lg:mt-0"
            >
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Image
                  src="/ballons.png"
                  alt="3D Spheres"
                  width={450}
                  height={300}
                  className="w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        {/* Hero: floating stats card */}
        <motion.div 
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 bg-white rounded-lg p-3 sm:p-4 shadow-lg max-w-xs hidden sm:block"
        >
          <motion.h3 
            initial={{ color: "#2563eb" }}
            animate={{ color: "#1d4ed8" }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="text-blue-600 font-bold text-base sm:text-lg mb-2"
          >
            We Design
          </motion.h3>
          <p className="text-gray-600 text-xs sm:text-sm mb-3">Beautiful Experiences</p>
          <p className="text-gray-500 text-xs">We create digital experiences with modern technology</p>
        </motion.div>
      </motion.section>

      {/* Stats */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ y: 50 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 text-center sm:gap-6 md:gap-8 lg:grid-cols-4"
          >
            {[
              { number: "100+", label: "Projects Delivered" },
              { number: "3+", label: "Years Experience" },
              { number: "50+", label: "Happy Clients" },
              { number: "24/7", label: "Support" }
            ].map((stat, index) => (
              <motion.div 
                key={stat.label}
                initial={{ y: 30, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.4 + index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="py-4"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.6 + index * 0.1,
                    type: "spring",
                    stiffness: 200
                  }}
                  className="text-2xl font-bold text-white mb-1 sm:text-3xl lg:text-4xl sm:mb-2"
                >
                  {stat.number}
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="text-gray-400 text-xs sm:text-sm"
                >
                  {stat.label}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Who We Are */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1 }}
        className="relative bg-white py-12 overflow-hidden sm:py-16 lg:py-20"
      >
        {/* Background accents */}
        <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="absolute top-0 left-0 w-0 h-0 border-l-[20vw] border-l-blue-500 border-b-[25vh] border-b-transparent sm:border-l-[30vw] sm:border-b-[35vh] lg:border-l-[35vw] lg:border-b-[40vh]"
        />
        <motion.div 
          initial={{ scale: 0, rotate: 45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="absolute bottom-0 right-0 w-0 h-0 border-r-[15vw] border-r-black border-t-[20vh] border-t-transparent sm:border-r-[20vw] sm:border-t-[30vh] lg:border-r-[25vw] lg:border-t-[35vh]"
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section header */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-2xl font-bold text-gray-900 mb-3 sm:text-3xl lg:text-4xl sm:mb-4"
            >
              WHO <motion.span 
                initial={{ color: "#1f2937" }}
                whileInView={{ color: "#3b82f6" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-blue-500"
              >
                WE ARE
              </motion.span>
            </motion.h2>
            <motion.div 
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="flex items-center justify-center mb-6 sm:mb-8"
            >
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "2rem" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="h-px bg-gray-300 sm:w-12 lg:w-16"
              />
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 1, type: "spring", stiffness: 200 }}
              >
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={24}
                  height={24}
                  className="mx-2 w-4 h-4 sm:w-6 sm:h-6 sm:mx-4"
                />
              </motion.div>
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "2rem" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="h-px bg-gray-300 sm:w-12 lg:w-16"
              />
            </motion.div>
          </motion.div>

          {/* Services grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-6 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0 lg:grid-cols-3"
          >
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ y: 60, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.7 + index * 0.2,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow sm:p-8"
              >
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.9 + index * 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ rotate: 360 }}
                  className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:w-16 sm:h-16 sm:mb-6"
                >
                  <svg className="w-6 h-6 text-gray-600 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {index === 0 && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H7m2 0v-4a2 2 0 012-2h2a2 2 0 012 2v4" />
                    )}
                    {index === 1 && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    )}
                    {index === 2 && (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                    )}
                  </svg>
                </motion.div>
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 1.1 + index * 0.2 }}
                  className="text-lg font-bold text-blue-500 mb-2 sm:text-xl sm:mb-3"
                >
                  {service.title}
                </motion.h3>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 1.3 + index * 0.2 }}
                  className="text-gray-600 text-xs leading-relaxed sm:text-sm"
                >
                  {service.description}
                </motion.p>
                {index < 2 && (
                  <motion.button 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 1.5 + index * 0.2 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors text-xs font-medium mt-4 sm:px-6 sm:text-sm sm:mt-6"
                  >
                    Learn More
                  </motion.button>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative dots */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="absolute top-16 right-16 flex space-x-2"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{ 
                scale: 1,
                y: [0, -5, 0],
              }}
              transition={{ 
                scale: {
                  duration: 0.4, 
                  delay: 2 + i * 0.1,
                  type: "spring",
                  stiffness: 300
                },
                y: {
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }
              }}
              className={`w-3 h-3 rounded-full ${
                i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-blue-400' : 'bg-blue-300'
              }`}
            />
          ))}
        </motion.div>
      </motion.section>

      {/* What We Do */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-50 px-4 py-8 sm:px-6 sm:py-12"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-6 sm:mb-8 lg:mb-10"
          >
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl font-bold text-gray-900 mb-3 sm:text-3xl lg:text-4xl sm:mb-4"
            >
              WHAT <motion.span 
                initial={{ color: "#374151" }}
                whileInView={{ color: "#3B82F6" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-blue-500"
              >
                WE DO
              </motion.span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="h-1 bg-blue-500 mx-auto rounded-full"
            />
          </motion.div>

          {/* Services grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="space-y-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0 lg:grid-cols-4 lg:gap-8"
          >
            {whatWeDoServices.map((service, index) => (
              <motion.div 
                key={service.number} 
                initial={{ y: 80, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.1 + index * 0.2,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className={`relative pt-12 sm:pt-14 lg:pt-16 ${index === 1 ? 'lg:mt-16' : ''}`}
              >
                {/* Number positioned above the card with blue underline - Mobile First */}
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 1.3 + index * 0.2,
                    ease: "easeOut"
                  }}
                  className="absolute -top-1 left-0 sm:-top-2"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 1.4 + index * 0.2,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="text-3xl font-bold text-gray-400 leading-none mb-1 sm:text-4xl lg:text-5xl sm:mb-2"
                  >
                    {service.number}
                  </motion.div>
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "2rem" }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 1.6 + index * 0.2,
                      ease: "easeOut"
                    }}
                    className="h-1 bg-blue-500 sm:w-10 lg:w-12"
                  />
                </motion.div>
                <motion.div 
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 1.8 + index * 0.2,
                    ease: "easeOut"
                  }}
                  className="bg-white rounded-lg border-2 border-blue-400 p-4 shadow-[0_8px_30px_rgba(135,206,235,0.3),0_0_20px_rgba(135,206,235,0.2)] sm:p-6"
                >
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 2.0 + index * 0.2,
                      type: "spring",
                      stiffness: 200
                    }}
                    className="flex items-center mb-3 sm:mb-4"
                  >
                    <svg className="w-6 h-6 text-blue-500 mr-3 sm:w-8 sm:h-8 sm:mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </motion.div>
                  <motion.h3 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 2.2 + index * 0.2 }}
                    className="text-lg font-bold text-blue-500 mb-2 sm:text-xl sm:mb-3"
                  >
                    {service.title}
                  </motion.h3>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 2.4 + index * 0.2 }}
                    className="text-gray-600 text-xs leading-relaxed sm:text-sm"
                  >
                    {service.description}
                  </motion.p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Upcoming Projects */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-50 px-4 py-8 relative overflow-hidden sm:px-6 sm:py-12 lg:py-16"
      >
        {/* Background accent */}
        <motion.div 
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.2, delay: 0.3, type: "spring", stiffness: 100 }}
          className="absolute top-0 left-0 w-0 h-0 border-l-[150px] border-l-blue-500 border-b-[100px] border-b-transparent sm:border-l-[200px] sm:border-b-[150px] lg:border-l-[300px] lg:border-b-[200px]"
        />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header - Mobile First with Animation */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mb-6 sm:mb-8 lg:mb-10"
          >
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-2xl font-bold text-gray-900 mb-3 sm:text-3xl lg:text-4xl sm:mb-4"
            >
              UPCOMING <motion.span 
                initial={{ color: "#374151" }}
                whileInView={{ color: "#3B82F6" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="text-blue-500"
              >
                PROJECTS
              </motion.span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="h-1 bg-blue-500 mx-auto rounded-full"
            />
          </motion.div>

          {/* Projects layout */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="space-y-6 sm:space-y-8 lg:relative lg:h-80"
          >
            {/* Wave path (lg+) */}
            <motion.svg 
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 2, delay: 1.6, ease: "easeInOut" }}
              className="hidden lg:block absolute inset-0 w-full h-full" 
              viewBox="0 0 1000 320" 
              preserveAspectRatio="xMidYMid meet"
            >
              <motion.path 
                d="M 80 280 C 180 240, 280 260, 380 200 C 480 140, 580 160, 680 100 C 780 40, 880 60, 920 30" 
                stroke="#3B82F6" 
                strokeWidth="3" 
                fill="none"
                className="drop-shadow-sm"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 2, delay: 1.6, ease: "easeInOut" }}
              />
            </motion.svg>
            
            {/* Project cards */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="lg:absolute lg:inset-0"
            >
              {upcomingProjects.map((project, index) => {
                const positions = [
                  { left: '5%', top: '70%', flexDirection: 'flex-row' },
                  { left: '42%', top: '40%', flexDirection: 'flex-row-reverse' },
                  { left: '70%', top: '10%', flexDirection: 'flex-row' }
                ];
                const position = positions[index] || positions[0];
                
                return (
                  <motion.div 
                    key={project.id} 
                    initial={{ y: 60, opacity: 0, scale: 0.8 }}
                    whileInView={{ y: 0, opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 2.0 + index * 0.3,
                      ease: "easeOut"
                    }}
                    whileHover={{ 
                      y: -5,
                      scale: 1.05,
                      transition: { duration: 0.3 }
                    }}
                    className="lg:absolute" 
                    style={{left: position.left, top: position.top}}
                  >
                    <div className={`flex items-start lg:${position.flexDirection === 'flex-row-reverse' ? 'flex-row-reverse' : ''}`}>
                      <motion.div 
                        initial={{ rotateY: -90, opacity: 0 }}
                        whileInView={{ rotateY: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 2.2 + index * 0.3,
                          ease: "easeOut"
                        }}
                        className={`bg-white rounded-lg p-4 shadow-md border border-gray-200 w-full sm:max-w-sm lg:max-w-xs ${position.flexDirection === 'flex-row-reverse' ? 'lg:ml-3' : 'lg:mr-3'} relative`}
                      >
                        <motion.h3 
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.6, delay: 2.4 + index * 0.3 }}
                          className="text-sm font-bold text-blue-600 mb-2 sm:text-base"
                        >
                          {project.title.toUpperCase()}
                        </motion.h3>
                        <motion.p 
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.6, delay: 2.6 + index * 0.3 }}
                          className="text-gray-600 text-xs leading-relaxed sm:text-sm"
                        >
                          {project.description} - {project.status}
                        </motion.p>
                        <motion.div 
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.6, delay: 2.8 + index * 0.3 }}
                          className="mt-3"
                        >
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${project.progress}%` }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ 
                                duration: 1.5, 
                                delay: 3.0 + index * 0.3,
                                ease: "easeOut"
                              }}
                              className="bg-blue-500 h-2 rounded-full"
                            />
                          </div>
                          <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 3.2 + index * 0.3 }}
                            className="text-xs text-gray-500 sm:text-sm"
                          >
                            {project.progress}% Complete
                          </motion.span>
                        </motion.div>
                      </motion.div>
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: 3.4 + index * 0.3,
                          type: "spring",
                          stiffness: 200
                        }}
                        className="hidden lg:block w-3 h-3 bg-gray-400 rounded-full border-2 border-white z-10 mt-8"
                      />
                    </div>
                    {index === 0 && (
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 3.6,
                          type: "spring",
                          stiffness: 150
                        }}
                        className="hidden lg:block w-12 h-12 bg-blue-500 rounded-full mt-2 ml-16"
                      />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Team */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12 lg:mb-16"
          >
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl font-bold text-gray-900 mb-3 sm:text-3xl lg:text-4xl sm:mb-4"
            >
              OUR <motion.span 
                initial={{ color: "#374151" }}
                whileInView={{ color: "#3B82F6" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-blue-500"
              >
                TEAM
              </motion.span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="h-1 bg-blue-500 mx-auto rounded-full"
            />
          </motion.div>

          {/* Team grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8"
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ y: 60, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.1 + index * 0.2,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="text-center group"
              >
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 1.3 + index * 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  className="relative mb-4 mx-auto w-24 h-24 sm:w-32 sm:h-32"
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold sm:text-3xl shadow-lg group-hover:shadow-xl transition-shadow">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 1.5 + index * 0.2,
                      type: "spring",
                      stiffness: 300
                    }}
                    className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"
                  />
                </motion.div>
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 1.7 + index * 0.2 }}
                  className="text-lg font-bold text-gray-900 mb-1 sm:text-xl"
                >
                  {member.name}
                </motion.h3>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 1.9 + index * 0.2 }}
                  className="text-blue-600 font-medium text-sm sm:text-base"
                >
                  {member.role}
                </motion.p>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 2.1 + index * 0.2 }}
                  className="text-gray-600 text-xs mt-2 sm:text-sm"
                >
                  {member.experience}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Partners */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-50 px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8 sm:mb-12"
          >
            <motion.h2 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl font-bold text-gray-900 mb-3 sm:text-3xl lg:text-4xl sm:mb-4"
            >
              OUR <motion.span 
                initial={{ color: "#374151" }}
                whileInView={{ color: "#3B82F6" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-blue-500"
              >
                PARTNERS
              </motion.span>
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "5rem" }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="h-1 bg-blue-500 mx-auto rounded-full"
            />
          </motion.div>

          {/* Partners: marquee */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="overflow-hidden"
          >
            <motion.div 
              animate={{ x: [0, -100 * partners.length] }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="flex space-x-8 sm:space-x-12"
            >
              {[...partners, ...partners].map((partner, index) => (
                <motion.div
                  key={`${partner.id}-${index}`}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 1.1 + (index % partners.length) * 0.1
                  }}
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0 bg-white rounded-lg p-4 shadow-md border border-gray-200 w-32 h-20 sm:w-40 sm:h-24 flex items-center justify-center"
                >
                  <span className="text-gray-600 font-semibold text-sm sm:text-base text-center">
                    {partner.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="bg-gray-900 text-white px-4 py-8 sm:px-6 sm:py-12 lg:py-16"
      >
        <div className="max-w-7xl mx-auto">
          {/* Footer: contact teaser */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16 rounded-2xl overflow-hidden"
          >
            <div className="relative grid lg:grid-cols-2">
              {/* Divider */}
              <div className="hidden lg:block absolute inset-y-0 left-1/2 w-px bg-white/10" />
              <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="bg-blue-600 text-white w-8 h-10 rounded-l-full rounded-r-md flex items-center justify-center shadow-lg">
                  <span className="-ml-0.5 text-lg">›</span>
                </div>
              </div>

              {/* Contact form */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative bg-black/60 px-6 py-8 sm:px-10 sm:py-12"
              >
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
                >
                  GET IN TOUCH
                </motion.h2>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-gray-300 mb-8"
                >
                  Contact us if you need supports for anything
                </motion.p>

                <form className="space-y-6">
                  {/* First Row - First Name and Last Name */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">First name</label>
                      <motion.input
                        whileFocus={{ scale: 1.01, borderColor: "#3B82F6" }}
                        type="text"
                        className="w-full px-4 py-3 bg-transparent border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">Last name</label>
                      <motion.input
                        whileFocus={{ scale: 1.01, borderColor: "#3B82F6" }}
                        type="text"
                        className="w-full px-4 py-3 bg-transparent border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </motion.div>

                  {/* Second Row - Email and Phone */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">Email address</label>
                      <motion.input
                        whileFocus={{ scale: 1.01, borderColor: "#3B82F6" }}
                        type="email"
                        className="w-full px-4 py-3 bg-transparent border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">Phone number</label>
                      <motion.input
                        whileFocus={{ scale: 1.01, borderColor: "#3B82F6" }}
                        type="tel"
                        className="w-full px-4 py-3 bg-transparent border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </motion.div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-200 mb-2">Message</label>
                    <motion.textarea
                      whileFocus={{ scale: 1.01, borderColor: "#3B82F6" }}
                      rows={4}
                      className="w-full px-4 py-3 bg-transparent border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                      placeholder="Enter your message"
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 1.6 }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-xs font-semibold tracking-widest uppercase shadow-md"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>

              {/* Mockups */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="relative bg-[#0b0b2e] flex items-end justify-center py-12"
              >
                <div className="relative w-full max-w-3xl h-full flex items-end justify-center">
                  {/* Mobile mock */}
                  <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                    className="absolute left-8 bottom-8 z-10 drop-shadow-2xl"
                  >
                    <div className="rounded-[2rem] bg-black p-2 border border-black/40">
                      <Image src="/mobmock.png" alt="Mobile mock" width={220} height={440} className="rounded-[1.5rem]" />
                    </div>
                  </motion.div>

                  {/* Desktop/Tablet mock */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                    className="relative z-0 drop-shadow-2xl"
                  >
                    <div className="rounded-2xl bg-black p-3 border border-black/40">
                      <Image src="/desmock.png" alt="Desktop mock" width={520} height={360} className="rounded-xl" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer: columns */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {/* Footer: company */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-xl font-bold mb-4 text-blue-400"
              >
                Company
              </motion.h3>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-gray-300 text-sm leading-relaxed"
              >
                Building innovative solutions for the digital future. We create exceptional web experiences that drive business growth.
              </motion.p>
            </motion.div>

            {/* Footer: links */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-xl font-bold mb-4 text-blue-400"
              >
                Quick Links
              </motion.h3>
              <motion.ul 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="space-y-2"
              >
                {['About Us', 'Services', 'Projects', 'Contact'].map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                    whileHover={{ x: 5, color: "#60A5FA" }}
                  >
                    <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Footer: contact */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="text-xl font-bold mb-4 text-blue-400"
              >
                Contact
              </motion.h3>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="space-y-2 text-gray-300 text-sm"
              >
                <p>Email: info@company.com</p>
                <p>Phone: +1 (555) 123-4567</p>
                <p>Address: 123 Business St, City, State 12345</p>
              </motion.div>
            </motion.div>

            {/* Footer: social */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <motion.h3 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="text-xl font-bold mb-4 text-blue-400"
              >
                Follow Us
              </motion.h3>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                className="flex space-x-4"
              >
                {[
                  { name: 'Facebook', href: '#', Icon: Facebook },
                  { name: 'Twitter', href: '#', Icon: Twitter },
                  { name: 'LinkedIn', href: '#', Icon: Linkedin },
                  { name: 'Instagram', href: '#', Icon: Instagram },
                ].map(({ name, href, Icon }, index) => (
                  <motion.a
                    key={name}
                    href={href}
                    aria-label={name}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 1.6 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ 
                      scale: 1.12,
                      rotate: 360,
                    }}
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-blue-600 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Footer: bottom */}
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 1.8 }}
            className="border-t border-gray-700 mt-8 pt-8 text-center"
          >
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 2.0 }}
              className="text-gray-400 text-sm"
            >
              © 2024 Company Name. All rights reserved. Built with Next.js and Framer Motion.
            </motion.p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
