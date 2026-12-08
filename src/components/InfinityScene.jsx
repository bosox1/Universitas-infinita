import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Лемніската Бернуллі з легким зсувом по Z, щоб петлі не перетиналися
class Lemniscate extends THREE.Curve {
  constructor(scale = 1) {
    super()
    this.scale = scale
  }
  getPoint(t, target = new THREE.Vector3()) {
    const a = t * Math.PI * 2
    const d = 1 + Math.sin(a) ** 2
    const s = this.scale
    return target.set((s * Math.cos(a)) / d, (s * Math.sin(a) * Math.cos(a)) / d, 0.45 * Math.sin(a))
  }
}

function dotTexture(color) {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, color)
  grd.addColorStop(0.45, color)
  grd.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export default function InfinityScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(el.clientWidth, el.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 10)

    const group = new THREE.Group()
    scene.add(group)

    // Головний золотий символ нескінченності
    const curve = new Lemniscate(3.4)
    const tubeGeo = new THREE.TubeGeometry(curve, 500, 0.19, 40, true)
    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xd8ad45, metalness: 1, roughness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.15,
    })
    group.add(new THREE.Mesh(tubeGeo, gold))

    // Тонка бордова «тінь-орбіта»
    const echoGeo = new THREE.TubeGeometry(new Lemniscate(4.1), 400, 0.025, 12, true)
    const echoMat = new THREE.MeshStandardMaterial({ color: 0x7a0f1d, metalness: 0.4, roughness: 0.5, transparent: true, opacity: 0.55 })
    const echo = new THREE.Mesh(echoGeo, echoMat)
    echo.rotation.x = 0.35
    group.add(echo)

    // Частинки, що вічно біжать по кривій і нікуди не прибігають
    const N = 260
    const flowPos = new Float32Array(N * 3)
    const flowT = new Float32Array(N)
    const flowJitter = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      flowT[i] = Math.random()
      flowJitter[i * 3] = (Math.random() - 0.5) * 0.55
      flowJitter[i * 3 + 1] = (Math.random() - 0.5) * 0.55
      flowJitter[i * 3 + 2] = (Math.random() - 0.5) * 0.55
    }
    const flowGeo = new THREE.BufferGeometry()
    flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPos, 3))
    const flowTex = dotTexture('rgba(184,134,11,1)')
    const flowMat = new THREE.PointsMaterial({ size: 0.09, map: flowTex, transparent: true, depthWrite: false })
    group.add(new THREE.Points(flowGeo, flowMat))

    // Пил у повітрі
    const D = 420
    const dustPos = new Float32Array(D * 3)
    for (let i = 0; i < D; i++) {
      const r = 4 + Math.random() * 7
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      dustPos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      dustPos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6
      dustPos[i * 3 + 2] = r * Math.cos(ph) - 3
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
    const dustTex = dotTexture('rgba(122,15,29,1)')
    const dustMat = new THREE.PointsMaterial({ size: 0.05, map: dustTex, transparent: true, opacity: 0.5, depthWrite: false })
    const dust = new THREE.Points(dustGeo, dustMat)
    scene.add(dust)

    const sun = new THREE.DirectionalLight(0xfff1cc, 1.6)
    sun.position.set(3, 5, 6)
    scene.add(sun, new THREE.AmbientLight(0xffffff, 0.35))

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      // Символ займає верхню частину екрана, заголовок — нижню
      const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)
      const visW = visH * camera.aspect
      const s = Math.min(0.78, (visW * 0.82) / 7.6, (visH * 0.3) / 2.6)
      group.scale.setScalar(s)
      group.position.y = visH / 2 - visH * 0.08 - 1.5 * s - (w < 768 ? 0.6 : 0.1)
    }
    fit()
    window.addEventListener('resize', fit)

    const mouse = { x: 0, y: 0 }
    const onMove = (e) => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove)

    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(el)

    const clock = new THREE.Clock()
    const tmp = new THREE.Vector3()
    let raf
    const speed = reduced ? 0.15 : 1

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const dt = Math.min(clock.getDelta(), 0.05) * speed
      const t = clock.elapsedTime * speed

      for (let i = 0; i < N; i++) {
        flowT[i] = (flowT[i] + dt * 0.045) % 1
        curve.getPoint(flowT[i], tmp)
        flowPos[i * 3] = tmp.x + flowJitter[i * 3]
        flowPos[i * 3 + 1] = tmp.y + flowJitter[i * 3 + 1]
        flowPos[i * 3 + 2] = tmp.z + flowJitter[i * 3 + 2]
      }
      flowGeo.attributes.position.needsUpdate = true

      group.rotation.y += (mouse.x * 0.6 + Math.sin(t * 0.25) * 0.25 - group.rotation.y) * 0.04
      group.rotation.x += (mouse.y * 0.35 + 0.15 - group.rotation.x) * 0.04
      group.rotation.z = Math.sin(t * 0.18) * 0.05
      echo.rotation.z = t * 0.07
      dust.rotation.y = t * 0.02

      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', fit)
      window.removeEventListener('pointermove', onMove)
      ;[tubeGeo, echoGeo, flowGeo, dustGeo, gold, echoMat, flowMat, dustMat, flowTex, dustTex, envTex].forEach((o) => o.dispose())
      pmrem.dispose()
      renderer.dispose()
      el.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}
