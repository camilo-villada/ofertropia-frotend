export type Opportunity = {
  id: string
  title: string
  price: string | null
  currency: string | null
  originalUrl: string
  description?: string | null
  images?: string[]
  technicalDetails?: Record<string, unknown>
  isActive?: boolean | null
  analysis?: Record<string, unknown>
  detectedAt?: string
  updatedAt?: string
}
