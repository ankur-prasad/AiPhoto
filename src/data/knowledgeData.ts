import { KnowledgeNode, Scale, ConnectionType } from './knowledgeTypes'

// Your Complete Mind Map Ontology - Starting from "I" as the central node
// All consciousness concepts are mapped to physical scales for simplicity
export const ENHANCED_INITIAL_NODES: KnowledgeNode[] = [
  // CENTRAL IDENTITY NODE - The Starting Point "I"
  {
    id: 'i',
    label: 'I',
    description: 'Who and When you are - The central consciousness experiencing everything through the body in spacetime',
    scale: Scale.PHYSICAL_REALITY,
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
    scale: Scale.PHYSICAL_REALITY,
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
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 1.0,
    connections: [
      { target_id: 'what_you_are', type: ConnectionType.GROUNDS, strength: 1.0 },
      { target_id: 'consciousness', type: ConnectionType.UNIFIES, strength: 1.0 },
      { target_id: 'inner_realm', type: ConnectionType.TRANSCENDS, strength: 0.9 }
    ],
    children_ids: ['consciousness'],
    parent_id: 'what_you_are',
    is_expanded: false,
    position: { x: 600, y: 50 }
  },

  // THE THREE MAIN INTERFACES
  {
    id: 'mind',
    label: 'Mind',
    description: 'The Mind is the UI - (User Interface) we have, that we see the world through. Meaning how one sets that mind will determines ones reality. Thats why mindset is key as with it one can set the mind to anything it wants. The mind is also used to interact with our bodies which we use to interact with the external world as the body is part of the external world.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'i', type: ConnectionType.ENABLES, strength: 0.9 },
      { target_id: 'brain', type: ConnectionType.CHANNELS, strength: 0.9 },
      { target_id: 'thoughts', type: ConnectionType.EXPRESSES, strength: 0.8 },
      { target_id: 'inner_realm', type: ConnectionType.TRANSCENDS, strength: 0.7 }
    ],
    children_ids: ['thoughts', 'brain'],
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
    children_ids: ['senses', 'nervous_system', 'brain'],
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
    children_ids: ['observable_universe', 'spacetime', 'matter'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 600, y: 700 }
  },

  // YOUR SPECIFIC INSIGHTS AND EXPERIENCES
  {
    id: 'athletes_mentality',
    label: 'Athletes Mentality',
    description: 'Always in the present. Having all these injuries never stopped me from playing sports, I always continued and never gave up - where the athletes mentally came from. I learned body conditioning where I learned to increase my blood flow in my body. This is just one way of body energy manipulation.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.85,
    connections: [
      { target_id: 'i', type: ConnectionType.EXPRESSES, strength: 0.8 },
      { target_id: 'present', type: ConnectionType.CONSTRAINS, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.HARMONIZES_WITH, strength: 0.8 },
      { target_id: 'pain_control', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: ['pain_control', 'energy_manipulation', 'mind_body_separation'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 200, y: 400 }
  },

  {
    id: 'philosophers_mind',
    label: 'Philosophers Mind',
    description: 'Question Everything - The mindset of inquiry and deep understanding of reality',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.7,
    connections: [
      { target_id: 'i', type: ConnectionType.INFLUENCES, strength: 0.7 },
      { target_id: 'mind', type: ConnectionType.AMPLIFIES, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 400, y: 200 }
  },

  {
    id: 'who_i_am',
    label: 'Who I am',
    description: 'By doing all of this and having all these experiences I became my own psychologist, I became my own doctor, I became my own healer, I became my own observer, I became my own Shamen, I became my own Guru, and in a way, I became my own God. All by just by figuring out how my mind works and getting it under control which allows you to get control of everything.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'i', type: ConnectionType.EXPRESSES, strength: 1.0 },
      { target_id: 'mind', type: ConnectionType.TRANSCENDS, strength: 0.9 },
      { target_id: 'complete_control', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: ['complete_control', 'pure_consciousness_perception'],
    parent_id: 'i',
    is_expanded: false,
    position: { x: 800, y: 200 }
  },

  // PAIN CONTROL AND MASTERY
  {
    id: 'pain_control',
    label: 'Pain Control',
    description: 'Through learning how to separate Mind and Body I learned to never show pain or let it affect me that much. Pain blocks the energy in the body, but once controlled, energy can flow freely.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'athletes_mentality', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'mind_body_separation', type: ConnectionType.ENABLES, strength: 0.8 },
      { target_id: 'energy_manipulation', type: ConnectionType.ENABLES, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'athletes_mentality',
    is_expanded: false,
    position: { x: 100, y: 500 }
  },

  {
    id: 'energy_manipulation',
    label: 'Energy Manipulation', 
    description: 'Your whole body runs on energy, one being electrical which is the senses and motor skills. Through a combination of them, one can control their body however one wants as they are all connected.',
    scale: Scale.MOLECULAR,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'athletes_mentality', type: ConnectionType.EMERGES_FROM, strength: 0.8 },
      { target_id: 'pain_control', type: ConnectionType.ENABLES, strength: 0.8 },
      { target_id: 'nervous_system', type: ConnectionType.CHANNELS, strength: 0.7 }
    ],
    children_ids: [],
    parent_id: 'athletes_mentality',
    is_expanded: false,
    position: { x: 300, y: 500 }
  },

  {
    id: 'mind_body_separation',
    label: 'Mind-Body Separation',
    description: 'Learning to separate mind and body, as the body is something one just experiences through the mind. This allows complete control over both simultaneously.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'athletes_mentality', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'pain_control', type: ConnectionType.ENABLES, strength: 0.8 },
      { target_id: 'complete_control', type: ConnectionType.ENABLES, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'athletes_mentality',
    is_expanded: false,
    position: { x: 200, y: 300 }
  },

  {
    id: 'complete_control',
    label: 'Complete Control',
    description: 'I got complete control over my self-being. Experiencing life now as pure consciousness one can feel everything that happens with the body. Also able to predict and foresee things before they happen.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.85,
    connections: [
      { target_id: 'who_i_am', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'mind_body_separation', type: ConnectionType.EMERGES_FROM, strength: 0.8 },
      { target_id: 'pure_consciousness_perception', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: [],
    parent_id: 'who_i_am',
    is_expanded: false,
    position: { x: 900, y: 300 }
  },

  {
    id: 'pure_consciousness_perception',
    label: 'Pure Consciousness Perception',
    description: 'I see the world in a form of pure consciousness meaning I have found what I am, allowing me to choose what I get impacted by and therefore always being in the present.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'who_i_am', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'complete_control', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'present', type: ConnectionType.ENABLES, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'who_i_am',
    is_expanded: false,
    position: { x: 1000, y: 300 }
  },

  // BEING IN THE PRESENT
  {
    id: 'present',
    label: 'Being in the Present',
    description: 'Being in the present means one is always focused on the now of where you are and when you are. Meaning consciously ones awareness is fully into the senses so that one can always analyze and react to whatever happens.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'athletes_mentality', type: ConnectionType.ENABLES, strength: 0.9 },
      { target_id: 'senses', type: ConnectionType.CHANNELS, strength: 0.8 },
      { target_id: 'pure_consciousness_perception', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: [],
    is_expanded: false,
    position: { x: 200, y: 200 }
  },

  // INNER REALM - 5D Non-linear Space
  {
    id: 'inner_realm',
    label: 'Inner Realm',
    description: 'The non-linear 5-dimensional space that can be accessed once the Mind is controlled. Connection to spirit and higher consciousness.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'soul_psyche_consciousness', type: ConnectionType.RESONATES_WITH, strength: 0.9 },
      { target_id: 'mind', type: ConnectionType.CONSTRAINS, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'what_you_are',
    is_expanded: false,
    position: { x: 900, y: 200 }
  },

  // CONSCIOUSNESS
  {
    id: 'consciousness',
    label: 'Consciousness',
    description: 'Pure awareness and the fundamental nature of subjective experience',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.9,
    connections: [
      { target_id: 'soul_psyche_consciousness', type: ConnectionType.EMERGES_FROM, strength: 1.0 }
    ],
    children_ids: [],
    parent_id: 'soul_psyche_consciousness',
    is_expanded: false,
    position: { x: 500, y: 50 }
  },

  // BRAIN AND MIND SYSTEMS
  {
    id: 'brain',
    label: 'Brain',
    description: 'The Brain is the CPU - (Central Processing Unit) we have that runs our bodies. Once you know how the use your Mind (UI - User Interface), one can then use this to control the body as the brain runs the body including its functions therefore the mind can be used by us to interact with our bodies and control it using our brain.',
    scale: Scale.MOLECULAR,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'mind', type: ConnectionType.CHANNELS, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.ENABLES, strength: 0.9 },
      { target_id: 'nervous_system', type: ConnectionType.ENCOMPASSES, strength: 0.9 }
    ],
    children_ids: ['nervous_system', 'neurons'],
    parent_id: 'body',
    is_expanded: false,
    position: { x: 400, y: 500 }
  },

  {
    id: 'thoughts',
    label: 'Thoughts',
    description: 'Thoughts are the language of the Mind - how consciousness processes and manifests information',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.8,
    connections: [
      { target_id: 'mind', type: ConnectionType.EMERGES_FROM, strength: 0.8 },
      { target_id: 'manifestation', type: ConnectionType.ENABLES, strength: 0.7 },
      { target_id: 'brain', type: ConnectionType.CORRELATES_WITH, strength: 0.8 }
    ],
    children_ids: ['manifestation'],
    parent_id: 'mind',
    is_expanded: false,
    position: { x: 200, y: 500 }
  },

  {
    id: 'manifestation',
    label: 'Manifestation',
    description: 'How thoughts and consciousness create reality through focused intention',
    scale: Scale.PHYSICAL_REALITY,
    category: 'consciousness',
    importance: 0.7,
    connections: [
      { target_id: 'thoughts', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'thoughts',
    is_expanded: false,
    position: { x: 100, y: 600 }
  },

  // BODY SYSTEMS
  {
    id: 'senses',
    label: 'Senses',
    description: 'Vision, Hear, Smell, Touch, Balance, Pain, Body awareness - how the body perceives reality. Feeling is the language of the body.',
    scale: Scale.MOLECULAR,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'body', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'present', type: ConnectionType.GROUNDS, strength: 0.8 },
      { target_id: 'nervous_system', type: ConnectionType.CHANNELS, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'body',
    is_expanded: false,
    position: { x: 1000, y: 500 }
  },

  {
    id: 'nervous_system',
    label: 'Nervous System',
    description: 'The bodys control system including the brain and all neural pathways. Pain travels through these pathways to the brain, allowing complete body awareness.',
    scale: Scale.MOLECULAR,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'brain', type: ConnectionType.ENCOMPASSES, strength: 0.9 },
      { target_id: 'body', type: ConnectionType.EMERGES_FROM, strength: 0.8 },
      { target_id: 'senses', type: ConnectionType.ENABLES, strength: 0.8 }
    ],
    children_ids: ['neurons'],
    parent_id: 'body',
    is_expanded: false,
    position: { x: 500, y: 600 }
  },

  {
    id: 'neurons',
    label: 'Neurons',
    description: 'Brain cells that process electrical signals - the building blocks of consciousness at the physical level',
    scale: Scale.MOLECULAR,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'nervous_system', type: ConnectionType.ENABLES, strength: 0.9 }
    ],
    children_ids: [],
    parent_id: 'nervous_system',
    is_expanded: false,
    position: { x: 600, y: 700 }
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
      { target_id: 'external_world', type: ConnectionType.ENCOMPASSES, strength: 0.9 },
      { target_id: 'universe', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['universe'],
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
    children_ids: [],
    parent_id: 'observable_universe',
    is_expanded: false,
    position: { x: 600, y: 1100 }
  },

  // SPACETIME
  {
    id: 'spacetime',
    label: 'Spacetime',
    description: 'Matter in Space creates Time as time is just the movement of matter in space. The 4-dimensional fabric of reality.',
    scale: Scale.COSMIC_SCALE,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'external_world', type: ConnectionType.GROUNDS, strength: 0.9 }
    ],
    children_ids: [],
    parent_id: 'external_world',
    is_expanded: false,
    position: { x: 400, y: 800 }
  },

  // MATTER HIERARCHY
  {
    id: 'matter',
    label: 'Matter',
    description: 'All physical substance in the universe, composed of atoms and elementary particles. Everything physical is matter.',
    scale: Scale.PHYSICAL_REALITY,
    category: 'physical',
    importance: 0.85,
    connections: [
      { target_id: 'body', type: ConnectionType.ENABLES, strength: 0.8 },
      { target_id: 'external_world', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'atoms', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['atoms'],
    parent_id: 'external_world',
    is_expanded: false,
    position: { x: 800, y: 700 }
  },

  {
    id: 'atoms',
    label: 'Atoms',
    description: 'The basic units of matter - what the body and all physical things are made of',
    scale: Scale.ATOMIC,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'matter', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'nucleus', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['nucleus', 'electrons'],
    parent_id: 'matter',
    is_expanded: false,
    position: { x: 900, y: 800 }
  },

  {
    id: 'electrons',
    label: 'Electrons',
    description: 'Negatively charged particles orbiting atomic nuclei',
    scale: Scale.ATOMIC,
    category: 'physical',
    importance: 0.7,
    connections: [
      { target_id: 'atoms', type: ConnectionType.ENCOMPASSES, strength: 0.9 }
    ],
    children_ids: [],
    parent_id: 'atoms',
    is_expanded: false,
    position: { x: 800, y: 900 }
  },

  {
    id: 'nucleus',
    label: 'Nucleus',
    description: 'The core of atoms containing protons and neutrons',
    scale: Scale.SUBATOMIC,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'atoms', type: ConnectionType.GROUNDS, strength: 0.9 },
      { target_id: 'protons', type: ConnectionType.CONTAINS, strength: 0.9 },
      { target_id: 'neutrons', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['protons', 'neutrons'],
    parent_id: 'atoms',
    is_expanded: false,
    position: { x: 1000, y: 900 }
  },

  {
    id: 'protons',
    label: 'Protons',
    description: 'Positively charged particles in atomic nuclei',
    scale: Scale.SUBATOMIC,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'nucleus', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'elementary_particles', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'nucleus',
    is_expanded: false,
    position: { x: 1100, y: 1000 }
  },

  {
    id: 'neutrons',
    label: 'Neutrons',
    description: 'Neutral particles in atomic nuclei',
    scale: Scale.SUBATOMIC,
    category: 'physical',
    importance: 0.75,
    connections: [
      { target_id: 'nucleus', type: ConnectionType.EMERGES_FROM, strength: 0.9 },
      { target_id: 'elementary_particles', type: ConnectionType.EMERGES_FROM, strength: 0.8 }
    ],
    children_ids: [],
    parent_id: 'nucleus',
    is_expanded: false,
    position: { x: 1000, y: 1100 }
  },

  // QUANTUM SCALE
  {
    id: 'elementary_particles',
    label: 'Elementary Particles',
    description: 'The fundamental building blocks of all matter - quarks, leptons, and bosons',
    scale: Scale.QUANTUM_SCALE,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'protons', type: ConnectionType.CONTAINS, strength: 0.9 },
      { target_id: 'neutrons', type: ConnectionType.CONTAINS, strength: 0.9 }
    ],
    children_ids: ['quarks'],
    is_expanded: false,
    position: { x: 1200, y: 1000 }
  },

  {
    id: 'quarks',
    label: 'Quarks',
    description: 'Fundamental particles that compose protons and neutrons',
    scale: Scale.QUANTUM_SCALE,
    category: 'physical',
    importance: 0.8,
    connections: [
      { target_id: 'elementary_particles', type: ConnectionType.EMERGES_FROM, strength: 0.9 }
    ],
    children_ids: [],
    parent_id: 'elementary_particles',
    is_expanded: false,
    position: { x: 1300, y: 1000 }
  }
]

export function createNodeMap(nodes: KnowledgeNode[]): Map<string, KnowledgeNode> {
  const nodeMap = new Map<string, KnowledgeNode>()
  nodes.forEach(node => {
    nodeMap.set(node.id, node)
  })
  return nodeMap
}
