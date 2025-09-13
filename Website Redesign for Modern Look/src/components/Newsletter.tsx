import React from 'react';
import { motion } from 'motion/react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Newsletter() {
  return (
    <section className="bg-[#00a6e3] py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              S'inscrire à notre Newsletter
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <Input 
              type="email"
              placeholder="Email"
              className="flex-1 bg-white/95 border-white/20 text-[#25245f] placeholder:text-[#25245f]/60 rounded-lg px-4 py-3"
            />
            <Button 
              className="bg-[#d92d8a] hover:bg-[#c02577] text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              S'abonner
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}