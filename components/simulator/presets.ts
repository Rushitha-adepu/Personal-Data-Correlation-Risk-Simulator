import { DATA_ITEMS } from '@/lib/privacy-data'
import type { ActionMap } from '@/lib/scoring'

export const PRESETS: { id: string; label: string; description: string; actions: ActionMap }[] = [
  {
    id: 'social',
    label: 'Clean up social bio',
    description: 'Drop pet name and school, generalize username and gym routine.',
    actions: { n13: 'remove', n8: 'remove', n12: 'generalize', n7: 'generalize' },
  },
  {
    id: 'location',
    label: 'Hide location & routine',
    description: 'Remove neighborhood, gym and school details.',
    actions: { n6: 'remove', n7: 'remove', n8: 'remove', n11: 'generalize' },
  },
  {
    id: 'financial',
    label: 'Redact financial notes',
    description: 'Strip bank and card fragments from shared documents.',
    actions: { n15: 'remove', n16: 'remove', n3: 'generalize' },
  },
  {
    id: 'minimal',
    label: 'Minimal footprint',
    description: 'Remove every high-sensitivity item, generalize the rest.',
    actions: Object.fromEntries(
      DATA_ITEMS.map((i) => [i.id, i.sensitivity === 'high' ? 'remove' : i.sensitivity === 'medium' ? 'generalize' : 'keep']),
    ) as ActionMap,
  },
]
