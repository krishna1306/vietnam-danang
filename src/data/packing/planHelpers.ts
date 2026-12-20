import type { PlanEntry } from './types'

type Extra = Partial<Omit<PlanEntry, 'decision' | 'why'>>

export const pack = (why: string, extra: Extra = {}): PlanEntry => ({ decision: 'pack', why, ...extra })
export const maybe = (why: string, extra: Extra = {}): PlanEntry => ({ decision: 'optional', why, ...extra })
export const skip = (why: string): PlanEntry => ({ decision: 'skip', why })
