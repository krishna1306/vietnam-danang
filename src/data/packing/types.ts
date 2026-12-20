export type Owner = 'me' | 'shared' | 'family'
export type Decision = 'pack' | 'optional' | 'skip'
export type Trigger = 'rain' | 'cool' | 'uv' | 'heat'

export interface InventoryItem {
  id: string
  name: string
  quantity: number
  bag: string
  category: string
  owner: Owner
  mustPack: boolean
  oneDay: boolean
  notes: string
  tags: string[]
  weather: string[]
  inDbTrip: boolean
}

export interface PlanEntry {
  decision: Decision
  why: string
  qty?: string
  trigger?: Trigger
  forget?: boolean
  back?: string
  use?: string[]
}

export type PlanMap = Record<string, PlanEntry>

export interface PlannedItem extends InventoryItem {
  plan: PlanEntry
  bagLabel: string
}

export interface AdviceCard {
  id: string
  title: string
  body: string
  art: string
  days: string
  trigger?: Trigger
  items?: string[]
}

export interface ExtraSuggestion {
  id: string
  name: string
  why: string
  art: string
  trigger?: Trigger
}

export interface SweepSpot {
  id: string
  name: string
  hint: string
  art: string
}
