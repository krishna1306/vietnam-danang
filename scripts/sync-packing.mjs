#!/usr/bin/env node
// Reads the packing inventory from Turso (read-only SELECTs) and writes a sanitised snapshot to
// src/data/packing/inventory.generated.json. Run: npm run sync:packing
// The token in .env stays on this machine. It is never bundled, committed or deployed.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const env = Object.fromEntries(
  readFileSync(resolve(root, '.env'), 'utf8')
    .split('\n')
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')])
)
const endpoint = `${env.TURSO_DATABASE_URL.replace('libsql://', 'https://')}/v2/pipeline`

async function select(sql) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.TURSO_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ requests: [{ type: 'execute', stmt: { sql } }, { type: 'close' }] }),
  })
  if (!res.ok) throw new Error(`Turso responded ${res.status}`)
  const first = (await res.json()).results[0]
  if (first.type !== 'ok') throw new Error(JSON.stringify(first.error))
  const { cols, rows } = first.response.result
  return rows.map((row) => Object.fromEntries(cols.map((c, i) => [c.name, row[i]?.value ?? null])))
}

const KEEP_BY_NAME = new Map([
  ['My Passport', { name: 'Passport', notes: '' }],
  ['Krithika and Vinnu Passport', { name: 'Family passports', notes: '' }],
  ['My Singapore EP', { name: 'Singapore residence pass', notes: '' }],
  ['Vinnu Krithika DP', { name: 'Family residence passes', notes: '' }],
  ['Singapore Medical Insurance Card', { name: 'Health insurance card', notes: '' }],
  ['Green Wallet', { name: 'Wallet', notes: '' }],
  ['Cash (Loose)', { name: 'Cash (SGD, plus VND)', notes: 'Notes and small change.' }],
  ['Riversails Keys & Card', { name: 'Home keys and access card', notes: '' }],
  ['Umbrella Cisco Black', { name: 'Umbrella (black)', notes: '' }],
])
const CARD_NAMES = ['Amex Singapore Credit', 'Citi Singapore Credit', 'DBS Singapore Debit', 'DBS Yuu Credit']
const SENSITIVE_CATEGORIES = ['ID', 'Money']
const DROP = new Set(['Cisco ID Card'])
const DROP_NOTES = new Set(['Nanji'])
const people = (s) => s.replace(/\s*\(?\b(Krithika|Vinisha|Vinnu)\b\)?/gi, ' (family)').replace(/\(family\)\s*\(family\)/g, '(family)').replace(/\s+/g, ' ').replace('(family) (family)', '(family)').trim()
const cleanCategory = (c) => (c ?? 'Others').replace(/[^\p{L}\p{N} &-]/gu, '').trim()
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const ownerOf = (o) => (o === 'krishna' ? 'me' : o === 'shared' ? 'shared' : 'family')

const rows = await select(`
  select i.id, i.item, s.name bag, c.name cat, i.owner, i.quantity, i.must_pack, i.one_day_outing, coalesce(i.notes,'') notes,
    (select group_concat(tag, ',') from item_tags t where t.item_id = i.id) tags,
    (select group_concat(weather_type, ',') from item_weather w where w.item_id = i.id) weather,
    (select 1 from trip_items ti join trips tr on tr.id = ti.trip_id where ti.item_id = i.id and tr.name like 'Danang%') in_db_trip
  from items i left join spaces s on s.id = i.space_id left join categories c on c.id = i.category_id order by c.name, i.item`)

const items = []
let cards = false
for (const r of rows) {
  if (DROP.has(r.item)) continue
  const category = cleanCategory(r.cat)
  const kept = KEEP_BY_NAME.get(r.item)
  if (SENSITIVE_CATEGORIES.includes(category) && !kept) {
    if (CARD_NAMES.includes(r.item) && !cards) {
      cards = true
      items.push({ id: 'cards-singapore', name: 'Credit and debit cards (Singapore)', bag: 'Hand Carry (Small)', category: 'Money', quantity: 1, owner: 'shared', mustPack: true, oneDay: true, notes: '', tags: [], weather: ['Any'], inDbTrip: true })
    }
    continue
  }
  const name = kept ? kept.name : people(r.item)
  const note = people(kept ? kept.notes : r.notes).replace(/\n/g, '; ')
  const twin = items.find((x) => x.name === name)
  if (twin) {
    twin.quantity += 1
    continue
  }
  items.push({
    id: slug(name),
    quantity: 1,
    name,
    bag: r.bag ?? 'Unassigned',
    category,
    owner: ownerOf(r.owner),
    mustPack: r.must_pack === '1',
    oneDay: r.one_day_outing === '1',
    notes: DROP_NOTES.has(note) ? '' : note,
    tags: r.tags ? r.tags.split(',') : [],
    weather: r.weather ? r.weather.split(',') : [],
    inDbTrip: r.in_db_trip === '1' || Boolean(kept && r.in_db_trip),
  })
}

const out = resolve(root, 'src/data/packing/inventory.generated.json')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify({ syncedAt: new Date().toISOString(), items }, null, 2) + '\n')
console.log(`Wrote ${items.length} items (from ${rows.length} rows) to src/data/packing/inventory.generated.json`)
