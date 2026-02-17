'use client'

import { motion } from 'framer-motion'
import { Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background border-b-3 border-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary border-3 border-white flex items-center justify-center shadow-neobrut">
              <Shield className="w-6 h-6 text-background" />
            </div>
            <span className="text-xl font-bold text-white">ORIGINMARK</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#problem" className="text-gray-400 hover:text-primary transition-colors font-medium">
              PROBLEM
            </Link>
            <Link href="#solution" className="text-gray-400 hover:text-primary transition-colors font-medium">
              SOLUTION
            </Link>
            <Link href="#how-it-works" className="text-gray-400 hover:text-primary transition-colors font-medium">
              HOW IT WORKS
            </Link>
            <Link href="#architecture" className="text-gray-400 hover:text-primary transition-colors font-medium">
              ARCHITECTURE
            </Link>
            <Link href="#features" className="text-gray-400 hover:text-primary transition-colors font-medium">
              FEATURES
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              href="/verify"
              className="hidden sm:block px-4 py-2 text-white hover:text-primary transition-colors font-medium border-2 border-transparent hover:border-white"
            >
              VERIFY
            </Link>
            <Link 
              href="/sign"
              className="px-6 py-2 bg-primary text-background border-3 border-white font-bold hover:bg-accent hover:text-background transition-colors flex items-center space-x-2 shadow-neobrut hover:shadow-neobrut-accent hover:translate-x-[-2px] hover:translate-y-[-2px]"
            >
              <span>GET STARTED</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
