import { KnowledgeNode, Scale, ConnectionType } from './knowledgeTypes'

// Your Complete Mind Map Ontology - Starting from "I" as the central node
export const ENHANCED_INITIAL_NODES: KnowledgeNode[] = [
  // CENTRAL IDENTITY NODE - The Starting Point "I"
  {
    id: 'i',
    label: 'I',
    description: 'Who and When you are - The central consciousness experiencing everything',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 1.0,
    connections: [
      { target_id: 'what_you_are', type: ConnectionType.CONTAINS, strength: 1.0 },
      { target_id: 'mind', type: ConnectionType.CHANNELS, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.ENCOMPASSES, strength: 0.9 },
      { target_id: 'external_world', type: ConnectionType.CORRELATES_WITH, strength: 0.8 }
    ],
    children_ids: ['what_you_are', 'who_i_am', 'athletes_mentality', 'philosophers_mind'],
    is_expanded: true,
    position: { x: 600, y: 400 }
  },

  // WHAT YOU ARE - Core Identity Structure
  {
    id: 'what_you_are',
    label: 'What you are',
    description: 'Your Soul/Psyche/Consciousness experiencing the External World in a form of the Body through the Mind. The External World all consists of matter which scales down to elementary particles, including the Body. One also is connected to the Inner Realm which links you to a spirit.',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.95,
    connections: [
      { target_id: 'i', type: ConnectionType.EXPRESSES, strength: 1.0 },
      { target_id: 'soul_psyche_consciousness', type: ConnectionType.EMERGES_FROM, strength: 1.0 },
      { target_id: 'inner_realm', type: ConnectionType.CHANNELS, strength: 0.8 }
    ],
    children_ids: ['soul_psyche_consciousness', 'inner_realm'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 600, y: 200 }
  },

  {
    id: 'soul_psyche_consciousness',
    label: 'Soul Psyche Consciousness',
    description: 'The fundamental essence of what you are - pure consciousness that experiences everything',
    scale: Scale.UNIVERSAL_CONSCIOUSNESS,
    category: 'consciousness',
    importance: 1.0,
    connections: [
      { target_id: 'what_you_are', type: ConnectionType.GROUNDS, strength: 1.0 },
      { target_id: 'consciousness', type: ConnectionType.UNIFIES, strength: 1.0 },
      { target_id: 'inner_realm', type: ConnectionType.TRANSCENDS, strength: 0.9 }
    ],
    children_ids: ['consciousness', 'open_individualism', 'empty_individualism', 'closed_individualism'],
    parent_id: 'what_you_are',
    is_expanded: false,
    position: { x: 600, y: 50 }
  },

  // THE THREE MAIN INTERFACES
  {
    id: 'mind',
    label: 'Mind',
    description: 'The Mind is the UI - (User Interface) we have, that we see the world through. Meaning how one sets that mind will determines ones reality. Thats why mindset is key as with it one can set the mind to anything it wants. The mind is also used to interact with our bodies which we use to interact with the external world as the body is part of the external world.',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'i', type: ConnectionType.ENABLES, strength: 0.9 },
      { target_id: 'brain', type: ConnectionType.CHANNELS, strength: 0.9 },
      { target_id: 'thoughts', type: ConnectionType.EXPRESSES, strength: 0.8 },
      { target_id: 'inner_realm', type: ConnectionType.TRANSCENDS, strength: 0.7 }
    ],
    children_ids: ['thoughts', 'feelings', 'manifestation', 'perception_of_life', 'brain'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 300, y: 400 }
  },

  {
    id: 'body',
    label: 'Body',
    description: 'What the Body is, is a rare configuration of composite particles known as atoms that form what we call the Body. This configuration of atoms makes us unique and known as a Human. The body is part of the external world and our interface with it.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'physical',
    importance: 0.9,
    connections: [
      { target_id: 'i', type: ConnectionType.GROUNDS, strength: 0.9 },
      { target_id: 'external_world', type: ConnectionType.CORRELATES_WITH, strength: 0.8 },
      { target_id: 'brain', type: ConnectionType.CONTAINS, strength: 0.9 },
      { target_id: 'matter', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: ['organ_systems', 'senses', 'nervous_system', 'muscular_system', 'skeletal_system'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 900, y: 400 }
  },

  {
    id: 'external_world',
    label: 'External World',
    description: 'Everything outside of you - all matter scaling down to elementary particles. The environment you interact with through your body.',
    scale: Scale.COSMIC_SCALE,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'i', type: ConnectionType.INFLUENCES, strength: 0.8 },
      { target_id: 'body', type: ConnectionType.ENCOMPASSES, strength: 0.8 },
      { target_id: 'observable_universe', type: ConnectionType.CONTAINS, strength: 0.9 },
      { target_id: 'matter', type: ConnectionType.EMERGES_FROM, strength: 0.9 }
    ],
    children_ids: ['observable_universe', 'people', 'environment', 'technology', 'spacetime'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 600, y: 700 }
  },

  // INNER REALM - 5D Non-linear Space
  {
    id: 'inner_realm',
    label: 'Inner Realm',
    description: 'The non-linear 5-dimensional space that can be accessed once the Mind is controlled. Connection to spirit and higher consciousness.',
    scale: Scale.UNIVERSAL_CONSCIOUSNESS,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'soul_psyche_consciousness', type: ConnectionType.RESONATES_WITH, strength: 0.9 },
      { target_id: 'mind', type: ConnectionType.CONSTRAINS, strength: 0.8 }
    ],
    children_ids: ['spirit', 'non_linear', 'five_dimensions'],
    parent_id: 'what_you_are',
    is_expanded: false,
    position: { x: 900, y: 200 }
  },

  // PHILOSOPHICAL PERSPECTIVES
  {
    id: 'present',
    label: 'Being in the Present',
    description: 'Being in the present means one is always focused on the now of where you are and when you are. Meaning consciously ones awareness is fully into the senses so that one can always analyze and react to whatever happens. A perfect example is in sports, where being in the present is the most beneficial thing - Basketball.',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'athletes_mentality', type: ConnectionType.ENABLES, strength: 0.9 },
      { target_id: 'memory', type: ConnectionType.TRANSCENDS, strength: 0.7 }
    ],
    children_ids: ['now', 'memory', 'imagination', 'past', 'future'],
    is_expanded: false,
    position: { x: 200, y: 200 }
  },

  {
    id: 'athletes_mentality',
    label: 'Athletes Mentality',
    description: 'Always in the present. Having all these injuries never stopped me from playing sports, I always continued and never gave up - where the athletes mentally came from. Through sports, learned mind-body control, pain suppression, and energy manipulation.',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.85,
    connections: [
      { target_id: 'i', type: ConnectionType.EXPRESSES, strength: 0.8 },
      { target_id: 'present', type: ConnectionType.CONSTRAINS, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.HARMONIZES_WITH, strength: 0.8 }
    ],
    children_ids: ['body_conditioning', 'pain_control', 'energy_manipulation'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 200, y: 400 }
  },

  {
    id: 'philosophers_mind',
    label: 'Philosophers Mind',
    description: 'Question Everything - The mindset of inquiry and deep understanding of reality',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.7,
    connections: [
      { target_id: 'i', type: ConnectionType.INFLUENCES, strength: 0.7 },
      { target_id: 'mind', type: ConnectionType.AMPLIFIES, strength: 0.8 }
    ],
    children_ids: ['question_everything'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 400, y: 200 }
  },

  {
    id: 'who_i_am',
    label: 'Who I am',
    description: 'By doing all of this and having all these experiences I became my own psychologist, I became my own doctor, I became my own healer, I became my own observer, I became my own Shamen, I became my own Guru, and in a way, I became my own God.',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'i', type: ConnectionType.EXPRESSES, strength: 1.0 },
      { target_id: 'mind', type: ConnectionType.TRANSCENDS, strength: 0.9 }
    ],
    children_ids: ['self_mastery', 'pure_consciousness_perception'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 800, y: 200 }
  },

  // BRAIN - The CPU
  {
    id: 'brain',
    label: 'Brain',
    description: 'The Brain is the CPU - (Central Processing Unit) we have that runs our bodies. Once you know how the use your Mind (UI - User Interface), one can then use this to control the body.',
    scale: Scale.NEURAL_ACTIVITY,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'mind', type: ConnectionType.CHANNELS, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: ['nervous_system'],
    parent_id: 'mind',
    is_expanded: false,
    position: { x: 400, y: 500 }
  },

  // THOUGHTS AND MENTAL PROCESSES
  {
    id: 'thoughts',
    label: 'Thoughts',
    description: 'Thoughts are the language of the Mind - how consciousness processes and manifests information',
    scale: Scale.INDIVIDUAL_AWARENESS,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'mind', type: ConnectionType.EMERGES_FROM, strength: 0.8 },
      { target_id: 'manifestation', type: ConnectionType.ENABLES, strength: 0.7 }
    ],
    children_ids: ['manifestation'],
    parent_id: 'mind',
    is_expanded: false,
    position: { x: 200, y: 500 }
  },

  // BODY SYSTEMS AND SENSES
  {
    id: 'senses',
    label: 'Senses',
    description: 'Vision, Hear, Smell, Touch, Balance, Pain, Body awareness - how the body perceives reality',
    scale: Scale.NEURAL_ACTIVITY,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'body', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'present', type: ConnectionType.GROUNDS, strength: 0.8 }
    ],
    children_ids: ['vision', 'hearing', 'smell', 'touch', 'balance', 'pain', 'body_awareness'],
    parent_id: 'body',
    is_expanded: false,
    position: { x: 1000, y: 500 }
  },

  {
    id: 'nervous_system',
    label: 'Nervous System',
    description: 'The bodys control system including the brain and all neural pathways',
    scale: Scale.NEURAL_ACTIVITY,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'brain', type: ConnectionType.ENCOMPASSES, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'body',
    is_expanded: false,
    position: { x: 500, y: 600 }
  },

  // COSMIC SCALE HIERARCHY  
  {
    id: 'observable_universe',
    label: 'Observable Universe',
    description: 'The largest scale of physical reality we can observe and measure',
    scale: Scale.COSMIC_SCALE,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'external_world', type: ConnectionType.ENCOMPASSES, strength: 0.9 }
    ],
    children_ids: ['universe', 'laniakea_supercluster'],
    parent_id: 'external_world',
    is_expanded: false,
    position: { x: 600, y: 900 }
  },

  {
    id: 'universe',
    label: 'Universe',
    description: 'The totality of space, time, matter and energy - everything that exists',
    scale: Scale.COSMIC_SCALE,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'observable_universe', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['beginning_of_time', 'laniakea_supercluster'],
    parent_id: 'observable_universe',
    is_expanded: false,
    position: { x: 600, y: 1100 }
  },

  // SPACETIME AND DIMENSIONS
  {
    id: 'spacetime',
    label: 'Spacetime',
    description: 'Matter in Space creates Time as time is just the movement of matter in space. The 4-dimensional fabric of reality.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'external_world', type: ConnectionType.GROUNDS, strength: 0.9 }
    ],
    children_ids: ['space', 'time', 'four_dimensions'],
    parent_id: 'external_world',
    is_expanded: false,
    position: { x: 400, y: 800 }
  },

  {
    id: 'four_dimensions',
    label: '4-Dimensions',
    description: 'The standard spacetime dimensions we experience linearly - height, length, width, and time',
    scale: Scale.PHYSICAL_REALITY,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'spacetime', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['height', 'length', 'width', 'time'],
    parent_id: 'spacetime',
    is_expanded: false,
    position: { x: 400, y: 950 }
  },

  // MATTER AND PARTICLES
  {
    id: 'matter',
    label: 'Matter',
    description: 'All physical substance in the universe, composed of atoms and elementary particles. Everything physical is matter.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'body', type: ConnectionType.ENABLES, strength: 0.8 },
      { target_id: 'external_world', type: ConnectionType.EMERGES_FROM, strength: 0.9 }
    ],
    children_ids: ['composite_particles', 'elementary_particles', 'atoms'],
    parent_id: 'external_world',
    is_expanded: false,
    position: { x: 800, y: 700 }
  },

  {
    id: 'elementary_particles',
    label: 'Elementary Particles',
    description: 'The fundamental building blocks of all matter - quarks, leptons, and bosons',
    scale: Scale.QUANTUM_SCALE,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'matter', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: ['bosons', 'fermions'],
    parent_id: 'matter',
    is_expanded: false,
    position: { x: 1000, y: 800 }
  }
]

export function createNodeMap(nodes: KnowledgeNode[]): Map<string, KnowledgeNode> {
  const nodeMap = new Map<string, KnowledgeNode>()
  nodes.forEach(node => {
    nodeMap.set(node.id, node)
  })
  return nodeMap
}

// Additional utility functions for the knowledge map
export function findNodeById(nodes: KnowledgeNode[], id: string): KnowledgeNode | undefined {
  return nodes.find(node => node.id === id)
}

export function getChildNodes(nodes: KnowledgeNode[], parentId: string): KnowledgeNode[] {
  return nodes.filter(node => node.parent_id === parentId)
}

export function expandNode(nodeMap: Map<string, KnowledgeNode>, nodeId: string): void {
  const node = nodeMap.get(nodeId)
  if (node) {
    node.is_expanded = !node.is_expanded
  }
}
