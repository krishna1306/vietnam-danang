import type { ReactNode } from 'react'

export interface Paint {
  m: string
  d: string
  l: string
  k: string
  a: string
  w: string
}

export interface ArtDef {
  c: [string, string]
  accent?: string
  draw: (u: Paint) => ReactNode
}

export type ArtRegistry = Record<string, ArtDef>
