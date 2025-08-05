import React, { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { motion } from 'framer-motion'
import { useKnowledgeMapStore } from '@/stores/knowledgeMapStore'
import { KnowledgeNode, Position } from '@/data/knowledgeTypes'
import { useD3Zoom } from '@/hooks/useD3Zoom'

interface KnowledgeVisualizationProps {
  width: number
  height: number
}

interface D3Node extends KnowledgeNode {
  x: number
  y: number
  fx?: number | null
  fy?: number | null
}

interface D3Link {
  source: D3Node
  target: D3Node
  connection: any
}

export default function KnowledgeVisualization({ width, height }: KnowledgeVisualizationProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const { initializeZoom, zoomIn, zoomOut, reset } = useD3Zoom()
  const [tooltip, setTooltip] = useState<{
    show: boolean
    x: number
    y: number
    node?: KnowledgeNode
  }>({ show: false, x: 0, y: 0 })

  const {
    nodes,
    current_scale,
    view_mode,
    selected_node,
    selectNode,
    expandNode,
    collapseNode
  } = useKnowledgeMapStore()

  const getVisibleNodes = (): D3Node[] => {
    const allNodes = Array.from(nodes.values())
    const filtered = allNodes.filter(node => {
      // Filter by view mode
      if (view_mode === 'consciousness_only' && node.category !== 'consciousness') return false
      if (view_mode === 'physical_only' && node.category !== 'physical') return false
      
      // Filter by current scale
      if (node.scale !== current_scale) return false
      
      return true
    })

    return filtered.map(node => ({
      ...node,
      x: node.position?.x || Math.random() * width,
      y: node.position?.y || Math.random() * height
    }))
  }

  const getVisibleConnections = (visibleNodes: D3Node[]) => {
    const nodeIds = new Set(visibleNodes.map(n => n.id))
    const connections: D3Link[] = []

    visibleNodes.forEach(node => {
      node.connections.forEach(conn => {
        if (nodeIds.has(conn.target_id)) {
          const target = visibleNodes.find(n => n.id === conn.target_id)
          if (target) {
            connections.push({
              source: node,
              target: target,
              connection: conn
            })
          }
        }
      })
    })

    return connections
  }

  const getNodeColor = (node: KnowledgeNode): string => {
    if (node.category === 'consciousness') {
      return '#9333ea' // Purple for consciousness
    } else {
      return '#0891b2' // Cyan for physical
    }
  }

  const handleNodeClick = (node: KnowledgeNode) => {
    if (node.children_ids.length > 0) {
      if (node.is_expanded) {
        collapseNode(node.id)
      } else {
        expandNode(node.id)
      }
    } else {
      selectNode(node.id)
    }
  }

  const handleNodeHover = (event: MouseEvent, node: KnowledgeNode) => {
    setTooltip({
      show: true,
      x: event.clientX,
      y: event.clientY,
      node
    })
  }

  const handleNodeLeave = () => {
    setTooltip({ show: false, x: 0, y: 0 })
  }

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    const visibleNodes = getVisibleNodes()
    const visibleConnections = getVisibleConnections(visibleNodes)

    // Clear previous content
    svg.selectAll("*").remove()

    // Initialize zoom behavior
    initializeZoom(svgRef.current, width, height)

    // Create main group for zoomable content
    const g = svg.append("g").attr("class", "zoom-group")

    // Create force simulation
    const simulation = d3.forceSimulation(visibleNodes)
      .force("link", d3.forceLink<D3Node, D3Link>(visibleConnections)
        .id(d => d.id)
        .distance(d => {
          const baseDistance = 100
          const importanceMultiplier = (d.source.importance + d.target.importance) / 2
          return baseDistance + (importanceMultiplier * 50)
        })
        .strength(0.3)
      )
      .force("charge", d3.forceManyBody()
        .strength((d: any) => -300 - (d.importance * 100))
      )
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide()
        .radius((d: any) => 20 + (d.importance * 15))
      )

    // Add connections
    const linkGroup = g.append("g").attr("class", "links")
    const links = linkGroup.selectAll("line")
      .data(visibleConnections)
      .enter().append("line")
      .attr("stroke", d => {
        // Color based on connection type
        switch(d.connection.type) {
          case 'influences': return '#8b5cf6'
          case 'contains': return '#06b6d4'
          case 'emerges_from': return '#f59e0b'
          case 'correlates_with': return '#10b981'
          default: return '#6b7280'
        }
      })
      .attr("stroke-width", d => 1 + (d.connection.strength * 2))
      .attr("stroke-opacity", 0.6)

    // Add nodes
    const nodeGroup = g.append("g").attr("class", "nodes")
    const nodeGroups = nodeGroup.selectAll("g")
      .data(visibleNodes)
      .enter().append("g")
      .attr("class", "node-group")
      .style("cursor", "pointer")

    // Add node circles
    nodeGroups.append("circle")
      .attr("r", d => 8 + (d.importance * 12))
      .attr("fill", d => getNodeColor(d))
      .attr("stroke", d => selected_node === d.id ? "#ffffff" : "rgba(255,255,255,0.3)")
      .attr("stroke-width", d => selected_node === d.id ? 3 : 1)
      .style("filter", "url(#nodeGlow)")
      .on("click", (event, d) => {
        event.stopPropagation()
        handleNodeClick(d)
      })
      .on("mouseover", (event, d) => {
        handleNodeHover(event, d)
      })
      .on("mouseout", () => {
        handleNodeLeave()
      })

    // Add node labels
    nodeGroups.append('text')
      .text(d => d.label)
      .attr('text-anchor', 'middle')
      .attr('dy', d => 8 + (d.importance * 12) + 15)
      .attr('fill', '#ffffff')
      .attr('font-size', '12px')
      .attr('font-weight', '500')
      .style('pointer-events', 'none')
      .style('text-shadow', '1px 1px 2px rgba(0,0,0,0.8)')

    // Add expansion indicator for nodes with children
    nodeGroups.filter(d => d.children_ids.length > 0)
      .append('circle')
      .attr('r', 4)
      .attr('cx', d => 8 + (d.importance * 12) - 4)
      .attr('cy', d => -(8 + (d.importance * 12)) + 4)
      .attr('fill', '#ffffff')
      .attr('opacity', 0.8)

    nodeGroups.filter(d => d.children_ids.length > 0)
      .append('text')
      .text(d => d.is_expanded ? '−' : '+')
      .attr('x', d => 8 + (d.importance * 12) - 4)
      .attr('y', d => -(8 + (d.importance * 12)) + 4)
      .attr('text-anchor', 'middle')
      .attr('dy', '0.3em')
      .attr('fill', '#000000')
      .attr('font-size', '10px')
      .attr('font-weight', 'bold')
      .style('pointer-events', 'none')

    // Add drag behavior
    const drag = d3.drag<SVGGElement, D3Node>()
      .on("start", (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart()
        d.fx = d.x
        d.fy = d.y
      })
      .on("drag", (event, d) => {
        d.fx = event.x
        d.fy = event.y
      })
      .on("end", (event, d) => {
        if (!event.active) simulation.alphaTarget(0)
        d.fx = null
        d.fy = null
      })

    nodeGroups.call(drag)

    // Update positions on simulation tick
    simulation.on("tick", () => {
      links
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y)

      nodeGroups
        .attr("transform", d => `translate(${d.x},${d.y})`)
    })

  }, [nodes, current_scale, view_mode, selected_node, width, height])

  return (
    <div className="relative w-full h-full">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        className="bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"
      >
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
      </svg>

      {/* Scale indicator */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-3">
        <div className="text-white text-sm font-medium">
          Current Scale: {current_scale.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </div>
        <div className="text-gray-300 text-xs mt-1">
          Showing {getVisibleNodes().length} nodes
        </div>
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg p-2 flex flex-col space-y-2">
        <button
          onClick={() => zoomIn()}
          className="p-2 text-white hover:bg-white/20 rounded transition-colors"
        >
          +
        </button>
        <button
          onClick={() => zoomOut()}
          className="p-2 text-white hover:bg-white/20 rounded transition-colors"
        >
          −
        </button>
        <button
          onClick={() => reset()}
          className="p-1 text-white hover:bg-white/20 rounded transition-colors text-xs"
          title="Reset view"
        >
          ⌂
        </button>
      </div>

      {/* Tooltip */}
      {tooltip.show && tooltip.node && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed z-50 bg-black/90 backdrop-blur-sm text-white p-3 rounded-lg shadow-lg max-w-xs pointer-events-none"
          style={{
            left: tooltip.x + 10,
            top: tooltip.y - 10,
            transform: tooltip.x > window.innerWidth / 2 ? 'translateX(-100%)' : 'none'
          }}
        >
          <div className="font-semibold text-sm">{tooltip.node.label}</div>
          <div className="text-xs text-gray-300 mt-1">{tooltip.node.description}</div>
          <div className="text-xs text-gray-400 mt-2">
            Scale: {tooltip.node.scale.replace(/_/g, ' ')}
          </div>
          {tooltip.node.children_ids.length > 0 && (
            <div className="text-xs text-blue-300 mt-1">
              Click to {tooltip.node.is_expanded ? 'collapse' : 'expand'} ({tooltip.node.children_ids.length} children)
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
