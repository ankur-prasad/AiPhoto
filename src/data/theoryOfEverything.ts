// Theory of Everything - Multi-Scale Reality Map
// Based on your mind maps + Gateway Process insights

import { SimulationNodeDatum } from 'd3';

export interface ToENode extends SimulationNodeDatum {
  id: string;
  label: string;
  description?: string;
  scale: 'quantum' | 'atomic' | 'molecular' | 'cellular' | 'biological' | 'consciousness' | 'cosmic';
  layer: number; // 1-7 for different reality layers
  position: { x: number; y: number; z?: number };
  connections: ToEConnection[];
  wikidataId?: string;
  gatewayProcessConcept?: boolean;
  personalInsight?: string; // Your unique insights from the mind map
  emergentFrom?: string[]; // What simpler concepts this emerges from
  gives_rise_to?: string[]; // What more complex concepts this enables
}

export interface ToEConnection {
  target_id: string;
  type: 'emergence' | 'composition' | 'consciousness_bridge' | 'scale_transition' | 'temporal' | 'gateway_process';
  strength: number;
  description?: string;
}

// Layer 1: Quantum/Physical Foundation
export const quantumNodes: ToENode[] = [
  {
    id: 'quarks_up',
    label: 'Up Quark',
    scale: 'quantum',
    layer: 1,
    position: { x: -200, y: 100 },
    connections: [
      { target_id: 'protons', type: 'composition', strength: 1.0 }
    ],
    wikidataId: 'Q2977',
    gives_rise_to: ['protons', 'matter']
  },
  {
    id: 'quarks_down',
    label: 'Down Quark',
    scale: 'quantum',
    layer: 1,
    position: { x: -180, y: 120 },
    connections: [
      { target_id: 'protons', type: 'composition', strength: 1.0 },
      { target_id: 'neutrons', type: 'composition', strength: 1.0 }
    ],
    wikidataId: 'Q2978'
  },
  {
    id: 'consciousness_gateway',
    label: 'Gateway Process - Consciousness Bridge',
    scale: 'consciousness',
    layer: 4,
    position: { x: 0, y: 0 },
    connections: [
      { target_id: 'present_moment', type: 'consciousness_bridge', strength: 1.0 },
      { target_id: 'non_linear_time', type: 'gateway_process', strength: 0.9 }
    ],
    gatewayProcessConcept: true,
    personalInsight: 'Your insight about controlling mind-body connection aligns with Gateway Process techniques'
  }
];

// Layer 2: Atomic Structure
export const atomicNodes: ToENode[] = [
  {
    id: 'atoms',
    label: 'Atoms',
    scale: 'atomic',
    layer: 2,
    position: { x: 0, y: 200 },
    connections: [
      { target_id: 'molecules', type: 'emergence', strength: 1.0 }
    ],
    emergentFrom: ['quarks_up', 'quarks_down', 'electrons'],
    gives_rise_to: ['molecules', 'matter_states']
  }
];

// Layer 3: Consciousness & Reality Interface
export const consciousnessNodes: ToENode[] = [
  {
    id: 'present_moment',
    label: 'Present Moment (NOW)',
    description: 'Being in the present means one is always focused on the now of where you are and when you are...',
    scale: 'consciousness',
    layer: 4,
    position: { x: 100, y: -100 },
    connections: [
      { target_id: 'memory', type: 'temporal', strength: 0.8 },
      { target_id: 'imagination', type: 'temporal', strength: 0.8 },
      { target_id: 'open_individualism', type: 'consciousness_bridge', strength: 0.9 }
    ],
    personalInsight: 'Your sports mentality insight - always being present for peak performance',
    gatewayProcessConcept: true
  },
  {
    id: 'open_individualism',
    label: 'Open Individualism - You are everyone',
    description: 'Can view the past, present, and future simultaneously',
    scale: 'consciousness',
    layer: 5,
    position: { x: 200, y: -200 },
    connections: [
      { target_id: 'non_linear_time', type: 'consciousness_bridge', strength: 1.0 }
    ],
    personalInsight: 'Your realization about consciousness transcending individual boundaries'
  }
];

// Cosmic Scale Nodes
export const cosmicNodes: ToENode[] = [
  {
    id: 'observable_universe',
    label: 'Observable Universe',
    scale: 'cosmic',
    layer: 7,
    position: { x: 0, y: -500 },
    connections: [
      { target_id: 'consciousness', type: 'scale_transition', strength: 0.7 }
    ],
    emergentFrom: ['matter', 'energy', 'spacetime'],
    wikidataId: 'Q1929187'
  }
];

export interface ToELayer {
  name: string;
  color: string;
  description: string;
}

export interface ToELayers {
  [key: number]: ToELayer;
}

// Complete Theory of Everything dataset
export const theoryOfEverythingData = {
  nodes: [
    ...quantumNodes,
    ...atomicNodes,
    ...consciousnessNodes,
    ...cosmicNodes
  ],
  layers: {
    1: { name: 'Quantum Foundation', color: '#ff0080', description: 'Elementary particles and forces' },
    2: { name: 'Atomic Structure', color: '#ff4000', description: 'Atoms and basic matter' },
    3: { name: 'Molecular Biology', color: '#ff8000', description: 'DNA, proteins, cellular machinery' },
    4: { name: 'Consciousness Interface', color: '#ffff00', description: 'Mind-body connection, awareness' },
    5: { name: 'Reality Perception', color: '#80ff00', description: 'Time, space, individualism theories' },
    6: { name: 'Metaphysical Realm', color: '#00ff80', description: 'Soul, spirit, afterlife concepts' },
    7: { name: 'Cosmic Structure', color: '#0080ff', description: 'Universe, spacetime, ultimate reality' }
  } as ToELayers,
  gatewayProcessInsights: {
    description: 'Based on CIA Gateway Process research and your personal insights',
    techniques: ['Present moment awareness', 'Mind-body control', 'Non-linear time perception', 'Consciousness bridging']
  }
};
