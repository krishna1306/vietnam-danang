import inventory from './inventory.generated.json'
import { CARE_PLAN } from './planCare'
import { TECH_PLAN } from './planTech'
import { WEAR_PLAN } from './planWear'
import type { InventoryItem, PlanEntry, PlannedItem, PlanMap, Trigger } from './types'

export const INVENTORY = inventory.items as InventoryItem[]
export const SYNCED_AT = inventory.syncedAt as string

export const PLAN: PlanMap = { ...WEAR_PLAN, ...TECH_PLAN, ...CARE_PLAN }

const BAG_LABEL: Record<string, string> = {
  'Check-In': 'Check-in bag',
  'Hand Carry (Small)': 'Hand carry',
  'Laptop Bag': 'Laptop bag',
  Digital: 'Digital and pre-flight',
}

const BAG_OVERRIDE: Record<string, string> = {
  'Sony Camera Charger Kit': 'Hand Carry (Small)',
  'Mobile Selfie Stick': 'Hand Carry (Small)',
  'Waterproof pouch': 'Hand Carry (Small)',
  'Waterproof phone case': 'Hand Carry (Small)',
  'Rain Coats': 'Hand Carry (Small)',
  'Umbrella Blue Pocket': 'Hand Carry (Small)',
  'Face Sunscreen': 'Hand Carry (Small)',
  'Eczema Cream (Elomet)': 'Hand Carry (Small)',
  'Puma Cap': 'Hand Carry (Small)',
}

const FALLBACK: PlanEntry = { decision: 'skip', why: 'Not part of the Da Nang plan.' }

export type Signals = Record<Trigger, boolean>

export function planItems(signals: Signals | null): PlannedItem[] {
  return INVENTORY.map((item) => {
    const base = PLAN[item.name] ?? FALLBACK
    const dry = base.trigger && signals && !signals[base.trigger]
    const plan: PlanEntry = dry && base.decision === 'pack' ? { ...base, decision: 'optional', why: `${base.why} The live forecast does not currently call for it, so it is optional.` } : base
    const bag = BAG_OVERRIDE[item.name] ?? item.bag
    return { ...item, bag, bagLabel: BAG_LABEL[bag] ?? bag, plan }
  })
}

export function missingPlans(): string[] {
  return INVENTORY.filter((i) => !PLAN[i.name]).map((i) => i.name)
}
