'use client'

import { useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { CORRELATIONS, DATA_ITEMS, type DataItem } from '@/lib/privacy-data'
import { SENSITIVITY_TONE, type Tone } from '@/lib/scoring'

const WIDTH = 1040
const HEIGHT = 660

const NODE_FILL: Record<Tone, string> = {
  destructive: 'fill-destructive/20 stroke-destructive',
  primary: 'fill-primary/20 stroke-primary',
  accent: 'fill-accent/20 stroke-accent',
}

type Point = { x: number; y: number }

export function CorrelationGraph({
  visibleIds,
  selectedId = null,
  selectedEdgeId = null,
  highlightIds,
  onSelectNode,
  onSelectEdge,
  interactive = true,
  showLabels = true,
  showWeights = true,
  zoom = 1,
  layoutKey = 0,
  className,
}: {
  visibleIds?: Set<string>
  selectedId?: string | null
  selectedEdgeId?: string | null
  highlightIds?: Set<string>
  onSelectNode?: (id: string | null) => void
  onSelectEdge?: (id: string | null) => void
  interactive?: boolean
  showLabels?: boolean
  showWeights?: boolean
  zoom?: number
  layoutKey?: number
  className?: string
}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [positions, setPositions] = useState<Record<string, Point>>(() => initialPositions())
  const [lastLayoutKey, setLastLayoutKey] = useState(layoutKey)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 })
  const drag = useRef<{ kind: 'node' | 'pan'; id?: string; start: Point; origin: Point; moved: boolean } | null>(null)

  if (layoutKey !== lastLayoutKey) {
    setLastLayoutKey(layoutKey)
    setPositions(initialPositions())
    setPan({ x: 0, y: 0 })
  }

  const degree = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const edge of CORRELATIONS) {
      counts[edge.source] = (counts[edge.source] ?? 0) + 1
      counts[edge.target] = (counts[edge.target] ?? 0) + 1
    }
    return counts
  }, [])

  const isVisible = (id: string) => !visibleIds || visibleIds.has(id)
  const focusId = hoverId ?? selectedId
  const neighborIds = useMemo(() => {
    if (!focusId) return null
    const set = new Set([focusId])
    for (const edge of CORRELATIONS) {
      if (edge.source === focusId) set.add(edge.target)
      if (edge.target === focusId) set.add(edge.source)
    }
    return set
  }, [focusId])

  const emphasis = highlightIds ?? neighborIds

  const viewW = WIDTH / zoom
  const viewH = HEIGHT / zoom
  const viewX = (WIDTH - viewW) / 2 - pan.x
  const viewY = (HEIGHT - viewH) / 2 - pan.y

  const toSvgPoint = (event: React.PointerEvent): Point => {
    const svg = svgRef.current
    const matrix = svg?.getScreenCTM()
    if (!svg || !matrix) return { x: 0, y: 0 }
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
    return { x: point.x, y: point.y }
  }

  const handleNodePointerDown = (event: React.PointerEvent, id: string) => {
    if (!interactive) return
    event.stopPropagation()
    ;(event.currentTarget as Element).setPointerCapture(event.pointerId)
    drag.current = { kind: 'node', id, start: toSvgPoint(event), origin: positions[id], moved: false }
  }

  const handleBackgroundPointerDown = (event: React.PointerEvent) => {
    if (!interactive) return
    ;(event.currentTarget as Element).setPointerCapture(event.pointerId)
    drag.current = { kind: 'pan', start: { x: event.clientX, y: event.clientY }, origin: pan, moved: false }
  }

  const handlePointerMove = (event: React.PointerEvent) => {
    const state = drag.current
    if (!state) return
    if (state.kind === 'node' && state.id) {
      const point = toSvgPoint(event)
      const dx = point.x - state.start.x
      const dy = point.y - state.start.y
      if (Math.hypot(dx, dy) > 3) state.moved = true
      const id = state.id
      setPositions((prev) => ({
        ...prev,
        [id]: {
          x: clamp(state.origin.x + dx, 20, WIDTH - 20),
          y: clamp(state.origin.y + dy, 20, HEIGHT - 40),
        },
      }))
    } else {
      const rect = svgRef.current?.getBoundingClientRect()
      if (!rect) return
      const scale = viewW / rect.width
      const dx = (event.clientX - state.start.x) * scale
      const dy = (event.clientY - state.start.y) * scale
      if (Math.hypot(dx, dy) > 3) state.moved = true
      setPan({ x: state.origin.x + dx, y: state.origin.y + dy })
    }
  }

  const handlePointerUp = () => {
    const state = drag.current
    drag.current = null
    if (!state || state.moved) return
    if (state.kind === 'node' && state.id) onSelectNode?.(state.id === selectedId ? null : state.id)
    if (state.kind === 'pan') {
      onSelectNode?.(null)
      onSelectEdge?.(null)
    }
  }

  return (
    <svg
      ref={svgRef}
      viewBox={`${viewX} ${viewY} ${viewW} ${viewH}`}
      className={cn('h-full w-full select-none', interactive && 'cursor-grab touch-none active:cursor-grabbing', className)}
      role="img"
      aria-label="Correlation graph of detected personal data. Lines connect details that can be combined."
      onPointerDown={handleBackgroundPointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => setHoverId(null)}
    >
      <g>
        {CORRELATIONS.map((edge) => {
          if (!isVisible(edge.source) || !isVisible(edge.target)) return null
          const a = positions[edge.source]
          const b = positions[edge.target]
          const active = emphasis ? emphasis.has(edge.source) && emphasis.has(edge.target) : false
          const selected = selectedEdgeId === edge.id
          const dimmed = emphasis && !active && !selected
          return (
            <g key={edge.id}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                strokeWidth={showWeights ? edge.weight * 1.4 : 1.5}
                strokeLinecap="round"
                className={cn(
                  'transition-[opacity,stroke] duration-200',
                  selected ? 'stroke-accent' : active ? 'stroke-primary' : 'stroke-muted-foreground/35',
                  dimmed && 'opacity-20',
                )}
              />
              {interactive && (
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  strokeWidth={14}
                  className="cursor-pointer stroke-transparent"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => onSelectEdge?.(selected ? null : edge.id)}
                >
                  <title>{edge.reason}</title>
                </line>
              )}
            </g>
          )
        })}
      </g>

      <g>
        {DATA_ITEMS.map((item) => {
          if (!isVisible(item.id)) return null
          const point = positions[item.id]
          const tone = SENSITIVITY_TONE[item.sensitivity]
          const radius = 9 + (degree[item.id] ?? 0) * 1.6
          const dimmed = emphasis && !emphasis.has(item.id)
          const selected = selectedId === item.id
          return (
            <g
              key={item.id}
              transform={`translate(${point.x} ${point.y})`}
              className={cn('transition-opacity duration-200', dimmed && 'opacity-25', interactive && 'cursor-pointer')}
              onPointerDown={(e) => handleNodePointerDown(e, item.id)}
              onPointerEnter={() => interactive && setHoverId(item.id)}
              onPointerLeave={() => setHoverId(null)}
              {...(interactive && {
                role: 'button',
                tabIndex: 0,
                'aria-pressed': selected,
                'aria-label': `${item.label}: ${item.value}, ${item.sensitivity} sensitivity`,
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectNode?.(selected ? null : item.id)
                  }
                },
                onFocus: () => setHoverId(item.id),
                onBlur: () => setHoverId(null),
              })}
            >
              {selected && <circle r={radius + 7} className="fill-none stroke-accent" strokeWidth={2} strokeDasharray="4 4" />}
              <circle r={radius} strokeWidth={2} className={NODE_FILL[tone]} />
              <circle r={3} className={tone === 'destructive' ? 'fill-destructive' : tone === 'primary' ? 'fill-primary' : 'fill-accent'} />
              {showLabels && <NodeLabel item={item} offset={radius + 16} />}
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function NodeLabel({ item, offset }: { item: DataItem; offset: number }) {
  return (
    <g pointerEvents="none">
      <text y={offset} textAnchor="middle" className="fill-foreground text-[13px] font-medium">
        {item.label}
      </text>
      <text y={offset + 16} textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
        {item.value.length > 26 ? `${item.value.slice(0, 25)}…` : item.value}
      </text>
    </g>
  )
}

function initialPositions() {
  return Object.fromEntries(DATA_ITEMS.map((item) => [item.id, { x: item.x, y: item.y }])) as Record<string, Point>
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
