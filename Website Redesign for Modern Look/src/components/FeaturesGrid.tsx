import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from "./ui/card";
import svgPaths from "../imports/svg-5csenh6zdv";

export function FeaturesGrid() {
  const features = [
    {
      title: "Finances",
      description: "Gérer toutes vos finances",
      icon: svgPaths.p2fe79680,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Résultats", 
      description: "Générer de beaux bulletins",
      icon: svgPaths.p9102600,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Examens",
      description: "Suivez les examens des élèves", 
      icon: svgPaths.p3fde4700,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Devoirs",
      description: "Ne jamais manquer une tâche",
      icon: svgPaths.p239f8400,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Transport",
      description: "Suivez l'emplacement élève",
      icon: svgPaths.p111e0c00,
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "Inventaire", 
      description: "Garder toutes les traces",
      icon: svgPaths.pc0cfa00,
      color: "from-teal-500 to-green-500"
    },
    {
      title: "Messagerie",
      description: "Informer les parents",
      icon: svgPaths.p23b3a580,
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Bibliothèque",
      description: "Gérer vos ressources", 
      icon: svgPaths.p1a576500,
      color: "from-amber-500 to-orange-500"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0 rounded-2xl overflow-hidden group">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  {/* Icon with gradient background */}
                  <div className="mb-6 mx-auto p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center`}>
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 28 28">
                        <path d={feature.icon} />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#040049] mb-3">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}