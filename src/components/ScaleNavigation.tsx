import React from 'react'
import { motion } from 'framer-motion'
import { useKnowledgeMapStore } from '@/stores/knowledgeMapStore'
import { Scale } from '@/data/knowledgeTypes'
import { Brain, User, Globe, Atom, Eye, Heart } from 'lucide-react'

// Key concepts from your mind map that users can quickly access
const keyNodes = [
  { id: 'i', label: 'I (Start Here)', icon: User, color: '#f59e0b' },
  { id: 'present', label: 'Being in Present', icon: Eye, color: '#10b981' },
  { id: 'athletes_mentality', label: 'Athletes Mentality', icon: Heart, color: '#ef4444' },
  { id: 'mind', label: 'Mind (UI)', icon: Brain, color: '#8b5cf6' },
  { id: 'external_world', label: 'External World', icon: Globe, color: '#0891b2' },
  { id: 'elementary_particles', label: 'Elementary Particles', icon: Atom, color: '#6366f1' }
]

  const scaleInfo = {
    [Scale.COSMIC_SCALE]: { 
      label: 'Cosmic Scale', 
      description: 'Universe, galaxies, and cosmic structures - the largest observable scale',
      color: '#1e40af' 
    },
    [Scale.PHYSICAL_REALITY]: { 
      label: 'Physical Reality', 
      description: 'Tangible matter, consciousness, and everyday experience',
      color: '#2563eb' 
    },
    [Scale.MOLECULAR]: { 
      label: 'Molecular', 
      description: 'Molecular structures, compounds, and biological systems',
      color: '#3b82f6' 
    },
    [Scale.ATOMIC]: { 
      label: 'Atomic', 
      description: 'Atoms and their electron interactions',
      color: '#60a5fa' 
    },
    [Scale.SUBATOMIC]: { 
      label: 'Subatomic', 
      description: 'Protons, neutrons, and particles within atomic nuclei',
      color: '#93c5fd' 
    },
    [Scale.QUANTUM_SCALE]: { 
      label: 'Quantum Scale', 
      description: 'Elementary particles and quantum mechanical phenomena',
      color: '#bfdbfe' 
    }
  }

export default function ScaleNavigation() {
  const { current_scale, setCurrentScale, view_mode, setViewMode, nodes } = useKnowledgeMapStore()

  const physicalScales = [
    Scale.COSMIC_SCALE,
    Scale.PHYSICAL_REALITY,
    Scale.MOLECULAR,
    Scale.ATOMIC,
    Scale.SUBATOMIC,
    Scale.QUANTUM_SCALE
  ]

  const getNodeCount = (scale: Scale) => {
    return Array.from(nodes.values()).filter(node => node.scale === scale).length
  }

  const ScaleButton = ({ scale }: { scale: Scale }) => {
    const info = scaleInfo[scale]
    const isActive = current_scale === scale
    const nodeCount = getNodeCount(scale)

    return (
      <motion.button
        key={scale}
        whileHover={{ scale: 1.02, x: 5 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setCurrentScale(scale)}
        className={`
          w-full text-left p-3 rounded-lg border transition-all duration-200 mb-2
          ${isActive 
            ? 'bg-white/10 border-white/30 shadow-lg' 
            : 'bg-black/30 border-white/10 hover:bg-white/5 hover:border-white/20'
          }
        `}
        style={{
          boxShadow: isActive ? `0 0 20px ${info.color}40` : 'none'
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span 
              className="text-lg font-bold"
              style={{ color: info.color }}
            >
              •
            </span>
            <div>
              <div className={`font-medium text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>
                {info.label}
              </div>
              <div className="text-xs text-gray-400 mt-1 leading-tight">
                {info.description}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-xs ${isActive ? 'text-white' : 'text-gray-400'}`}>
              {nodeCount}
            </div>
          </div>
        </div>
      </motion.button>
    )
  }

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900/90 to-slate-800/90 backdrop-blur-sm border-r border-white/10 p-4 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-white text-lg font-bold mb-2">Scale Navigator</h2>
        <p className="text-gray-400 text-sm">
          Navigate through physical scales of reality
        </p>
      </div>

      {/* Key Nodes Quick Access */}
      <div className="mb-6">
        <h3 className="text-white text-sm font-semibold mb-3 flex items-center">
          <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
          Key Concepts
        </h3>
        <div className="space-y-2">
          {keyNodes.map((node) => {
            const IconComponent = node.icon
            return (
              <motion.button
                key={node.id}
                whileHover={{ scale: 1.02, x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const { selectNode } = useKnowledgeMapStore.getState()
                  selectNode(node.id)
                }}
                className="w-full text-left p-2 rounded-lg bg-black/20 border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all duration-200"
              >
                <div className="flex items-center space-x-2">
                  <IconComponent 
                    size={16} 
                    style={{ color: node.color }}
                    className="flex-shrink-0"
                  />
                  <span className="text-white text-xs font-medium truncate">
                    {node.label}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="mb-6">
        <div className="flex bg-black/30 rounded-lg p-1 border border-white/10">
          {['All', 'Mind', 'Matter'].map((mode) => {
            const modeValue = mode === 'All' ? 'all' : mode === 'Mind' ? 'consciousness_only' : 'physical_only'
            const isActive = view_mode === modeValue
            
            return (
              <button
                key={mode}
                onClick={() => setViewMode(modeValue as any)}
                className={`
                  flex-1 py-2 px-3 rounded text-xs font-medium transition-all duration-200
                  ${isActive 
                    ? 'bg-white/20 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                {mode}
              </button>
            )
          })}
        </div>
      </div>

      {/* Physical Scales */}
      <div className="mb-6">
        <h3 className="text-white text-sm font-semibold mb-3 uppercase tracking-wide">
          Physical Scales
        </h3>
        {physicalScales.map(scale => (
          <ScaleButton key={scale} scale={scale} />
        ))}
      </div>
    </div>
  )
}
