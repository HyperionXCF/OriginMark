'use client'

import { Shield, Github, Twitter, Mail } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-background py-16 border-t-3 border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary border-3 border-white flex items-center justify-center shadow-neobrut">
                <Shield className="w-7 h-7 text-background" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-wider">ORIGINMARK</span>
            </Link>
            <p className="text-gray-400 mb-8 max-w-md font-medium">
              Building the future of content authenticity. Cryptographic signatures 
              for every image, video & audio — from creator to viewer.
            </p>
            <div className="flex items-center space-x-4">
              <a 
                href="#" 
                className="w-12 h-12 bg-surface border-3 border-white flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <Github className="w-5 h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-surface border-3 border-white flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-surface border-3 border-white flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-extrabold text-white mb-6 tracking-wider">PLATFORM</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/register" className="hover:text-primary transition-colors font-bold">
                  REGISTER
                </Link>
              </li>
              <li>
                <Link href="/sign" className="hover:text-primary transition-colors font-bold">
                  SIGN MEDIA
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-primary transition-colors font-bold">
                  VERIFY
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-primary transition-colors font-bold">
                  DASHBOARD
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white mb-6 tracking-wider">RESOURCES</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-primary transition-colors font-bold">
                  DOCUMENTATION
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors font-bold">
                  API REFERENCE
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors font-bold">
                  C2PA STANDARD
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors font-bold">
                  GITHUB
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-3 border-muted mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm font-bold tracking-wider">
            © 2025 ORIGINMARK. OPEN SOURCE. BUILT FOR TRUST.
          </p>
          <div className="flex items-center space-x-8 mt-4 md:mt-0 text-sm font-bold tracking-wider">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">TERMS</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">CONTACT</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
