import { fetchJson } from './apiClient'
import type { Opportunity } from '../types/opportunity'

export function getOpportunities(): Promise<Opportunity[]> {
  return fetchJson<Opportunity[]>('/api/v1/opportunities')
}

export function getTopBargains(): Promise<Opportunity[]> {
  return fetchJson<Opportunity[]>('/api/v1/opportunities/top-bargains')
}

export function getOpportunityById(id: string): Promise<Opportunity> {
  return fetchJson<Opportunity>(`/api/v1/opportunities/${encodeURIComponent(id)}`)
}
