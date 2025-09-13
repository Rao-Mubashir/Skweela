import React from 'react';
import { motion } from 'motion/react';
import { Button } from "./ui/button";
import laptopImage from "figma:asset/581a17a270591ca2452b8805beac4a3710013427.png";

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#f8fafc] to-[#e7f4f7]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold text-[#25245f] mb-6">
                L'outil idéal pour votre établissement scolaire
              </h2>
              <p className="text-xl leading-relaxed text-gray-600">
                <span className="font-bold text-[#00a6e3]">Skweela</span> est l'outil idéal pour votre établissement scolaire. Il permet à tous les
                acteurs au sein de l'établissement de pouvoir collaborer dans un environnement
                sécurisé.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                className="bg-[#d92d8a] hover:bg-[#c02577] text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2"
              >
                S'inscrire
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button 
                variant="outline"
                className="border-[#00a6e3] text-[#00a6e3] hover:bg-[#00a6e3] hover:text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2"
              >
                Démo gratuite
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9 5a12 12 0 0112 0m-12 0V9a12 12 0 0112 0v10.5" />
                </svg>
              </Button>
            </div>
          </motion.div>

          {/* Right - Device Mockups */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main preview container */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 overflow-hidden">
                <img 
                  src={laptopImage}
                  alt="Skweela Dashboard on Laptop"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
              
              {/* Floating decorative elements */}
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -right-6 w-20 h-20 bg-[#d92d8a]/10 rounded-full flex items-center justify-center"
              >
                <svg className="w-8 h-8 text-[#d92d8a]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </motion.div>
              
              <motion.div 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#00a6e3]/10 rounded-full flex items-center justify-center"
              >
                <svg className="w-6 h-6 text-[#00a6e3]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}