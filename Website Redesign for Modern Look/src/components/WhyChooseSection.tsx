import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from "./ui/card";
import svgPaths from "../imports/svg-5csenh6zdv";

export function WhyChooseSection() {
  const features = [
    {
      title: "Facile d'utilisation de l'application mobile",
      icon: svgPaths.p107e1480,
      side: "left"
    },
    {
      title: "Enregistrement rapide des présences", 
      icon: svgPaths.p107e1480,
      side: "left"
    },
    {
      title: "Automatisation des bibliothèques",
      icon: svgPaths.p107e1480, 
      side: "left"
    },
    {
      title: "Une gestion efficace des frais",
      icon: svgPaths.p107e1480,
      side: "left"
    },
    {
      title: "Gestion des admissions",
      icon: svgPaths.p107e1480,
      side: "right"
    },
    {
      title: "Gestion de l'inventaire",
      icon: svgPaths.p107e1480,
      side: "right"
    },
    {
      title: "Gestion des transports", 
      icon: svgPaths.p107e1480,
      side: "right"
    },
    {
      title: "Gestion facile des horaires",
      icon: svgPaths.p107e1480,
      side: "right"
    }
  ];

  const leftFeatures = features.filter(f => f.side === "left");
  const rightFeatures = features.filter(f => f.side === "right");

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-[#25245f] mb-6">
            Pourquoi choisir Skweela ?
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            La force de notre logiciel réside dans sa simplicité et son accessibilité. Entrez dans cette plateforme et découvrez-en 
            les avantages. Les tâches administratives au sein d'une école sont une préoccupation prépondérante, surtout 
            lorsqu'elles sont traitées manuellement.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Left Features */}
          <div className="space-y-6">
            {leftFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#d92d8a] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d={feature.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#100031] group-hover:text-[#00a6e3] transition-colors duration-300">
                  {feature.title}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Center Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative mx-auto">
              <div className="w-full h-[400px] bg-gradient-to-br from-[#00a6e3]/10 to-[#d92d8a]/10 rounded-3xl flex items-center justify-center relative overflow-hidden">
                {/* Phone mockup */}
                <div className="w-48 h-80 bg-white rounded-[2rem] shadow-2xl border-8 border-gray-800 relative overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#00a6e3] to-[#25245f] rounded-[1.5rem] flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path d={svgPaths.p107e1480} />
                        </svg>
                      </div>
                      <h4 className="text-lg font-bold">SKWEELA</h4>
                      <p className="text-sm opacity-80">Mobile App</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <motion.div 
                  animate={{ y: [-20, 20, -20] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-10 left-10 w-16 h-16 bg-[#d92d8a]/20 rounded-full"
                />
                <motion.div 
                  animate={{ y: [20, -20, 20] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute bottom-10 right-10 w-12 h-12 bg-[#00a6e3]/20 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Features */}
          <div className="space-y-6">
            {rightFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 group flex-row-reverse text-right"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-[#d92d8a] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d={feature.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#100031] group-hover:text-[#00a6e3] transition-colors duration-300">
                  {feature.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}