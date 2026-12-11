import {
  CATEGORIES,
  CORRELATIONS,
  DATA_ITEMS,
  INFERENCE_CHAINS,
  ITEM_BY_ID,
  type Category,
  type InferenceChain,
  type Sensitivity,
} from './privacy-data'

export type Action = 'keep' | 'generalize' | 'remove'
export type ActionMap = Record<string, Action>
export type Tone = 'destructive' | 'primary' | 'accent'

const SENSITIVITY_WEIGHT: Record<Sensitivity, number> = { high: 8, medium: 5, low: 2 }
const CHAIN_BONUS = { high: 4, medium: 2 }
const EDGE_MULTIPLIER = 2.5
const BASE_SCALE = 66

export const actionFactor = (action?: Action) =>
  action === 'remove' ? 0 : action === 'generalize' ? 0.4 : 1

export interface RiskBand {
  label: 'Severe' | 'High' | 'Moderate' | 'Low'
  tone: Tone
}

export function riskBand(score: number): RiskBand {
  if (score >= 75) return { label: 'Severe', tone: 'destructive' }
  if (score >= 55) return { label: 'High', tone: 'destructive' }
  if (score >= 30) return { label: 'Moderate', tone: 'primary' }
  return { label: 'Low', tone: 'accent' }
}

export type ChainStatus = 'active' | 'weakened' | 'broken'

export interface ChainResult extends InferenceChain {
  status: ChainStatus
  strength: number
}

export interface CategoryResult {
  category: Category
  percent: number
}

export interface ExposureResult {
  score: number
  band: RiskBand
  categories: CategoryResult[]
  chains: ChainResult[]
  activeItems: number
  activeLinks: number
}

export function itemsForSources(sourceIds?: Iterable<string>) {
  if (!sourceIds) return DATA_ITEMS
  const set = new Set(sourceIds)
  if (set.size === 0) return []
  return DATA_ITEMS.filter((item) => item.sources.some((id) => set.has(id)))
}

export function computeExposure(
  actions: ActionMap = {},
  options?: { sourceIds?: Iterable<string> },
): ExposureResult {
  const items = itemsForSources(options?.sourceIds)
  const itemIds = new Set(items.map((item) => item.id))
  let raw = 0
  let max = 0
  const totals = Object.fromEntries(CATEGORIES.map((c) => [c, { value: 0, max: 0 }])) as Record<
    Category,
    { value: number; max: number }
  >

  for (const item of items) {
    const weight = SENSITIVITY_WEIGHT[item.sensitivity]
    const factor = actionFactor(actions[item.id])
    raw += weight * factor
    max += weight
    totals[item.category].value += weight * factor
    totals[item.category].max += weight
  }

  let activeLinks = 0
  for (const edge of CORRELATIONS) {
    if (!itemIds.has(edge.source) || !itemIds.has(edge.target)) continue
    const a = ITEM_BY_ID[edge.source]
    const b = ITEM_BY_ID[edge.target]
    const weight = edge.weight * EDGE_MULTIPLIER
    const factor = actionFactor(actions[a.id]) * actionFactor(actions[b.id])
    if (factor > 0) activeLinks += 1
    raw += weight * factor
    max += weight
    for (const endpoint of [a, b]) {
      totals[endpoint.category].value += (weight * factor) / 2
      totals[endpoint.category].max += weight / 2
    }
  }

  let bonus = 0
  const chains: ChainResult[] = INFERENCE_CHAINS.filter((chain) =>
    chain.nodes.every((id) => itemIds.has(id)),
  ).map((chain) => {
    const strength = Math.min(...chain.nodes.map((id) => actionFactor(actions[id])))
    bonus += CHAIN_BONUS[chain.severity] * strength
    const status: ChainStatus = strength === 0 ? 'broken' : strength < 1 ? 'weakened' : 'active'
    return { ...chain, status, strength }
  })

  const score =
    max === 0 ? 0 : Math.max(0, Math.min(100, Math.round((raw / max) * BASE_SCALE + bonus)))

  return {
    score,
    band: riskBand(score),
    categories: CATEGORIES.map((category) => ({
      category,
      percent:
        totals[category].max === 0
          ? 0
          : Math.round((totals[category].value / totals[category].max) * 100),
    })),
    chains,
    activeItems: items.filter((item) => actions[item.id] !== 'remove').length,
    activeLinks,
  }
}

export const TONE_TEXT: Record<Tone, string> = {
  destructive: 'text-destructive',
  primary: 'text-primary',
  accent: 'text-accent',
}

export const TONE_STROKE: Record<Tone, string> = {
  destructive: 'stroke-destructive',
  primary: 'stroke-primary',
  accent: 'stroke-accent',
}

export const TONE_BG: Record<Tone, string> = {
  destructive: 'bg-destructive',
  primary: 'bg-primary',
  accent: 'bg-accent',
}

export const SENSITIVITY_TONE: Record<Sensitivity, Tone> = {
  high: 'destructive',
  medium: 'primary',
  low: 'accent',
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
