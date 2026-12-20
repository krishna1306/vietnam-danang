import { useCallback, useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { GeoJSONSource, LngLatBounds, Map as MapLibreMap, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import type { Feature, LineString, Point } from 'geojson'
import { STAY_INFO } from '@/data/stay'
import { AWS_TERRAIN_TILES, ESRI_SATELLITE_TILES, OPENFREEMAP_STYLE } from '@/lib/mapConfig'
import type { Place, Restaurant } from '@/types/trip'
import { MapControls } from './MapControls'
import { createFoodPin, createPlacePin, createStayPin, routeThrough } from './mapUtils'

setWorkerUrl(workerUrl)

export interface MapStop {
  place: Place
  label: string | null
}

interface TripMapProps {
  stops: MapStop[]
  connect: boolean
  showStay: boolean
  selectedId: string | null
  focusStayToken: number
  onSelect: (place: Place) => void
  foods?: Restaurant[]
  selectedFoodId?: string | null
  onSelectFood?: (id: string) => void
}

const lineFeature = (coords: number[][]): Feature<LineString> => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } })
const pointFeature = (c: number[]): Feature<Point> => ({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: c } })

const NO_FOODS: Restaurant[] = []

export default function TripMap({ stops, connect, showStay, selectedId, focusStayToken, onSelect, foods = NO_FOODS, selectedFoodId = null, onSelectFood }: TripMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const pinsRef = useRef<Map<string, HTMLElement>>(new Map())
  const markersRef = useRef<Marker[]>([])
  const onSelectRef = useRef(onSelect)
  const onSelectFoodRef = useRef(onSelectFood)
  const [ready, setReady] = useState(false)
  const [satellite, setSatellite] = useState(false)
  const [relief, setRelief] = useState(true)
  const [touring, setTouring] = useState(false)

  useEffect(() => {
    onSelectRef.current = onSelect
    onSelectFoodRef.current = onSelectFood
  }, [onSelect, onSelectFood])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const map = new MapLibreMap({
      container,
      style: OPENFREEMAP_STYLE,
      center: [108.22, 16.05],
      zoom: 10.8,
      pitch: 50,
      bearing: -14,
      maxPitch: 75,
      canvasContextAttributes: { antialias: true },
    })
    map.addControl(new NavigationControl({ visualizePitch: true }), 'bottom-right')

    map.on('load', () => {
      map.addSource('aws-terrain', { type: 'raster-dem', tiles: AWS_TERRAIN_TILES, tileSize: 256, encoding: 'terrarium', maxzoom: 15, attribution: 'Terrain © AWS / Mapzen Open Data' })
      map.setTerrain({ source: 'aws-terrain', exaggeration: 1.4 })
      const firstSymbol = map.getStyle().layers?.find((l: { type: string }) => l.type === 'symbol')?.id
      map.addSource('esri-satellite', { type: 'raster', tiles: ESRI_SATELLITE_TILES, tileSize: 256, maxzoom: 18, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' })
      map.addLayer({ id: 'satellite-layer', type: 'raster', source: 'esri-satellite', layout: { visibility: 'none' } }, firstSymbol)
      map.addSource('route', { type: 'geojson', data: lineFeature([]) })
      map.addSource('route-head', { type: 'geojson', data: pointFeature([0, 0]) })
      map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 8, 'line-opacity': 0.85 } })
      map.addLayer({ id: 'route-line', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#D96B27', 'line-width': 4 } })
      map.addLayer({ id: 'route-head', type: 'circle', source: 'route-head', paint: { 'circle-radius': 7, 'circle-color': '#FFD90F', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } })
      setReady(true)
    })

    mapRef.current = map
    const pins = pinsRef.current
    return () => {
      setReady(false)
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
      pins.clear()
      map.remove()
      mapRef.current = null
    }
  }, [])

  const fitOverview = useCallback((duration = 1300) => {
    const map = mapRef.current
    if (!map) return
    const bounds = new LngLatBounds()
    stops.forEach((s) => bounds.extend(s.place.coords))
    foods.forEach((r) => !r.inHotel && bounds.extend(r.coords))
    if (showStay) bounds.extend(STAY_INFO.coords)
    if (bounds.isEmpty()) return
    map.fitBounds(bounds, { padding: { top: 90, bottom: 60, left: 60, right: 60 }, pitch: relief ? 48 : 0, bearing: -12, maxZoom: 14.5, duration })
  }, [stops, showStay, relief, foods])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    map.setLayoutProperty('satellite-layer', 'visibility', satellite ? 'visible' : 'none')
  }, [satellite, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    map.setTerrain(relief ? { source: 'aws-terrain', exaggeration: 1.4 } : null)
    map.easeTo({ pitch: relief ? 50 : 0, duration: 600 })
  }, [relief, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []
    pinsRef.current.clear()
    stops.forEach(({ place, label }) => {
      const el = createPlacePin(place, label)
      el.addEventListener('click', () => {
        setTouring(false)
        onSelectRef.current(place)
      })
      pinsRef.current.set(place.id, el)
      markersRef.current.push(new Marker({ element: el, anchor: 'bottom' }).setLngLat(place.coords).addTo(map))
    })
    foods.forEach((r) => {
      if (r.inHotel) return
      const el = createFoodPin(r.name)
      el.addEventListener('click', () => {
        setTouring(false)
        onSelectFoodRef.current?.(r.id)
      })
      pinsRef.current.set(`food:${r.id}`, el)
      markersRef.current.push(new Marker({ element: el, anchor: 'bottom' }).setLngLat(r.coords).addTo(map))
    })
    if (showStay) markersRef.current.push(new Marker({ element: createStayPin(STAY_INFO.name), anchor: 'bottom' }).setLngLat(STAY_INFO.coords).addTo(map))
    fitOverview()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stops, showStay, foods, ready])

  useEffect(() => {
    pinsRef.current.forEach((el, id) => el.setAttribute('data-selected', String(id === selectedId || id === `food:${selectedFoodId}`)))
    const map = mapRef.current
    const target = stops.find((s) => s.place.id === selectedId)
    if (!map || !ready || !target) return
    map.flyTo({ center: target.place.coords, zoom: 14.6, pitch: relief ? 58 : 0, bearing: -18, duration: 1700, essential: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, ready])

  useEffect(() => {
    const map = mapRef.current
    const target = foods.find((r) => r.id === selectedFoodId)
    if (!map || !ready || !target) return
    pinsRef.current.forEach((el, id) => el.setAttribute('data-selected', String(id === `food:${target.id}`)))
    map.flyTo({ center: target.coords, zoom: 15.6, pitch: relief ? 55 : 0, duration: 1500, essential: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFoodId, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready || focusStayToken === 0) return
    map.flyTo({ center: STAY_INFO.coords, zoom: 14.4, pitch: relief ? 55 : 0, duration: 1500, essential: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusStayToken, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    const route = map.getSource('route') as GeoJSONSource
    const head = map.getSource('route-head') as GeoJSONSource
    const line = connect && stops.length > 1 ? routeThrough(stops.map((s) => s.place.coords)) : []
    if (line.length < 2) {
      route.setData(lineFeature([]))
      head.setData(pointFeature([0, 0]))
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { p: reduced ? 1 : 0 }
    const render = () => {
      const n = Math.max(2, Math.floor(state.p * line.length))
      route.setData(lineFeature(line.slice(0, n)))
      head.setData(pointFeature(line[n - 1]))
    }
    if (reduced) {
      render()
      return
    }
    const anim = animate(state, { p: 1, duration: 2400, delay: 600, ease: 'inOutSine', onUpdate: render })
    return () => {
      anim.pause()
    }
  }, [stops, connect, ready])

  useEffect(() => {
    if (!touring || stops.length === 0) return
    let i = 0
    onSelectRef.current(stops[0].place)
    const timer = window.setInterval(() => {
      i += 1
      if (i >= stops.length) {
        setTouring(false)
        return
      }
      onSelectRef.current(stops[i].place)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [touring, stops])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-xl">
      <div ref={containerRef} className="h-full w-full" />
      <MapControls
        satellite={satellite}
        relief={relief}
        touring={touring}
        canTour={stops.length > 1}
        onToggleSatellite={() => setSatellite((s) => !s)}
        onToggleRelief={() => setRelief((r) => !r)}
        onToggleTour={() => setTouring((t) => !t)}
        onOverview={() => {
          setTouring(false)
          fitOverview()
        }}
      />
    </div>
  )
}
