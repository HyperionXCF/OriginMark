'use client'

import { motion } from 'framer-motion'
import { 
  Upload, 
  Key, 
  FileSignature, 
  Database, 
  Shield, 
  CheckCircle,
  ArrowRight,
  Hexagon,
  Lock,
  Globe,
  Server
} from 'lucide-react'

const architectureSteps = [
  {
    step: '01',
    icon: Upload,
    title: 'UPLOAD',
    description: 'Creator uploads image, video, or audio file to the platform',
    color: 'bg-blue-500',
    borderColor: 'border-blue-500',
  },
  {
    step: '02',
    icon: Key,
    title: 'GENERATE KEYS',
    description: 'System generates cryptographic key pair (private + public key)',
    color: 'bg-yellow-500',
    borderColor: 'border-yellow-500',
  },
  {
    step: '03',
    icon: FileSignature,
    title: 'SIGN',
    description: 'Media hash is signed with creator\'s private key (RSA-256)',
    color: 'bg-primary',
    borderColor: 'border-primary',
  },
  {
    step: '04',
    icon: Database,
    title: 'EMBED METADATA',
    description: 'Signature embedded into file metadata (EXIF/C2PA format)',
    color: 'bg-purple-500',
    borderColor: 'border-purple-500',
  },
  {
    step: '05',
    icon: Hexagon,
    title: 'LOG TO CHAIN',
    description: 'Public key + signature hash logged to Polygon blockchain',
    color: 'bg-accent',
    borderColor: 'border-accent',
  },
  {
    step: '06',
    icon: CheckCircle,
    title: 'VERIFY',
    description: 'Anyone can verify authenticity against on-chain public key',
    color: 'bg-green-500',
    borderColor: 'border-green-500',
  },
]

const techStack = [
  { name: 'Next.js', category: 'Frontend' },
  { name: 'FastAPI', category: 'Backend' },
  { name: 'Solidity', category: 'Smart Contract' },
  { name: 'Polygon', category: 'Blockchain' },
  { name: 'Python', category: 'Cryptography' },
  { name: 'Web3.py', category: 'Blockchain' },
  { name: 'RSA-256', category: 'Encryption' },
  { name: 'C2PA', category: 'Standard' },
]

export default function Architecture() {
  return (
    <section id="architecture" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-3 bg-blue-500/20 border-3 border-blue-500 text-blue-500 font-bold text-sm mb-6">
            🏗️ SYSTEM ARCHITECTURE
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            HOW <span className="text-primary">ORIGINMARK</span> WORKS
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            A complete end-to-end system for content authentication and verification
          </p>
        </motion.div>

        {/* Main Architecture Flow */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="bg-surface border-3 border-white p-8 overflow-x-auto">
            <div className="flex items-center justify-center min-w-[800px] flex-wrap gap-4">
              {/* Creator */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-primary border-3 border-white flex items-center justify-center shadow-neobrut">
                  <Upload className="w-12 h-12 text-background" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">CREATOR</div>
                  <div className="text-gray-500 text-xs">Uploads Media</div>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-500" />

              {/* Signer API */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-blue-500 border-3 border-white flex items-center justify-center shadow-neobrut">
                  <Server className="w-12 h-12 text-white" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">SIGNER API</div>
                  <div className="text-gray-500 text-xs">Process & Sign</div>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-500" />

              {/* Cryptographic Process */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-yellow-500 border-3 border-white flex items-center justify-center shadow-neobrut">
                  <Lock className="w-12 h-12 text-background" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">CRYPTO</div>
                  <div className="text-gray-500 text-xs">RSA-256 Signing</div>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-500" />

              {/* Metadata Embed */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-purple-500 border-3 border-white flex items-center justify-center shadow-neobrut">
                  <FileSignature className="w-12 h-12 text-white" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">METADATA</div>
                  <div className="text-gray-500 text-xs">Embed Signature</div>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-500" />

              {/* Polygon */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-accent border-3 border-white flex items-center justify-center shadow-neobrut-dark">
                  <Hexagon className="w-12 h-12 text-background" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">POLYGON</div>
                  <div className="text-gray-500 text-xs">Log to Chain</div>
                </div>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-500" />

              {/* Verifier */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-green-500 border-3 border-white flex items-center justify-center shadow-neobrut">
                  <Shield className="w-12 h-12 text-white" />
                </div>
                <div className="mt-4 text-center">
                  <div className="text-white font-bold">VERIFY</div>
                  <div className="text-gray-500 text-xs">Check Authenticity</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Steps */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-extrabold text-white text-center mb-10">
            DETAILED WORKFLOW
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {architectureSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-surface border-3 border-white p-6 hover:border-accent transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${step.color} border-3 border-white flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-4xl font-extrabold text-gray-700">{step.step}</span>
                </div>
                <h4 className="text-lg font-extrabold text-white mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm font-medium">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-extrabold text-white text-center mb-10">
            TECH STACK
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 1, scale: 1 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-3 bg-surface border-3 border-white hover:border-primary transition-colors"
              >
                <span className="text-white font-bold">{tech.name}</span>
                <span className="text-gray-500 text-sm ml-2">— {tech.category}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Smart Contract Info */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-surface border-3 border-accent p-8"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-4">
                🧱 SMART CONTRACT
              </h3>
              <p className="text-gray-400 mb-6 font-medium">
                Deployed on Polygon Mumbai Testnet for the hackathon demo.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-white font-bold">registerCreator(username, publicKey)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-white font-bold">logSignature(mediaHash, filename)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-white font-bold">getCreator(address)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-white font-bold">getSignatures(address)</span>
                </div>
              </div>
            </div>
            <div className="bg-background border-3 border-white p-6">
              <div className="text-gray-500 text-sm mb-2 font-bold">CONTRACT ADDRESS</div>
              <div className="text-white font-mono text-xs break-all bg-surface p-3 border">
                0x0000000000000000000000000000000000000000
              </div>
              <div className="text-gray-500 text-sm mt-4 mb-2 font-bold">NETWORK</div>
              <div className="text-white font-bold">Polygon Mumbai Testnet</div>
              <div className="text-gray-500 text-sm mt-4 mb-2 font-bold">GAS COST</div>
              <div className="text-white font-bold">~$0.001 per transaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
