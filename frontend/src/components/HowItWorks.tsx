'use client'

import { motion } from 'framer-motion'
import { Upload, FileSignature, CheckCircle, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: '1. SIGN',
    description: 'Creator uploads their media and signs it with their private key. This creates a unique cryptographic signature.',
    color: 'bg-blue-500',
    borderColor: 'border-blue-500',
  },
  {
    icon: FileSignature,
    title: '2. EMBED',
    description: 'The signature is embedded directly into the file metadata. It travels with the image everywhere.',
    color: 'bg-primary',
    borderColor: 'border-primary',
  },
  {
    icon: CheckCircle,
    title: '3. VERIFY',
    description: 'Anyone can verify the signature against the creator\'s public key on the blockchain. Instant trust.',
    color: 'bg-accent',
    borderColor: 'border-accent',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-3 bg-primary/20 border-3 border-primary text-primary font-bold text-sm mb-6">
            📋 HOW IT WORKS
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            THREE STEPS TO <span className="text-accent">TRUST</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            Simple for creators, powerful verification for everyone.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className={`bg-background border-3 ${step.borderColor} p-8 h-full`}>
                <div className={`w-20 h-20 ${step.color} border-3 border-white flex items-center justify-center mb-6 shadow-neobrut`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-extrabold text-white mb-4 tracking-wider">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                  <div className="w-12 h-12 bg-white border-3 border-black flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-black" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-background border-3 border-white overflow-hidden"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-extrabold text-white mb-4">
                SEE WHAT HAPPENS WHEN SIGNATURES ARE STRIPPED
              </h3>
              <p className="text-gray-400 mb-6 font-medium">
                When someone shares your signed image on WhatsApp or social media, 
                the metadata often gets stripped. OriginMark detects this — showing 
                viewers exactly what happened.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 bg-accent/10 border-3 border-accent p-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                  <span className="text-white font-bold">Original: ✅ Verified by @creator</span>
                </div>
                <div className="flex items-center space-x-3 bg-red-500/10 border-3 border-red-500 p-4">
                  <CheckCircle className="w-6 h-6 text-red-500" />
                  <span className="text-white font-bold">Reposted: ❌ No signature found</span>
                </div>
              </div>
            </div>
            <div className="bg-muted p-8 md:p-12 flex items-center justify-center border-l-3 border-white">
              <div className="text-center">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-background border-3 border-accent p-6">
                    <div className="text-4xl mb-2">🖼️</div>
                    <div className="text-sm text-gray-500 font-bold tracking-wider mb-1">ORIGINAL</div>
                    <div className="text-xs text-accent font-bold">✅ VERIFIED</div>
                  </div>
                  <div className="bg-background border-3 border-red-500 p-6">
                    <div className="text-4xl mb-2">📱</div>
                    <div className="text-sm text-gray-500 font-bold tracking-wider mb-1">SHARED</div>
                    <div className="text-xs text-red-500 font-bold">❌ UNKNOWN</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
