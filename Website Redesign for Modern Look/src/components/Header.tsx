import React from 'react';
import logo from "figma:asset/3f724d227b16c0cee490d763e72173d3e9b8c4dc.png";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={logo}
              alt="Skweela Logo"
              className="h-12 w-auto"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-[#3a4f66] hover:text-[#00a6e3] transition-colors duration-200 uppercase tracking-wide">
              Accueil
            </a>
            <a href="#" className="text-[#192a3d] hover:text-[#00a6e3] transition-colors duration-200 uppercase tracking-wide">
              Fonctionnalités
            </a>
            <a href="#" className="text-[#192a3d] hover:text-[#00a6e3] transition-colors duration-200 uppercase tracking-wide">
              Modules
            </a>
            <a href="#" className="text-[#192a3d] hover:text-[#00a6e3] transition-colors duration-200 uppercase tracking-wide">
              Blog
            </a>
            <a href="#" className="text-[#192a3d] hover:text-[#00a6e3] transition-colors duration-200 uppercase tracking-wide">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <Button 
            className="bg-[#d92d8a] hover:bg-[#c02577] text-white px-6 py-2 rounded-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Demo
          </Button>
        </div>
      </div>
    </header>
  );
}