import { useRef, useCallback } from 'react'
import * as d3 from 'd3'

export function useD3Zoom() {
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<any, any> | null>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  const initializeZoom = useCallback((svgElement: SVGSVGElement, width: number, height: number) => {
    svgRef.current = svgElement
    const svg = d3.select(svgElement)
    
    // Remove any existing zoom behavior
    if (zoomBehaviorRef.current) {
      svg.on('.zoom', null)
    }

    // Create zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 5])
      .on('zoom', (event) => {
        const { transform } = event
        svg.select('.zoom-group')
          .attr('transform', transform)
      })

    // Apply zoom behavior to SVG
    svg.call(zoom)
    
    // Store reference for later use
    zoomBehaviorRef.current = zoom

    // Set initial transform
    const initialScale = 0.8
    const initialTransform = d3.zoomIdentity
      .translate(width * 0.1, height * 0.1)
      .scale(initialScale)
    
    svg.call(zoom.transform, initialTransform)
  }, [])

  const zoomIn = useCallback(() => {
    if (svgRef.current && zoomBehaviorRef.current) {
      const svg = d3.select(svgRef.current)
      svg.transition()
        .duration(300)
        .call(zoomBehaviorRef.current.scaleBy, 1.5)
    }
  }, [])

  const zoomOut = useCallback(() => {
    if (svgRef.current && zoomBehaviorRef.current) {
      const svg = d3.select(svgRef.current)
      svg.transition()
        .duration(300)
        .call(zoomBehaviorRef.current.scaleBy, 1 / 1.5)
    }
  }, [])

  const reset = useCallback(() => {
    if (svgRef.current && zoomBehaviorRef.current) {
      const svg = d3.select(svgRef.current)
      const rect = svgRef.current.getBoundingClientRect()
      const initialTransform = d3.zoomIdentity
        .translate(rect.width * 0.1, rect.height * 0.1)
        .scale(0.8)
      
      svg.transition()
        .duration(500)
        .call(zoomBehaviorRef.current.transform, initialTransform)
    }
  }, [])

  return {
    initializeZoom,
    zoomIn,
    zoomOut,
    reset
  }
}
