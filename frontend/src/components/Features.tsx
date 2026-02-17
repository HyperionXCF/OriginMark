'use client'

import { motion } from 'framer-motion'
import { Shield, Database, Globe2, Zap, Lock, Users } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'CRYPTOGRAPHIC SECURITY',
    description: 'Every signature uses industry-standard RSA-256 encryption. Mathematically verifiable, impossible to forge.',
  },
  {
    icon: Database,
    title: 'IMMUTABLE LEDGER',
    description: 'Signatures logged on Polygon blockchain. Transparent, auditable, and tamper-proof.',
  },
  {
    icon: Globe2,
    title: 'OPEN STANDARD',
    description: 'Built on C2PA standard. No vendor lock-in, community-driven, future-proof.',
  },
  {
    icon: Zap,
    title: 'INSTANT VERIFICATION',
    description: 'Verify any image in milliseconds. Perfect for high-traffic platforms and content moderation.',
  },
  {
    icon: Lock,
    title: 'PRIVACY FIRST',
    description: 'No personal data required. Creators stay anonymous while building verifiable reputation.',
  },
  {
    icon: Users,
    title: 'CREATOR OWNERSHIP',
    description: 'Give creators control over their work. Build direct audience relationships without intermediaries.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-3 bg-white/10 border-3 border-white text-white font-bold text-sm mb-6">
            ✨ FEATURES
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            WHY <span className="text-primary">ORIGINMARK</span>?
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            Built for the next generation of content authenticity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-surface border-3 border-white p-8 hover:bg-primary hover:border-primary transition-all duration-200 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-neobrut"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-extrabold text-white group-hover:text-white mb-3 tracking-wider">
                {feature.title}
              </h3>
              <p className="text-gray-400 group-hover:text-white/80 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-surface border-3 border-white p-8 text-center hover:border-accent transition-colors">
            <div className="text-5xl font-extrabold text-primary mb-2">256-BIT</div>
            <div className="text-gray-400 font-bold tracking-wider">ENCRYPTION</div>
          </div>
          <div className="bg-surface border-3 border-white p-8 text-center hover:border-accent transition-colors">
            <div className="text-5xl font-extrabold text-primary mb-2">&lt;100MS</div>
            <div className="text-gray-400 font-bold tracking-wider">VERIFICATION</div>
          </div>
          <div className="bg-surface border-3 border-white p-8 text-center hover:border-accent transition-colors">
            <div className="text-5xl font-extrabold text-primary mb-2">$0.001</div>
            <div className="text-gray-400 font-bold tracking-wider">COST PER SIGNATURE</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
