'use client'

import { motion } from 'framer-motion'
import { Shield, CheckCircle, FileSignature, Globe } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      
      <div className="absolute top-40 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-6 py-3 bg-surface border-3 border-primary text-primary font-bold text-sm mb-8 shadow-neobrut-primary">
            🛡️ CONTENT PROVENANCE PLATFORM
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-extrabold text-white mb-8 text-balance tracking-tight"
        >
          EVERY PIECE OF CONTENT HAS
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            A STORY.
          </span>
          <br />
          <span className="text-white">VERIFY ITS ORIGIN.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-medium"
        >
          Cryptographically sign your images, videos, and audio at the moment of creation. 
          Build an immutable chain of trust from creator to viewer.
        </motion.p>

        <motion.div 
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a 
            href="#solution"
            className="px-8 py-4 bg-primary text-background border-3 border-white font-bold text-lg hover:bg-accent transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-neobrut flex items-center justify-center space-x-2"
          >
            <Shield className="w-5 h-5" />
            <span>LEARN HOW IT WORKS</span>
          </a>
          <a 
            href="#how-it-works"
            className="px-8 py-4 bg-surface text-white border-3 border-white font-bold text-lg hover:bg-white hover:text-background transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-neobrut flex items-center justify-center space-x-2"
          >
            <FileSignature className="w-5 h-5" />
            <span>SEE DEMO</span>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex items-center justify-center space-x-12 text-sm font-bold tracking-wider"
        >
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span className="text-gray-300">C2PA COMPATIBLE</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span className="text-gray-300">BLOCKCHAIN SECURED</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-accent" />
            <span className="text-gray-300">OPEN SOURCE</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 relative"
        >
          <div className="bg-surface border-3 border-white p-8 max-w-4xl mx-auto shadow-neobrut">
            <div className="flex items-center justify-center space-x-8 mb-6">
              <div className="w-16 h-16 bg-green-500 border-3 border-white flex items-center justify-center shadow-neobrut">
                <FileSignature className="w-8 h-8 text-background" />
              </div>
              <div className="h-2 w-24 bg-white" />
              <div className="w-16 h-16 bg-primary border-3 border-white flex items-center justify-center shadow-neobrut">
                <Shield className="w-8 h-8 text-background" />
              </div>
              <div className="h-2 w-24 bg-white" />
              <div className="w-16 h-16 bg-accent border-3 border-white flex items-center justify-center shadow-neobrut-dark">
                <Globe className="w-8 h-8 text-background" />
              </div>
            </div>
            <p className="text-white font-bold tracking-widest text-lg">
              SIGN → EMBED → VERIFY
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
