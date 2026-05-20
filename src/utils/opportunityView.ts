import type { Opportunity } from '../types/opportunity'

export function getOpportunityImage(op: Opportunity | undefined, fallback: string): string {
  const first = op?.images?.[0]
  if (first && typeof first === 'string') return first
  return fallback
}

export function formatOpportunityPrice(op: Opportunity | undefined): string {
  if (!op?.price) return '—'

  const raw = String(op.price).trim()
  if (!raw) return '—'

  if (/^[€$£]/.test(raw) || /€|USD|COP|EUR/.test(raw)) return raw

  const currency = (op.currency ?? '').trim()
  if (!currency) return raw
  if (currency === 'EUR') return `€${raw}`
  if (currency === 'USD') return `$${raw}`
  return `${currency} ${raw}`
}
