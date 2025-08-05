import { create } from 'zustand'
import { KnowledgeMapState, KnowledgeNode, Scale, ConversationMessage } from '@/data/knowledgeTypes'

interface KnowledgeMapStore extends KnowledgeMapState {
  // Navigation actions
  setCurrentScale: (scale: Scale) => void
  setViewMode: (mode: 'all' | 'consciousness_only' | 'physical_only') => void
  selectNode: (nodeId: string | null) => void
  
  // Node management
  addNode: (node: KnowledgeNode) => void
  updateNode: (nodeId: string, updates: Partial<KnowledgeNode>) => void
  removeNode: (nodeId: string) => void
  expandNode: (nodeId: string) => void
  collapseNode: (nodeId: string) => void
  
  // Conversation management
  addMessage: (message: Omit<ConversationMessage, 'id' | 'timestamp'>) => void
  processLLMResponse: (response: string) => void
  
  // UI state
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  
  // Persistence
  saveToLocal: () => void
  loadFromLocal: () => void
}

export const useKnowledgeMapStore = create<KnowledgeMapStore>((set, get) => ({
  // Initial state
  nodes: new Map(),
  current_scale: Scale.COLLECTIVE_CONSCIOUSNESS,
  view_mode: 'all',
  selected_node: null,
  conversation_history: [],
  sidebar_collapsed: false,
  last_updated: new Date(),

  // Navigation actions
  setCurrentScale: (scale) => set({ current_scale: scale, last_updated: new Date() }),
  setViewMode: (mode) => set({ view_mode: mode, last_updated: new Date() }),
  selectNode: (nodeId) => set({ selected_node: nodeId, last_updated: new Date() }),

  // Node management
  addNode: (node) => set((state) => {
    const newNodes = new Map(state.nodes)
    newNodes.set(node.id, node)
    return { nodes: newNodes, last_updated: new Date() }
  }),

  updateNode: (nodeId, updates) => set((state) => {
    const newNodes = new Map(state.nodes)
    const existingNode = newNodes.get(nodeId)
    if (existingNode) {
      newNodes.set(nodeId, { ...existingNode, ...updates })
    }
    return { nodes: newNodes, last_updated: new Date() }
  }),

  removeNode: (nodeId) => set((state) => {
    const newNodes = new Map(state.nodes)
    newNodes.delete(nodeId)
    return { nodes: newNodes, last_updated: new Date() }
  }),

  expandNode: (nodeId) => set((state) => {
    const newNodes = new Map(state.nodes)
    const node = newNodes.get(nodeId)
    if (node) {
      newNodes.set(nodeId, { ...node, is_expanded: true })
    }
    return { nodes: newNodes, last_updated: new Date() }
  }),

  collapseNode: (nodeId) => set((state) => {
    const newNodes = new Map(state.nodes)
    const node = newNodes.get(nodeId)
    if (node) {
      newNodes.set(nodeId, { ...node, is_expanded: false })
    }
    return { nodes: newNodes, last_updated: new Date() }
  }),

  // Conversation management
  addMessage: (message) => set((state) => ({
    conversation_history: [
      ...state.conversation_history,
      {
        ...message,
        id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date()
      }
    ],
    last_updated: new Date()
  })),

  processLLMResponse: (response) => {
    // Simple entity extraction - look for potential concepts
    const entities = extractEntitiesFromText(response)
    
    set((state) => {
      const newNodes = new Map(state.nodes)
      
      // Add new nodes for extracted entities
      entities.forEach(entity => {
        if (!newNodes.has(entity.toLowerCase().replace(/\s+/g, '_'))) {
          const newNode: KnowledgeNode = {
            id: entity.toLowerCase().replace(/\s+/g, '_'),
            label: entity,
            description: `Concept extracted from conversation: ${entity}`,
            scale: state.current_scale,
            category: 'consciousness', // Default to consciousness for extracted concepts
            importance: 0.3,
            connections: [],
            children_ids: [],
            is_expanded: false,
            position: {
              x: Math.random() * 800 + 100,
              y: Math.random() * 600 + 100
            }
          }
          newNodes.set(newNode.id, newNode)
        }
      })
      
      return { 
        nodes: newNodes,
        last_updated: new Date()
      }
    })
  },

  // UI state
  toggleSidebar: () => set((state) => ({ 
    sidebar_collapsed: !state.sidebar_collapsed,
    last_updated: new Date()
  })),

  setSidebarCollapsed: (collapsed) => set({ 
    sidebar_collapsed: collapsed,
    last_updated: new Date()
  }),

  // Persistence
  saveToLocal: () => {
    const state = get()
    const dataToSave = {
      nodes: Array.from(state.nodes.entries()),
      current_scale: state.current_scale,
      view_mode: state.view_mode,
      selected_node: state.selected_node,
      conversation_history: state.conversation_history,
      sidebar_collapsed: state.sidebar_collapsed,
      last_updated: state.last_updated
    }
    localStorage.setItem('knowledge_map_state', JSON.stringify(dataToSave))
  },

  loadFromLocal: () => {
    try {
      const saved = localStorage.getItem('knowledge_map_state')
      if (saved) {
        const data = JSON.parse(saved)
        set({
          nodes: new Map(data.nodes || []),
          current_scale: data.current_scale || Scale.COLLECTIVE_CONSCIOUSNESS,
          view_mode: data.view_mode || 'all',
          selected_node: data.selected_node || null,
          conversation_history: data.conversation_history || [],
          sidebar_collapsed: data.sidebar_collapsed || false,
          last_updated: new Date(data.last_updated) || new Date()
        })
      }
    } catch (error) {
      console.error('Failed to load knowledge map state from localStorage:', error)
    }
  }
}))

// Helper function to extract entities from text
function extractEntitiesFromText(text: string): string[] {
  // Simple regex-based entity extraction
  const concepts = [
    /\b(consciousness|awareness|mind|thought|perception|cognition)\b/gi,
    /\b(quantum|neural|molecular|atomic|subatomic)\b/gi,
    /\b(universe|reality|existence|being|experience)\b/gi,
    /\b(meditation|mindfulness|attention|focus|intention)\b/gi,
    /\b(energy|vibration|frequency|resonance|field)\b/gi,
    /\b(time|space|dimension|scale|level)\b/gi,
    /\b(connection|relationship|interaction|influence|correlation)\b/gi,
    /\b(emergence|complexity|pattern|structure|organization)\b/gi
  ]
  
  const entities: string[] = []
  concepts.forEach(regex => {
    const matches = text.match(regex)
    if (matches) {
      entities.push(...matches.map(match => match.toLowerCase()))
    }
  })
  
  // Remove duplicates and return
  return Array.from(new Set(entities))
}

// Export save function for manual triggers
export const saveKnowledgeMapState = () => {
  useKnowledgeMapStore.getState().saveToLocal()
}
