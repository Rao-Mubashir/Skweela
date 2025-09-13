import React from 'react';
import { motion } from 'motion/react';
import logo from "figma:asset/3f724d227b16c0cee490d763e72173d3e9b8c4dc.png";
import svgPaths from "../imports/svg-5csenh6zdv";

export function Footer() {
  return (
    <footer className="bg-[#00a6e3] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4">
              <img 
                src={logo}
                alt="Skweela Logo"
                className="h-16 w-auto"
              />
            </div>
            <p className="text-white/90 leading-relaxed">
              Skweela est un logiciel de gestion scolaire disponible sur PC, Android et iOs.
            </p>
          </motion.div>

          {/* À Propos */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold uppercase tracking-wide">À Propos</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">À Propos de nous</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </motion.div>

          {/* Liens utiles */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold uppercase tracking-wide">Liens utiles</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Politique de confidentialités</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Conditions générales</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition-colors">Démo gratuite</a></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold uppercase tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-white/80 mt-1" fill="currentColor" viewBox="0 0 10 10">
                  <path d={svgPaths.p360a1200} />
                </svg>
                <span className="text-white/80 text-sm leading-relaxed">
                  82 Bd Abdelmoumen, Casablanca 20250, Maroc
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 10 10">
                  <path d={svgPaths.pd42c2f0} />
                </svg>
                <span className="text-white/80">+212 771-242810</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 10 10">
                  <path d={svgPaths.p38d17380} />
                </svg>
                <span className="text-white/80">contact@skweela.com</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#d92d8a] py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-white/90">
            ©2025 Skweela<span className="text-white"> copyright all right reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}