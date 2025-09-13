import React from 'react';
import { motion } from 'motion/react';
import { Button } from "./ui/button";
import deviceMockups from "figma:asset/8a5d67ac0f400cdcfb91b877cae3c32e0c918418.png";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1645363308298-3a949c8bfd86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWR1Y2F0aW9uJTIwZGlnaXRhbCUyMGxlYXJuaW5nfGVufDF8fHx8MTc1NzY2NzE2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Education Technology Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00a6e3] via-[#094f85] to-[#25245f] opacity-95" />
      </div>

      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-br from-white/10 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-8"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-6xl font-bold leading-tight"
            >
              <span className="block">SKWEELA</span>
              <span className="block">La plateforme de gestion</span>
              <span className="block">scolaire clé en main</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl leading-relaxed text-white/90 max-w-xl"
            >
              <span className="font-semibold">Skweela</span> est l'outil idéal pour votre établissement scolaire. Il permet à tous les
              acteurs au sein de l'établissement de pouvoir collaborer dans un environnement
              sécurisé.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                className="bg-[#d92d8a] hover:bg-[#c02577] text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center gap-2"
              >
                S'inscrire
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button 
                variant="outline"
                className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2"
              >
                Démo gratuite
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9 5a12 12 0 0112 0m-12 0V9a12 12 0 0112 0v10.5" />
                </svg>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Real Device Mockups */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Glassmorphism card for the devices */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                <img 
                  src={deviceMockups}
                  alt="Skweela Platform on Multiple Devices"
                  className="w-full h-auto rounded-2xl"
                />
                
                {/* Floating elements for visual appeal */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-6 -right-6 w-24 h-24 bg-[#d92d8a]/20 rounded-full backdrop-blur-sm"
                />
                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#00a6e3]/20 rounded-full backdrop-blur-sm"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}