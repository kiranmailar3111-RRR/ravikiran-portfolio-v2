import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Section-wise 3D background, one canvas, scroll-crossfaded:
 *   HERO  → nebula starfield + interactive particle sphere
 *           (ripples away from cursor, springs back)
 *   ABOUT → galaxy spiral (violet core → cyan arms → blue rim)
 *   REST  → calm starfield + gentle particle wave ocean
 * Cinematic scroll dolly + eased mouse parallax.
 * DPR-capped, mobile-reduced, pauses on hidden tab,
 * static frame for prefers-reduced-motion.
 */
export default function ThreeBackground() {
  const mountRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mount = mountRef.current
    const isMobile = window.innerWidth < 768

    // ---------- palette: blue / violet / cyan ----------
    const CYAN = new THREE.Color(0x22d3ee)
    const VIOLET = new THREE.Color(0xa78bfa)
    const BLUE = new THREE.Color(0x3b82f6)
    const SOFT = new THREE.Color(0x9db8e8)

    // Per-section tints for the calm scene
    const MINT = new THREE.Color(0x34d399)
    const SECTION_TINTS = [
      { id: 'skills', color: CYAN },
      { id: 'experience', color: VIOLET },
      { id: 'projects', color: BLUE },
      { id: 'livesites', color: CYAN },
      { id: 'highlights', color: MINT },
    ]
    const currentTint = new THREE.Color(0xffffff)   // starts neutral
    const targetTint = new THREE.Color(0xffffff)

    // ---------- renderer / scene / camera ----------
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x05070f, 0.026)

    const camera = new THREE.PerspectiveCamera(
      60, window.innerWidth / window.innerHeight, 0.1, 130,
    )
    camera.position.set(0, 0.6, 11)

    // Material registry per scene so whole worlds can fade
    const heroMats = []
    const aboutMats = []
    const restMats = []
    const reg = (list, mat, base) => {
      list.push({ mat, base })
      mat.transparent = true
      return mat
    }

    // ============ SCENE A — HERO: nebula + interactive sphere ============
    const heroGroup = new THREE.Group()

    // --- starfield ---
    const starCount = isMobile ? 550 : 1400
    const starGeo = new THREE.BufferGeometry()
    const sPos = new Float32Array(starCount * 3)
    const sCol = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      sPos[i * 3] = (Math.random() - 0.5) * 70
      sPos[i * 3 + 1] = (Math.random() - 0.5) * 45
      sPos[i * 3 + 2] = (Math.random() - 0.5) * 45 - 6
      const r = Math.random()
      const c = r < 0.15 ? VIOLET : r < 0.35 ? CYAN : SOFT
      sCol.set([c.r, c.g, c.b], i * 3)
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3))
    starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3))
    const stars = new THREE.Points(starGeo, reg(heroMats, new THREE.PointsMaterial({
      size: 0.055, vertexColors: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), 0.85))
    heroGroup.add(stars)

    // --- particle sphere (interactive) ---
    const sphereCount = isMobile ? 420 : 950
    const sphereGeo = new THREE.BufferGeometry()
    const pPos = new Float32Array(sphereCount * 3)
    const pCol = new Float32Array(sphereCount * 3)
    const R = 3.4
    for (let i = 0; i < sphereCount; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      const y = R * Math.sin(phi) * Math.sin(theta)
      pPos.set([
        R * Math.sin(phi) * Math.cos(theta), y, R * Math.cos(phi),
      ], i * 3)
      const tLat = (y / R + 1) / 2
      const c = tLat > 0.62 ? CYAN : tLat > 0.3 ? VIOLET : BLUE
      pCol.set([c.r, c.g, c.b], i * 3)
    }
    sphereGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    sphereGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3))
    const basePos = pPos.slice()   // original positions for spring-back
    const particleSphere = new THREE.Points(sphereGeo, reg(heroMats, new THREE.PointsMaterial({
      size: 0.05, vertexColors: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), 0.95))

    // --- wireframe cores ---
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.1, 1),
      reg(heroMats, new THREE.MeshBasicMaterial({
        color: 0x7c8cf8, wireframe: true, opacity: 0.13,
      }), 0.13),
    )
    const innerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 0),
      reg(heroMats, new THREE.MeshBasicMaterial({
        color: VIOLET, wireframe: true, opacity: 0.26,
      }), 0.26),
    )
    const sphereGroup = new THREE.Group()
    sphereGroup.add(particleSphere, core, innerCore)
    sphereGroup.position.set(0, 0.5, -2)
    heroGroup.add(sphereGroup)
    scene.add(heroGroup)

    // ============ SCENE B — ABOUT: galaxy spiral ============
    const galaxyGroup = new THREE.Group()
    const gCount = isMobile ? 2600 : 7000
    const BRANCHES = 4
    const gGeo = new THREE.BufferGeometry()
    const gPos = new Float32Array(gCount * 3)
    const gCol = new Float32Array(gCount * 3)
    const GR = 7
    for (let i = 0; i < gCount; i++) {
      const radius = Math.pow(Math.random(), 1.6) * GR
      const branch = ((i % BRANCHES) / BRANCHES) * Math.PI * 2
      const spin = radius * 0.75
      const rnd = () => (Math.random() - 0.5) * (Math.random() - 0.5) * 4 * (1 - radius / GR + 0.15)
      gPos[i * 3] = Math.cos(branch + spin) * radius + rnd()
      gPos[i * 3 + 1] = rnd() * 0.55
      gPos[i * 3 + 2] = Math.sin(branch + spin) * radius + rnd()
      // violet core → cyan arms → blue rim
      const tR = radius / GR
      const c = tR < 0.3
        ? VIOLET.clone().lerp(CYAN, tR / 0.3)
        : CYAN.clone().lerp(BLUE, (tR - 0.3) / 0.7)
      gCol.set([c.r, c.g, c.b], i * 3)
    }
    gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3))
    gGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3))
    const galaxy = new THREE.Points(gGeo, reg(aboutMats, new THREE.PointsMaterial({
      size: 0.045, vertexColors: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), 0.95))
    galaxyGroup.add(galaxy)
    galaxyGroup.rotation.x = -0.55
    galaxyGroup.position.set(0, -0.4, -3)
    scene.add(galaxyGroup)

    // ============ SCENE C — REST: calm stars + wave ocean ============
    const restGroup = new THREE.Group()

    const rStarCount = isMobile ? 400 : 900
    const rGeo = new THREE.BufferGeometry()
    const rPos = new Float32Array(rStarCount * 3)
    const rCol = new Float32Array(rStarCount * 3)
    for (let i = 0; i < rStarCount; i++) {
      rPos[i * 3] = (Math.random() - 0.5) * 70
      rPos[i * 3 + 1] = (Math.random() - 0.5) * 45
      rPos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 8
      const c = Math.random() < 0.2 ? CYAN : new THREE.Color(0x6f8fc9)
      rCol.set([c.r, c.g, c.b], i * 3)
    }
    rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3))
    rGeo.setAttribute('color', new THREE.BufferAttribute(rCol, 3))
    restGroup.add(new THREE.Points(rGeo, reg(restMats, new THREE.PointsMaterial({
      size: 0.05, vertexColors: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), 0.55)))

    const COLS = isMobile ? 50 : 85
    const ROWS = isMobile ? 20 : 30
    const SEP = 0.6
    const waveGeo = new THREE.BufferGeometry()
    const wPos = new Float32Array(COLS * ROWS * 3)
    const wCol = new Float32Array(COLS * ROWS * 3)
    let k = 0
    for (let ix = 0; ix < COLS; ix++) {
      for (let iz = 0; iz < ROWS; iz++) {
        wPos[k * 3] = (ix - COLS / 2) * SEP
        wPos[k * 3 + 1] = -5
        wPos[k * 3 + 2] = (iz - ROWS / 2) * SEP - 4
        const tx = ix / COLS
        const c = tx < 0.5
          ? BLUE.clone().lerp(VIOLET, tx * 2)
          : VIOLET.clone().lerp(CYAN, tx * 2 - 1)
        wCol.set([c.r, c.g, c.b], k * 3)
        k++
      }
    }
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3))
    waveGeo.setAttribute('color', new THREE.BufferAttribute(wCol, 3))
    const waves = new THREE.Points(waveGeo, reg(restMats, new THREE.PointsMaterial({
      size: 0.055, vertexColors: true, opacity: 0.6,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), 0.6))
    restGroup.add(waves)
    scene.add(restGroup)

    // ---------- scroll → scene weights (all three active) ----------
    const w = { hero: 1, about: 0, rest: 0 }
    const target = { hero: 1, about: 0, rest: 0 }

    const overlap = (el) => {
      if (!el) return 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      return Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh
    }
    const updateTargets = () => {
      const h = overlap(document.getElementById('hero'))
      const a = overlap(document.getElementById('contact'))
      target.hero = h
      target.about = a
      target.rest = Math.max(0, 1 - h - a)
      // pick the dominant section's tint
      let best = 0
      targetTint.set(0xffffff)
      SECTION_TINTS.forEach(({ id, color }) => {
        const o = overlap(document.getElementById(id))
        if (o > best && o > 0.35) { best = o; targetTint.copy(color) }
      })
    }

    // ---------- interaction ----------
    const mouse = { x: 0, y: 0 }
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    let scrollY = 0
    const onScroll = () => {
      scrollY = window.scrollY
      updateTargets()
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    // Mouse projected into 3D world at the sphere's depth (z = -2)
    const mouseWorld = new THREE.Vector3()
    const raycaster = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 2)
    const ndc = new THREE.Vector2()
    const updateMouseWorld = () => {
      ndc.set(mouse.x, -mouse.y)
      raycaster.setFromCamera(ndc, camera)
      raycaster.ray.intersectPlane(plane, mouseWorld)
    }

    // ---------- loop ----------
    let rafId
    let running = true
    const clock = new THREE.Clock()
    const waveAttr = waveGeo.attributes.position
    const sphereAttr = sphereGeo.attributes.position
    const localMouse = new THREE.Vector3()

    const applyWeights = () => {
      w.hero += (target.hero - w.hero) * 0.06
      w.about += (target.about - w.about) * 0.06
      w.rest += (target.rest - w.rest) * 0.06
      heroMats.forEach(({ mat, base }) => { mat.opacity = base * w.hero })
      aboutMats.forEach(({ mat, base }) => { mat.opacity = base * w.about })
      restMats.forEach(({ mat, base }) => { mat.opacity = base * w.rest })
      heroGroup.visible = w.hero > 0.02
      galaxyGroup.visible = w.about > 0.02
      restGroup.visible = w.rest > 0.02
    }

    const animate = () => {
      if (!running) return
      const t = clock.getElapsedTime()
      applyWeights()

      // ----- hero scene -----
      if (heroGroup.visible) {
        sphereGroup.rotation.y = t * 0.08
        sphereGroup.rotation.x = Math.sin(t * 0.12) * 0.08
        innerCore.rotation.y = -t * 0.3
        innerCore.rotation.z = t * 0.18
        core.rotation.y = t * 0.1
        stars.rotation.y = t * 0.007

        // Interactive ripple: particles flee cursor, spring home
        updateMouseWorld()
        localMouse.copy(mouseWorld)
        sphereGroup.worldToLocal(localMouse)
        const arr = sphereAttr.array
        const RADIUS = 1.6
        const FORCE = 0.5
        for (let i = 0; i < arr.length; i += 3) {
          const dx = arr[i] - localMouse.x
          const dy = arr[i + 1] - localMouse.y
          const dz = arr[i + 2] - localMouse.z
          const d2 = dx * dx + dy * dy + dz * dz
          if (d2 < RADIUS * RADIUS && d2 > 0.0001) {
            const d = Math.sqrt(d2)
            const push = ((RADIUS - d) / RADIUS) * FORCE
            arr[i] += (dx / d) * push
            arr[i + 1] += (dy / d) * push
            arr[i + 2] += (dz / d) * push
          }
          arr[i] += (basePos[i] - arr[i]) * 0.06
          arr[i + 1] += (basePos[i + 1] - arr[i + 1]) * 0.06
          arr[i + 2] += (basePos[i + 2] - arr[i + 2]) * 0.06
        }
        sphereAttr.needsUpdate = true
      }

      // ----- galaxy scene (About) -----
      if (galaxyGroup.visible) {
        galaxy.rotation.y = t * 0.06
        galaxyGroup.rotation.z = Math.sin(t * 0.1) * 0.05
        // gentle breathing scale so it never feels frozen
        const gs = 1 + Math.sin(t * 0.4) * 0.02
        galaxyGroup.scale.setScalar(gs)
      }

      // ----- calm scene (rest) -----
      if (restGroup.visible) {
        let j = 0
        for (let ix = 0; ix < COLS; ix++) {
          for (let iz = 0; iz < ROWS; iz++) {
            waveAttr.array[j * 3 + 1] =
              -5 +
              Math.sin(ix * 0.32 + t * 1.0) * 0.3 +
              Math.sin(iz * 0.5 + t * 0.65) * 0.2
            j++
          }
        }
        waveAttr.needsUpdate = true
        // ease toward the active section's tint
        currentTint.lerp(targetTint, 0.03)
        waves.material.color.copy(currentTint)
      }

      // ----- camera: parallax + scroll dolly -----
      const dolly = Math.min(scrollY / window.innerHeight, 1) * 2.2
      camera.position.x += (mouse.x * 1.1 - camera.position.x) * 0.03
      camera.position.y += (0.6 - mouse.y * 0.6 - camera.position.y) * 0.03
      camera.position.z += ((11 - dolly) - camera.position.z) * 0.04
      camera.lookAt(0, 0, -2)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    const onVisibility = () => {
      running = document.visibilityState === 'visible' && !reduced
      if (running) { clock.start(); animate() }
      else cancelAnimationFrame(rafId)
    }

    updateTargets()
    if (reduced) {
      applyWeights()
      renderer.render(scene, camera)
    } else {
      animate()
      window.addEventListener('mousemove', onMove, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
    }
    window.addEventListener('resize', onResize)

    // ---------- cleanup ----------
    return () => {
      running = false
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      ;[starGeo, sphereGeo, gGeo, rGeo, waveGeo, core.geometry, innerCore.geometry]
        .forEach((g) => g.dispose())
      scene.traverse((o) => o.material?.dispose?.())
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <div
        ref={mountRef}
        aria-hidden="true"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}
      />
    </>
  )
}