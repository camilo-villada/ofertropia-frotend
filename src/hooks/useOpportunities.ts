import { useQuery } from '@tanstack/react-query'
import { getOpportunities, getTopBargains } from '../services/opportunitiesService'

export function useOpportunities() {
  return useQuery({
    queryKey: ['opportunities'],
    queryFn: getOpportunities,
  })
}

export function useTopBargains() {
  return useQuery({
    queryKey: ['opportunities', 'top-bargains'],
    queryFn: getTopBargains,
  })
}
