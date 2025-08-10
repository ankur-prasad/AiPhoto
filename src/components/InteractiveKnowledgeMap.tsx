import React, { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import ScaleNavigation from './ScaleNavigation'
import KnowledgeVisualization from './KnowledgeVisualization'
import ChatSidebar from './ChatSidebar'
import { useKnowledgeMapStore } from '@/stores/knowledgeMapStore'
import { ENHANCED_INITIAL_NODES, createNodeMap } from '@/data/knowledgeData'
import { saveKnowledgeMapState } from '@/stores/knowledgeMapStore'

interface InteractiveKnowledgeMapProps {
  onBackClick?: () => void
}

export default function InteractiveKnowledgeMap({ onBackClick }: InteractiveKnowledgeMapProps) {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const { 
    nodes, 
    sidebar_collapsed, 
    view_mode,
    current_scale,
    selected_node,
    setCurrentScale,
    setViewMode,
    selectNode,
    toggleSidebar,
    loadFromLocal 
  } = useKnowledgeMapStore()

  // Initialize window size
  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Initialize nodes if empty
  useEffect(() => {
    if (nodes.size === 0) {
      // Load from localStorage first
      loadFromLocal()
      
      // If still empty after loading, initialize with default nodes
      setTimeout(() => {
        if (useKnowledgeMapStore.getState().nodes.size === 0) {
          const nodeMap = createNodeMap(ENHANCED_INITIAL_NODES)
          nodeMap.forEach((node) => {
            useKnowledgeMapStore.getState().addNode(node)
          })
          // Focus on the central "I" node
          useKnowledgeMapStore.getState().selectNode('i')
          // Save the initial state
          saveKnowledgeMapState()
        }
      }, 100)
    } else if (selected_node === null) {
      // If nodes exist but no node is selected, select the "I" node
      selectNode('i')
    }
  }, [nodes.size, loadFromLocal, selected_node, selectNode])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case 's':
            event.preventDefault()
            saveKnowledgeMapState()
            break
          case 't':
            event.preventDefault()
            toggleSidebar()
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [toggleSidebar])

  // Calculate layout dimensions
  const sidebarWidth = sidebar_collapsed ? 60 : 400
  const scaleNavWidth = 250
  const visualizationWidth = windowSize.width - scaleNavWidth - sidebarWidth

  if (windowSize.width === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900">
        <div className="text-white text-lg">Loading Interactive Knowledge Map...</div>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex h-screen bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900 overflow-hidden"
    >
      {/* Scale Navigation Sidebar */}
      <ScaleNavigation />

      {/* Main Content Area */}
      <div className="flex flex-1">
        {/* Visualization Canvas */}
        <div className="flex-1 relative">
          <KnowledgeVisualization 
            width={visualizationWidth} 
            height={windowSize.height} 
          />

          {/* Home button - positioned to the left of AI Explorer sidebar */}
          {onBackClick && (
            <button
              onClick={onBackClick}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-50 group bg-slate-900/80 backdrop-blur-sm rounded-full p-3 hover:bg-slate-800/80 transition-all duration-300"
              style={{
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(0, 255, 255, 0.1)',
              }}
            >
              <Home 
                size={20} 
                className="text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-200" 
                style={{
                  filter: 'drop-shadow(0 0 5px rgba(0, 255, 255, 0.5))',
                }}
              />
            </button>
          )}

          {/* Floating UI elements */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setViewMode(view_mode === 'all' ? 'consciousness_only' : 'all')}
              className="px-3 py-2 bg-black/50 backdrop-blur-sm text-white text-xs rounded border border-white/20 hover:bg-white/10 transition-colors"
            >
              View: {view_mode === 'all' ? 'All Scales' : view_mode.replace(/_/g, ' ')}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleSidebar}
              className="px-3 py-2 bg-black/50 backdrop-blur-sm text-white text-xs rounded border border-white/20 hover:bg-white/10 transition-colors"
            >
              Press C to toggle • T for chat
            </motion.button>
          </div>

          {/* Scale info overlay */}
          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white text-sm">
            <div className="font-medium">{current_scale.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</div>
            <div className="text-xs text-gray-300 mt-1">{nodes.size} total concepts</div>
          </div>
        </div>

        {/* AI Explorer Sidebar */}
        <ChatSidebar />
      </div>
    </motion.div>
  )
}
