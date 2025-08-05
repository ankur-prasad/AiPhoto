export enum Scale {
  COSMIC_SCALE = 'cosmic_scale',
  PHYSICAL_REALITY = 'physical_reality',
  MOLECULAR = 'molecular',
  ATOMIC = 'atomic',
  SUBATOMIC = 'subatomic',
  QUANTUM_SCALE = 'quantum_scale'
}

export enum ConnectionType {
  INFLUENCES = 'influences',
  CONTAINS = 'contains',
  EMERGES_FROM = 'emerges_from',
  CORRELATES_WITH = 'correlates_with',
  ENABLES = 'enables',
  CONSTRAINS = 'constrains',
  RESONATES_WITH = 'resonates_with',
  TRANSFORMS_INTO = 'transforms_into',
  REFLECTS = 'reflects',
  CHANNELS = 'channels',
  AMPLIFIES = 'amplifies',
  HARMONIZES_WITH = 'harmonizes_with',
  ENCOMPASSES = 'encompasses',
  TRANSCENDS = 'transcends',
  UNIFIES = 'unifies',
  GROUNDS = 'grounds',
  EXPRESSES = 'expresses'
}

export interface Position {
  x: number
  y: number
}

export interface Connection {
  target_id: string
  type: ConnectionType
  strength: number
  description?: string
}

export interface KnowledgeNode {
  id: string
  label: string
  description: string
  scale: Scale
  category: 'consciousness' | 'physical'
  importance: number
  connections: Connection[]
  position?: Position
  children_ids: string[]
  parent_id?: string
  is_expanded: boolean
  metadata?: {
    [key: string]: any
  }
}

export interface ConversationMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  entities_extracted?: string[]
}

export interface KnowledgeMapState {
  nodes: Map<string, KnowledgeNode>
  current_scale: Scale
  view_mode: 'all' | 'consciousness_only' | 'physical_only'
  selected_node: string | null
  conversation_history: ConversationMessage[]
  sidebar_collapsed: boolean
  last_updated: Date
}
