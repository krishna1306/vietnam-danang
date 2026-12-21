import { useEffect, useMemo, useRef, useState } from 'react'
import { GeoJSONSource, LngLatBounds, Map as MapLibreMap, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import type { Feature, FeatureCollection, LineString } from 'geojson'
import { AWS_TERRAIN_TILES, ESRI_SATELLITE_TILES, OPENFREEMAP_STYLE } from '@/lib/mapConfig'
import type { ParkGuide } from '@/types/trip'
import { createParkPin, createStepPin } from './parkPins'
import { buildRoute } from './parkRoute'

setWorkerUrl(workerUrl)

export type ParkView = 'base' | 'mid' | 'summit' | 'all'

interface ParkMapProps {
  guide: ParkGuide
  view: ParkView
  selectedId: string | null
  focusLineId: string | null
  showRoute: boolean
  onSelect: (id: string) => void
}

const empty: FeatureCollection<LineString> = { type: 'FeatureCollection', features: [] }

export default function ParkMap({ guide, view, selectedId, focusLineId, showRoute, onSelect }: ParkMapProps) {
  const host = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const pins = useRef<Map<string, HTMLElement>>(new Map())
  const markers = useRef<Marker[]>([])
  const selectRef = useRef(onSelect)
  const [ready, setReady] = useState(false)
  const [satellite, setSatellite] = useState(true)
  const route = useMemo(() => buildRoute(guide), [guide])

  useEffect(() => {
    selectRef.current = onSelect
  }, [onSelect])

  useEffect(() => {
    const container = host.current
    if (!container) return
    const map = new MapLibreMap({ container, style: OPENFREEMAP_STYLE, center: [107.995, 16.01], zoom: 12, pitch: 55, bearing: -20, maxPitch: 75, attributionControl: { compact: window.innerWidth < 640 }, canvasContextAttributes: { antialias: true } })
    map.addControl(new NavigationControl({ visualizePitch: true }), 'bottom-right')
    map.on('load', () => {
      map.addSource('aws-terrain', { type: 'raster-dem', tiles: AWS_TERRAIN_TILES, tileSize: 256, encoding: 'terrarium', maxzoom: 15 })
      map.setTerrain({ source: 'aws-terrain', exaggeration: 1.3 })
      const firstSymbol = map.getStyle().layers?.find((l: { type: string }) => l.type === 'symbol')?.id
      map.addSource('esri-satellite', { type: 'raster', tiles: ESRI_SATELLITE_TILES, tileSize: 256, maxzoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' })
      map.addLayer({ id: 'satellite-layer', type: 'raster', source: 'esri-satellite' }, firstSymbol)
      const lines: FeatureCollection<LineString> = {
        type: 'FeatureCollection',
        features: guide.lines.map((l): Feature<LineString> => ({ type: 'Feature', properties: { id: l.id, color: l.color, rec: l.recommended ? 1 : 0 }, geometry: { type: 'LineString', coordinates: l.coords } })),
      }
      map.addSource('lines', { type: 'geojson', data: lines })
      map.addLayer({ id: 'lines-casing', type: 'line', source: 'lines', paint: { 'line-color': '#ffffff', 'line-width': ['case', ['==', ['get', 'rec'], 1], 5, 3.5], 'line-opacity': 0.8 } })
      map.addLayer({ id: 'lines-line', type: 'line', source: 'lines', paint: { 'line-color': ['get', 'color'], 'line-width': ['case', ['==', ['get', 'rec'], 1], 3, 2], 'line-dasharray': [2, 1.2] } })
      map.addSource('route', { type: 'geojson', data: empty })
      map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 9, 'line-opacity': 0.9 } })
      map.addLayer({ id: 'route-walk', type: 'line', source: 'route', filter: ['==', ['get', 'mode'], 'walk'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#FFB300', 'line-width': 5 } })
      map.addLayer({ id: 'route-ride', type: 'line', source: 'route', filter: ['==', ['get', 'mode'], 'ride'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#E4572E', 'line-width': 5, 'line-dasharray': [1.5, 1.5] } })
      setReady(true)
    })
    mapRef.current = map
    const pinStore = pins.current
    return () => {
      setReady(false)
      markers.current.forEach((m) => m.remove())
      markers.current = []
      pinStore.clear()
      map.remove()
      mapRef.current = null
    }
  }, [guide])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    markers.current.forEach((m) => m.remove())
    markers.current = []
    pins.current.clear()
    for (const p of guide.points) {
      const el = createParkPin(p.kind, p.name, p.kind === 'station')
      el.addEventListener('click', () => selectRef.current(p.id))
      pins.current.set(p.id, el)
      markers.current.push(new Marker({ element: el, anchor: 'bottom' }).setLngLat(p.coords).addTo(map))
    }
    guide.steps.forEach((step) => {
      const point = guide.points.find((p) => p.id === step.pointId)
      if (!point) return
      markers.current.push(new Marker({ element: createStepPin(step.n, !!step.skip), anchor: 'center', offset: [18, -34] }).setLngLat(point.coords).addTo(map))
    })
  }, [guide, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    ;(map.getSource('route') as GeoJSONSource).setData(showRoute ? route : empty)
  }, [route, showRoute, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    map.setLayoutProperty('satellite-layer', 'visibility', satellite ? 'visible' : 'none')
  }, [satellite, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    const dim = ['case', ['==', ['get', 'id'], focusLineId ?? ''], 6, ['case', ['==', ['get', 'rec'], 1], 3, 2]]
    map.setPaintProperty('lines-line', 'line-width', (focusLineId ? dim : ['case', ['==', ['get', 'rec'], 1], 3, 2]) as never)
    map.setPaintProperty('lines-line', 'line-opacity', (focusLineId ? ['case', ['==', ['get', 'id'], focusLineId], 1, 0.35] : 1) as never)
  }, [focusLineId, ready])

  useEffect(() => {
    pins.current.forEach((el, id) => el.setAttribute('data-selected', String(id === selectedId)))
  }, [selectedId, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    const bounds = new LngLatBounds()
    if (view === 'all') {
      guide.points.forEach((p) => bounds.extend(p.coords))
    } else {
      guide.points.filter((p) => p.level === view).forEach((p) => bounds.extend(p.coords))
    }
    const isMobile = window.innerWidth < 640
    map.fitBounds(bounds, { padding: isMobile ? 36 : 70, maxZoom: view === 'all' ? 13 : 16.4, pitch: view === 'all' ? 35 : 55, bearing: -20, duration: 1600 })
  }, [view, guide, ready])

  useEffect(() => {
    const map = mapRef.current
    const target = guide.points.find((p) => p.id === selectedId)
    if (!map || !ready || !target) return
    map.flyTo({ center: target.coords, zoom: Math.max(map.getZoom(), 16.6), duration: 1100, essential: true })
  }, [selectedId, guide, ready])

  return (
    <div className="relative h-full w-full">
      <div ref={host} className="h-full w-full" />
      <button
        type="button"
        onClick={() => setSatellite((s) => !s)}
        className="absolute left-3 top-3 rounded-full bg-card/95 px-3.5 py-2.5 text-xs font-semibold text-foreground shadow-lg backdrop-blur cursor-pointer"
      >
        {satellite ? 'Street map' : 'Satellite'}
      </button>
    </div>
  )
}
