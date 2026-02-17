'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, FileSignature, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
        backgroundSize: '30px 30px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-7xl font-extrabold text-black mb-6 tracking-tight">
            READY TO BUILD
            <br />
            <span className="text-white">TRUST?</span>
          </h2>
          <p className="text-xl text-black/70 max-w-2xl mx-auto font-bold">
            Join the movement towards a more authentic internet. 
            Sign your content, prove its origin, and empower your audience to verify.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link
            href="/register"
            className="px-8 py-5 bg-black text-white border-3 border-black font-bold text-lg hover:bg-white hover:text-black transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-neobrut-dark flex items-center justify-center space-x-2"
          >
            <Shield className="w-5 h-5" />
            <span>REGISTER AS CREATOR</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          
          <Link
            href="/sign"
            className="px-8 py-5 bg-white text-black border-3 border-black font-bold text-lg hover:bg-black hover:text-white transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-neobrut-dark flex items-center justify-center space-x-2"
          >
            <FileSignature className="w-5 h-5" />
            <span>SIGN YOUR MEDIA</span>
          </Link>

          <Link
            href="/verify"
            className="px-8 py-5 bg-black text-white border-3 border-black font-bold text-lg hover:bg-white hover:text-black transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] shadow-neobrut-dark flex items-center justify-center space-x-2"
          >
            <CheckCircle className="w-5 h-5" />
            <span>VERIFY CONTENT</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 1 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center text-black/60 text-sm font-bold tracking-wider"
        >
          <p>NO CREDIT CARD REQUIRED • FREE TESTNET • OPEN SOURCE</p>
        </motion.div>
      </div>
    </section>
  )
}
