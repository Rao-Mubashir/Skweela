import React from 'react';
import { motion } from 'motion/react';
import { Button } from "./ui/button";
import deviceMockups from "figma:asset/8a5d67ac0f400cdcfb91b877cae3c32e0c918418.png";
import laptopImage from "figma:asset/581a17a270591ca2452b8805beac4a3710013427.png";
import mobileImage from "figma:asset/9c392d09e295e6c514e19042d0a8245294dd507f.png";

export function BenefitsSection() {
  const benefits = [
    {
      title: "Quels sont les avantages de Skweela ?",
      description: "Avec le logiciel de gestion scolaire SKWEELA, vous pouvez vous connecter avec tous les départements de votre école et il devient facile d'échanger et de partager des informations. Des enseignants aux étudiants et même aux parents, notre logiciel offre des solutions optimales à tous les problèmes.",
      image: deviceMockups,
      buttonText: "Je m'inscris",
      reverse: false
    },
    {
      title: "Paiement de frais de scolarité en ligne",
      description: "les parents peuvent choisir d'effectuer les paiements en ligne, par dépôt de chèque ou virement bancaire par l'intermédiaire d'un portail en ligne et n'ont plus besoin de visiter l'école physiquement. Fini les retards et défauts de paiement : Notre Logiciel de gestion scolaire vous évite la perte de temps à rédiger du courrier de rappel aux parents et empêche les ajouts de frais de retard et, ainsi, toute pénalité aux parents et permet à un directeur d'école de vérifier s'il y a des contrevenants qui n'ont pas payé de frais de scolarité.",
      image: mobileImage,
      buttonText: "Je m'inscris",
      reverse: true
    },
    {
      title: "Inscription en ligne",
      description: "Êtes-vous toujours parmi les directeurs d'institutions scolaires qui passent des nuits blanches à chaque fin d'année scolaire? Vous êtes toujours préoccupé par les tracas liés aux systèmes d'admission manuels? Vous n'êtes pas en mesure d'équilibrer votre personnel entre les nouvelles admissions et les réadmissions?",
      image: laptopImage,
      buttonText: "En savoir plus", 
      reverse: false
    },
    {
      title: "Gestion scolaire",
      description: "La gestion de votre établissement scolaire est au cœur de la plateforme SKWEELA. C'est une fonctionnalité dynamique et robuste qui permet à établir la base de la structure d'une institution. Il fournit des actions étape par étape pour configurer l'infrastructure de base avec des paramètres primaires.",
      image: deviceMockups,
      buttonText: "En savoir plus",
      reverse: true
    },
    {
      title: "Notification par SMS",
      description: "Notre système d'alerte rapide par SMS est très performant et peut être utilisé pour les cas suivants : Informer les parents d'élève de son absence, changement d'horaires, informer les élèves sur l'absence d'un professeur, rappel de paiement des frais scolaires, incident ou circonstance, grève publique, fermeture exceptionnelle de l'école, vacances, examen, divers… Parents et élèves seront informés par SMS en un seul clic.",
      image: mobileImage,
      buttonText: "En savoir plus",
      reverse: false
    },
    {
      title: "LMS et Cours en ligne",
      description: "SKWEELA Live Classes assure une qualité audio / vidéo et une plateforme sécurisée pour mener des cours en direct en ligne pour une expérience d'apprentissage ininterrompue. Cela garantit un partage numérique fluide, la présence automatique des élèves sur une interface simple et sécurisée. Nous comprenons qu'en tant que classe de tuteur, l'apprentissage est le meilleur moyen d'interagir et d'enseigner à vos élèves, nous croyons que l'enseignement en classe en ligne peut se poursuivre, grâce à la technologie numérique",
      image: laptopImage,
      buttonText: "Je m'inscris",
      reverse: true
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300a6e3' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="mb-32 last:mb-0"
          >
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${benefit.reverse ? 'lg:direction-rtl' : ''}`}>
              {/* Content */}
              <div className={`space-y-8 ${benefit.reverse ? 'lg:order-2' : ''}`}>
                <div className="bg-gradient-to-br from-[#00a6e3] via-[#094f85] to-[#25245f] p-8 rounded-3xl text-white shadow-2xl">
                  <h3 className="text-3xl font-bold mb-6">
                    {benefit.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-white/90 mb-8">
                    {benefit.description}
                  </p>
                  <Button 
                    className={`${benefit.buttonText === "Je m'inscris" 
                      ? "bg-[#d92d8a] hover:bg-[#c02577]" 
                      : "bg-white text-[#25245f] hover:bg-gray-100"
                    } px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2`}
                  >
                    {benefit.buttonText}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                </div>
              </div>
              
              {/* Image */}
              <div className={`relative ${benefit.reverse ? 'lg:order-1' : ''}`}>
                <div className="relative group">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100"
                  >
                    <img 
                      src={benefit.image}
                      alt={benefit.title}
                      className="w-full h-auto rounded-2xl"
                    />
                  </motion.div>
                  
                  {/* Floating decorative elements */}
                  <motion.div 
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-6 -right-6 w-24 h-24 bg-[#d92d8a]/10 rounded-full backdrop-blur-sm"
                  />
                  <motion.div 
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#00a6e3]/10 rounded-full backdrop-blur-sm"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}