import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const CASE = 0x157a8c
const TRIM = 0xffd90f
const ITEM_COLORS = [0xe4572e, 0xf2c14e, 0x4aa3df, 0x7bc67e, 0xb07fe3, 0xff8fb1, 0xffffff, 0x2c3e50]
const SLOTS = 24

export default function Suitcase3D({ progress }: { progress: number }) {
  const host = useRef<HTMLDivElement>(null)
  const target = useRef(progress)
  const wake = useRef<() => void>(() => {})

  useEffect(() => {
    target.current = progress
    wake.current()
  }, [progress])

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50)
    camera.position.set(0, 3.5, 4.9)
    camera.lookAt(0, 0.05, 0.1)
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb7c6, 1.6))
    const sun = new THREE.DirectionalLight(0xffffff, 2.2)
    sun.position.set(3, 5, 4)
    scene.add(sun)

    const rig = new THREE.Group()
    scene.add(rig)
    const mat = (color: number, rough = 0.45) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.08 })

    const body = new THREE.Mesh(new RoundedBoxGeometry(2.3, 0.95, 1.5, 4, 0.1), mat(CASE))
    rig.add(body)
    const lining = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.04, 1.25), mat(0xf6edd8, 0.9))
    lining.position.y = 0.49
    rig.add(lining)
    const hinge = new THREE.Group()
    hinge.position.set(0, 0.47, -0.75)
    rig.add(hinge)
    const lid = new THREE.Mesh(new RoundedBoxGeometry(2.3, 0.3, 1.5, 4, 0.1), mat(CASE))
    lid.position.set(0, 0.15, 0.75)
    hinge.add(lid)
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.05, 0.16), mat(TRIM))
    stripe.position.set(0, 0.3, 0.75)
    hinge.add(stripe)
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 10, 24, Math.PI), mat(TRIM))
    handle.position.set(0, 0.31, 0.75)
    handle.rotation.set(0, 0, 0)
    hinge.add(handle)
    ;[-0.9, 0.9].forEach((x) => [-0.55, 0.55].forEach((z) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 16), mat(0x222831))
      wheel.rotation.z = Math.PI / 2
      wheel.position.set(x, -0.52, z)
      rig.add(wheel)
    }))
    ;[0xe4572e, 0xffd90f, 0xffffff].forEach((c, i) => {
      const sticker = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.3, 0.02, 2, 0.05), mat(c, 0.7))
      sticker.position.set(-0.7 + i * 0.4, -0.02 + (i % 2) * 0.12, 0.76)
      sticker.rotation.z = (i - 1) * 0.25
      rig.add(sticker)
    })

    const items: THREE.Mesh[] = []
    for (let i = 0; i < SLOTS; i++) {
      const w = 0.32 + (i % 3) * 0.08
      const box = new THREE.Mesh(new RoundedBoxGeometry(w, 0.22 + (i % 4) * 0.04, 0.3, 2, 0.04), mat(ITEM_COLORS[i % ITEM_COLORS.length], 0.6))
      box.position.set(-0.85 + (i % 6) * 0.34, 0.6 + Math.floor(i / 12) * 0.2, -0.45 + (Math.floor(i / 6) % 2) * 0.55)
      box.rotation.y = ((i * 37) % 20) / 40 - 0.25
      box.scale.setScalar(0.001)
      items.push(box)
      rig.add(box)
    }

    let lidAngle = -2.25
    let spin = 0
    let raf = 0
    let running = true
    let visible = true

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      renderer.setSize(w, h, false)
      camera.aspect = w / Math.max(h, 1)
      camera.updateProjectionMatrix()
    }
    const frame = () => {
      raf = 0
      const done = target.current >= 1
      const want = done ? 0 : -2.25
      lidAngle += (want - lidAngle) * (reduced ? 1 : 0.09)
      const filled = Math.round(target.current * SLOTS)
      let settling = Math.abs(want - lidAngle) > 0.002
      items.forEach((m, i) => {
        const s = i < filled && lidAngle < -0.5 ? 1 : 0.001
        m.scale.setScalar(m.scale.x + (s - m.scale.x) * (reduced ? 1 : 0.14))
        if (Math.abs(s - m.scale.x) > 0.004) settling = true
      })
      hinge.rotation.x = lidAngle
      if (!reduced) spin += 0.006
      rig.rotation.y = reduced ? -0.4 : -0.4 + Math.sin(spin) * 0.45
      rig.position.y = reduced ? 0 : Math.sin(spin * 2.2) * 0.05
      renderer.render(scene, camera)
      if (running && visible && (!reduced || settling)) raf = requestAnimationFrame(frame)
    }
    wake.current = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake.current()
    })
    io.observe(el)
    const ro = new ResizeObserver(() => {
      resize()
      wake.current()
    })
    ro.observe(el)
    resize()
    wake.current()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          ;(o.material as THREE.Material).dispose()
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="h-full w-full" aria-hidden />
}
