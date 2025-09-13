import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from "./ui/card";
import svgPaths from "../imports/svg-5csenh6zdv";

export function PortalsSection() {
  const portals = [
    {
      title: "Admin",
      icon: svgPaths.p3ef92b80,
      description: "À l'aide du portail de communication principal, le directeur de l'école peut vérifier la vue d'ensemble des activités de l'école - contenu de la classe, information des élèves, calendriers."
    },
    {
      title: "Elève", 
      icon: svgPaths.p2ec1ecf0,
      description: "Un portail élève est un compte personnel d'un élève dans le système logiciel SKWEELA qui peut être connecté à partir du site Web ou de l'application IOS ou Android."
    },
    {
      title: "Parent",
      icon: svgPaths.p1fb81f00, 
      description: "Conçu pour fonctionner avec notre ERP d'école en ligne, le portail parent de SKWEELA centralise toute l'interaction école-parent et sert de point de référence unique pour les parents."
    },
    {
      title: "Enseignant",
      icon: svgPaths.p1b35b800,
      description: "Le portail des enseignants, un outil virtuel utilisé par les enseignants pour évoluer le contact avec les parents, est lié à notre ERP scolaire en ligne."
    }
  ];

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
          <h2 className="text-4xl font-bold text-[#010433] mb-6">
            Portails séparés
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Le portail de gestion permet au directeur ou à toute personne de la direction de l'école qui a obtenu l'accès d'avoir un accès 
            rapide aux détails, y compris les renseignements sur les étudiants, les frais, les nouvelles, les présences, l'historique de 
            connexion des parents et les transactions de la bibliothèque dans une représentation graphique. Il rationalise les tâches 
            administratives et élimine les formalités administratives inutiles, ce qui rend les écoles beaucoup plus efficaces.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portals.map((portal, index) => (
            <motion.div
              key={portal.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border-0 rounded-2xl overflow-hidden group">
                <CardContent className="p-8 text-center h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-6 mx-auto p-4 bg-gradient-to-br from-[#00a6e3]/10 to-[#d92d8a]/10 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-[#00a6e3]" fill="currentColor" viewBox="0 0 30 30">
                      <path d={portal.icon} />
                    </svg>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-[#2c2364] mb-4">
                    {portal.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[#383838] leading-relaxed flex-grow">
                    {portal.description}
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