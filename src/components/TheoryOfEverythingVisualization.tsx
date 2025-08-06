'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as d3 from 'd3';
import { theoryOfEverythingData, ToENode, ToEConnection } from '../data/theoryOfEverything';
import { ScaleNavigator } from './ScaleNavigator';

interface TheoryOfEverythingVisualizationProps {
  width?: number;
  height?: number;
  initialScale?: number;
}

export const TheoryOfEverythingVisualization: React.FC<TheoryOfEverythingVisualizationProps> = ({
  width = 1200,
  height = 800,
  initialScale = 4 // Start with consciousness layer
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [currentScale, setCurrentScale] = useState(initialScale);
  const [selectedNode, setSelectedNode] = useState<ToENode | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [simulation, setSimulation] = useState<d3.Simulation<ToENode, undefined> | null>(null);

  // Filter nodes and connections for current scale
  const currentNodes = theoryOfEverythingData.nodes.filter(node => 
    node.layer === currentScale || 
    (currentScale <= 4 && node.layer <= currentScale + 1) || // Show adjacent layers for context
    (currentScale > 4 && node.layer >= currentScale - 1)
  );

  const currentConnections = currentNodes.flatMap(node =>
    node.connections
      .filter(conn => currentNodes.some(n => n.id === conn.target_id))
      .map(conn => ({
        source: node.id,
        target: conn.target_id,
        type: conn.type,
        strength: conn.strength,
        description: conn.description
      }))
  );

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Create force simulation
    const newSimulation = d3.forceSimulation(currentNodes)
      .force("link", d3.forceLink(currentConnections)
        .id((d: any) => d.id)
        .distance(100)
        .strength(0.5)
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(30));

    setSimulation(newSimulation);

    // Create links
    const links = svg.append("g")
      .selectAll("line")
      .data(currentConnections)
      .enter().append("line")
      .attr("stroke", (d: any) => {
        switch (d.type) {
          case 'emergence': return '#00ff80';
          case 'composition': return '#ff4000';
          case 'consciousness_bridge': return '#ffff00';
          case 'scale_transition': return '#0080ff';
          case 'gateway_process': return '#ff0080';
          default: return '#ffffff40';
        }
      })
      .attr("stroke-width", (d: any) => d.strength * 3)
      .attr("stroke-opacity", 0.6);

    // Create nodes
    const nodes = svg.append("g")
      .selectAll("g")
      .data(currentNodes)
      .enter().append("g")
      .call(d3.drag<SVGGElement, ToENode>()
        .on("start", (event, d) => {
          if (!event.active) newSimulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) newSimulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
      );

    // Node circles
    nodes.append("circle")
      .attr("r", (d: ToENode) => {
        if (d.gatewayProcessConcept) return 25;
        if (d.personalInsight) return 20;
        return 15;
      })
      .attr("fill", (d: ToENode) => {
        const layer = theoryOfEverythingData.layers[d.layer];
        return layer ? layer.color : '#ffffff';
      })
      .attr("stroke", (d: ToENode) => 
        d.gatewayProcessConcept ? '#ff0080' : '#ffffff40'
      )
      .attr("stroke-width", (d: ToENode) => 
        d.gatewayProcessConcept ? 3 : 1
      )
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        setSelectedNode(selectedNode?.id === d.id ? null : d);
      })
      .on("mouseover", function(event, d) {
        d3.select(this).transition().duration(200).attr("r", (d: any) => {
          if (d.gatewayProcessConcept) return 30;
          if (d.personalInsight) return 25;
          return 20;
        });
      })
      .on("mouseout", function(event, d) {
        d3.select(this).transition().duration(200).attr("r", (d: any) => {
          if (d.gatewayProcessConcept) return 25;
          if (d.personalInsight) return 20;
          return 15;
        });
      });

    // Node labels
    nodes.append("text")
      .text((d: ToENode) => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("font-size", "10px")
      .attr("fill", "#ffffff")
      .attr("font-weight", (d: ToENode) => 
        d.gatewayProcessConcept ? "bold" : "normal"
      )
      .style("pointer-events", "none");

    // Gateway Process indicators
    nodes.filter((d: ToENode) => !!d.gatewayProcessConcept)
      .append("text")
      .text("🌌")
      .attr("text-anchor", "middle")
      .attr("dy", "-30px")
      .attr("font-size", "16px")
      .style("pointer-events", "none");

    // Update positions on simulation tick
    newSimulation.on("tick", () => {
      links
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      nodes
        .attr("transform", (d: ToENode) => `translate(${d.x},${d.y})`);
    });

    return () => {
      newSimulation.stop();
    };
  }, [currentNodes, currentConnections, width, height]);

  const handleScaleChange = async (newScale: number) => {
    setIsTransitioning(true);
    setSelectedNode(null);
    
    await new Promise(resolve => setTimeout(resolve, 300));
    setCurrentScale(newScale);
    setIsTransitioning(false);
  };

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      {/* Scale Navigator */}
      <ScaleNavigator
        currentScale={currentScale}
        onScaleChange={handleScaleChange}
        selectedNode={selectedNode}
      />

      {/* Main Visualization */}
      <motion.svg
        ref={svgRef}
        width={width}
        height={height}
        className="w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: isTransitioning ? 0.3 : 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Node Details Panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed right-4 top-4 w-80 bg-black/90 backdrop-blur-md rounded-lg p-6 border border-white/20 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-white font-bold text-lg">{selectedNode.label}</h3>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-white/60 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            {selectedNode.gatewayProcessConcept && (
              <div className="mb-4 p-3 bg-purple-900/30 rounded border border-purple-500/30">
                <div className="text-purple-300 text-sm font-medium mb-1">
                  🌌 Gateway Process Concept
                </div>
                <div className="text-purple-200 text-xs">
                  Based on CIA Gateway Process research into consciousness
                </div>
              </div>
            )}

            {selectedNode.description && (
              <div className="mb-4">
                <h4 className="text-white/80 text-sm font-medium mb-2">Description</h4>
                <p className="text-white/60 text-sm">{selectedNode.description}</p>
              </div>
            )}

            {selectedNode.personalInsight && (
              <div className="mb-4">
                <h4 className="text-white/80 text-sm font-medium mb-2">Personal Insight</h4>
                <p className="text-white/60 text-sm italic">{selectedNode.personalInsight}</p>
              </div>
            )}

            <div className="mb-4">
              <h4 className="text-white/80 text-sm font-medium mb-2">Scale & Layer</h4>
              <div className="text-white/60 text-sm">
                Layer {selectedNode.layer}: {selectedNode.scale}
              </div>
              <div 
                className="w-full h-2 rounded mt-2"
                style={{ backgroundColor: theoryOfEverythingData.layers[selectedNode.layer]?.color }}
              />
            </div>

            {selectedNode.emergentFrom && selectedNode.emergentFrom.length > 0 && (
              <div className="mb-4">
                <h4 className="text-white/80 text-sm font-medium mb-2">Emerges From</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedNode.emergentFrom.map((concept, index) => (
                    <span key={index} className="text-xs bg-blue-900/30 text-blue-300 px-2 py-1 rounded">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedNode.gives_rise_to && selectedNode.gives_rise_to.length > 0 && (
              <div className="mb-4">
                <h4 className="text-white/80 text-sm font-medium mb-2">Gives Rise To</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedNode.gives_rise_to.map((concept, index) => (
                    <span key={index} className="text-xs bg-green-900/30 text-green-300 px-2 py-1 rounded">
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedNode.wikidataId && (
              <div className="text-xs text-white/40">
                Wikidata: {selectedNode.wikidataId}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scale Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center"
          >
            <div className="text-white text-lg font-medium">
              Transitioning to Layer {currentScale}...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md rounded-lg p-4 border border-white/20">
        <h4 className="text-white text-sm font-semibold mb-3">Connection Types</h4>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-green-400" />
            <span className="text-white/80">Emergence</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-orange-400" />
            <span className="text-white/80">Composition</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-yellow-400" />
            <span className="text-white/80">Consciousness Bridge</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-400" />
            <span className="text-white/80">Scale Transition</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-purple-400" />
            <span className="text-white/80">Gateway Process</span>
          </div>
        </div>
      </div>
    </div>
  );
};
