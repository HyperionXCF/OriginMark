'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, TrendingUp, Eye, XCircle } from 'lucide-react'

const stats = [
  { label: 'FAKE MEDIA ONLINE', value: '95%', description: 'of visual content will be synthetic by 2026' },
  { label: 'DEEPFAKE VIDEOS', value: '50K+', description: 'created daily with AI tools' },
  { label: 'DETECTION RATE', value: '<30%', description: 'current detection accuracy' },
  { label: 'TIME TO SPREAD', value: '<1HR', description: 'for fake news to go viral' },
]

export default function ProblemStatement() {
  return (
    <section id="problem" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-3 bg-red-500/20 border-3 border-red-500 text-red-500 font-bold text-sm mb-6">
            ⚠️ THE CRISIS
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            THE DEEPFAKE CRISIS
            <br />
            <span className="text-red-500">IS HERE.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            Every day, fake images and videos spread faster than the truth. 
            Detection isn't working. It's time for a new approach.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface border-3 border-white p-6 text-center hover:border-red-500 transition-colors"
            >
              <div className="text-5xl font-extrabold text-red-500 mb-2">{stat.value}</div>
              <div className="text-white font-bold tracking-wider text-sm mb-1">{stat.label}</div>
              <div className="text-gray-500 text-xs">{stat.description}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-surface border-3 border-red-500 p-8"
        >
          <div className="flex items-start space-x-6">
            <AlertTriangle className="w-12 h-12 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">THE DETECTION PROBLEM</h3>
              <p className="text-gray-300 font-medium leading-relaxed">
                Current solutions try to detect fakes <em className="text-red-400">after</em> they've already spread. 
                It's a losing battle — AI-generated content is getting indistinguishable from real. 
                We need to verify authenticity at the <strong className="text-white">source</strong>, not after the damage is done.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="flex items-start space-x-4 bg-surface border-3 border-muted p-6">
            <XCircle className="w-8 h-8 text-gray-500 flex-shrink-0" />
            <div>
              <h4 className="font-extrabold text-white mb-2">DETECTION IS REACTIVE</h4>
              <p className="text-gray-500 text-sm">By the time fakes are detected, they've already spread</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 bg-surface border-3 border-muted p-6">
            <TrendingUp className="w-8 h-8 text-gray-500 flex-shrink-0" />
            <div>
              <h4 className="font-extrabold text-white mb-2">ARMS RACE</h4>
              <p className="text-gray-500 text-sm">Detectors constantly play catch-up with generators</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 bg-surface border-3 border-muted p-6">
            <Eye className="w-8 h-8 text-gray-500 flex-shrink-0" />
            <div>
              <h4 className="font-extrabold text-white mb-2">NO SOURCE OF TRUTH</h4>
              <p className="text-gray-500 text-sm">No way to verify if media was truly from the claimed creator</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
