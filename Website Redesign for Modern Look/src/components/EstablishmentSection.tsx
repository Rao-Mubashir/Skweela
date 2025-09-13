import React from 'react';
import { motion } from 'motion/react';
import { Button } from "./ui/button";

export function EstablishmentSection() {
  return (
    <section className="py-20 bg-white">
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
                L'outil idéal pour votre établisssement
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Le système de gestion scolaire <span className="font-bold text-black">SKWEELA</span> est un logiciel efficace qui place le
                  digital au cœur de toute institution pédagogique. Nous offrons une solution de
                  gestion d'école clé en main, avec une navigation facile, économique et rapide.
                </p>
                <p>
                  Le logiciel <span className="font-bold text-black">Skweela</span> clé en main de gestion scolaire, offre des solutions
                  concrètes au travers des différents modules pour faciliter votre quotidien et
                  fluidifier la communication de manière rapide et efficace.
                </p>
              </div>
            </div>
            
            <Button 
              className="bg-[#d92d8a] hover:bg-[#c02577] text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              En savoir plus
            </Button>
          </motion.div>

          {/* Right - Interactive Dashboard */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main dashboard container */}
              <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-[#25245f]">Dashboard École</h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Dashboard content mockup */}
                  <div className="space-y-4">
                    {/* Stats cards */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-[#00a6e3]/10 to-[#00a6e3]/5 rounded-xl p-4">
                        <div className="text-2xl font-bold text-[#00a6e3]">1,247</div>
                        <div className="text-sm text-gray-600">Étudiants</div>
                      </div>
                      <div className="bg-gradient-to-br from-[#d92d8a]/10 to-[#d92d8a]/5 rounded-xl p-4">
                        <div className="text-2xl font-bold text-[#d92d8a]">89</div>
                        <div className="text-sm text-gray-600">Enseignants</div>
                      </div>
                    </div>
                    
                    {/* Progress bars */}
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Présences</span>
                          <span>94%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "94%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="bg-[#00a6e3] h-2 rounded-full"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Paiements</span>
                          <span>87%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "87%" }}
                            transition={{ duration: 1.5, delay: 0.7 }}
                            className="bg-[#d92d8a] h-2 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-8 -right-8 w-16 h-16 bg-[#00a6e3]/10 rounded-full flex items-center justify-center"
              >
                <svg className="w-8 h-8 text-[#00a6e3]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </motion.div>
              
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 w-12 h-12 bg-[#d92d8a]/10 rounded-full flex items-center justify-center"
              >
                <svg className="w-6 h-6 text-[#d92d8a]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}