'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Globe2, Code } from 'lucide-react'

export default function Solution() {
  return (
    <section id="solution" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-3 bg-accent/20 border-3 border-accent text-accent font-bold text-sm mb-6">
            ✅ THE SOLUTION
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            MEET <span className="text-primary">ORIGINMARK</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            Flip the problem completely. Instead of detecting fakes after they spread, 
            we let creators sign their real media at the moment of creation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-surface border-3 border-white p-8">
              <h3 className="text-2xl font-extrabold text-white mb-8">
                Think of it as a <span className="text-primary">digital birth certificate</span> for every piece of content.
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-primary border-3 border-white flex items-center justify-center flex-shrink-0 shadow-neobrut-primary">
                    <Shield className="w-7 h-7 text-background" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-lg">PREVENTION OVER DETECTION</h4>
                    <p className="text-gray-400">Build trust at the source, not after damage is done</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-accent border-3 border-white flex items-center justify-center flex-shrink-0 shadow-neobrut-dark">
                    <Lock className="w-7 h-7 text-background" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-lg">CRYPTOGRAPHIC TRUST</h4>
                    <p className="text-gray-400">Every signature is mathematically verifiable</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-blue-500 border-3 border-white flex items-center justify-center flex-shrink-0 shadow-neobrut">
                    <Globe2 className="w-7 h-7 text-background" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-lg">INDUSTRY ALIGNED</h4>
                    <p className="text-gray-400">Built on C2PA standard backed by Adobe, Google, Microsoft</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, x: 0 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-surface border-3 border-white p-6 hover:border-red-500 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-gray-500 tracking-wider">TRADITIONAL APPROACH</span>
                <span className="text-2xl">❌</span>
              </div>
              <p className="text-gray-400 font-medium">
                Detect fake media after it spreads → Arms race with generators → Always one step behind
              </p>
            </div>

            <div className="bg-surface border-3 border-accent p-6 hover:border-accent transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-gray-500 tracking-wider">ORIGINMARK APPROACH</span>
                <span className="text-2xl">✅</span>
              </div>
              <p className="text-white font-medium">
                Sign at creation → Embed immutable metadata → Verify anywhere → Trust established
              </p>
            </div>

            <div className="flex items-center space-x-3 text-sm text-gray-500 mt-6">
              <Code className="w-5 h-5" />
              <span className="font-bold tracking-wider">OPEN SOURCE IMPLEMENTATION OF THE C2PA STANDARD</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-surface border-3 border-white p-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2">
                INDUSTRY-BACKED TECHNOLOGY
              </h3>
              <p className="text-gray-400">
                OriginMark implements the C2PA (Coalition for Content Provenance and Authenticity) standard
              </p>
            </div>
            <div className="flex items-center space-x-8 opacity-60">
              <span className="text-2xl font-extrabold text-white">ADOBE</span>
              <span className="text-2xl font-extrabold text-white">MICROSOFT</span>
              <span className="text-2xl font-extrabold text-white">GOOGLE</span>
              <span className="text-2xl font-extrabold text-white">BBC</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
