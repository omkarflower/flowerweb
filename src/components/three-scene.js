/**
 * Three.js 3D Scene — Hero Section
 * 
 * Creates a floating 3D floral environment with:
 * - Procedural rose-like shapes using TorusKnotGeometry
 * - Petal particle system using BufferGeometry + Points
 * - Golden ambient + point lighting
 * - Mouse parallax camera movement
 * - Subtle slow rotation animation
 */

import * as THREE from 'three'

let scene, camera, renderer, petals, roses = []
let mouseX = 0, mouseY = 0
let animationId

/**
 * Initialize the Three.js hero scene
 * @param {HTMLCanvasElement} canvas - The canvas element to render to
 */
export function initHeroScene(canvas) {
    // Scene setup
    scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x1C1C1C, 0.035)

    // Camera
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 5)

    // Renderer
    renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
    })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x1C1C1C, 1)

    // Lighting — warm golden atmosphere
    const ambientLight = new THREE.AmbientLight(0xD4AF37, 0.3)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xD4AF37, 1.5, 20)
    pointLight1.position.set(3, 3, 3)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xFADADD, 1, 15)
    pointLight2.position.set(-3, -2, 2)
    scene.add(pointLight2)

    const pointLight3 = new THREE.PointLight(0x8B5E83, 0.8, 15)
    pointLight3.position.set(0, 4, -3)
    scene.add(pointLight3)

    // Create 3D roses (procedural knot shapes resembling roses)
    createRoses()
    // Create floating petal particles
    createPetals()

    // Mouse movement tracking for parallax
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', onResize)

    // Start render loop
    animate()
}

/**
 * Create procedural 3D rose-like shapes using TorusKnotGeometry
 * These are stylized abstract roses, not photorealistic models
 */
function createRoses() {
    const roseColors = [0xC21E56, 0xFADADD, 0xD4AF37, 0x8B5E83, 0xF4C2C2]
    const roseConfigs = [
        { pos: [-2.5, 1.5, -2], scale: 0.35, p: 2, q: 3 },
        { pos: [3, -1, -3], scale: 0.4, p: 3, q: 5 },
        { pos: [-1, -2, -1.5], scale: 0.25, p: 2, q: 5 },
        { pos: [2, 2.5, -2.5], scale: 0.3, p: 3, q: 7 },
        { pos: [0, 0.5, -4], scale: 0.5, p: 2, q: 3 },
        { pos: [-3, 0, -3.5], scale: 0.28, p: 3, q: 4 },
        { pos: [1.5, -2.5, -2], scale: 0.32, p: 2, q: 7 },
    ]

    roseConfigs.forEach((config, i) => {
        const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16, config.p, config.q)
        const material = new THREE.MeshPhongMaterial({
            color: roseColors[i % roseColors.length],
            shininess: 80,
            specular: 0xD4AF37,
            transparent: true,
            opacity: 0.85,
        })
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(...config.pos)
        mesh.scale.setScalar(config.scale)
        // Store animation parameters
        mesh.userData = {
            basePos: new THREE.Vector3(...config.pos),
            speed: 0.3 + Math.random() * 0.5,
            rotSpeed: 0.002 + Math.random() * 0.005,
            floatAmplitude: 0.3 + Math.random() * 0.4,
            floatOffset: Math.random() * Math.PI * 2,
        }
        scene.add(mesh)
        roses.push(mesh)
    })
}

/**
 * Create a petal particle system
 * Uses BufferGeometry with Points for GPU-efficient rendering
 */
function createPetals() {
    const count = 300
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const petalColors = [
        new THREE.Color(0xFADADD),  // Soft pink
        new THREE.Color(0xD4AF37),  // Gold
        new THREE.Color(0xF4C2C2),  // Blush
        new THREE.Color(0x8B5E83),  // Floral purple
    ]

    for (let i = 0; i < count; i++) {
        // Scatter petals in a large volume
        positions[i * 3] = (Math.random() - 0.5) * 15
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2

        const color = petalColors[Math.floor(Math.random() * petalColors.length)]
        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b

        sizes[i] = 2 + Math.random() * 4
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    // Custom shader material for soft round particles
    const material = new THREE.PointsMaterial({
        size: 0.08,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
    })

    petals = new THREE.Points(geometry, material)
    scene.add(petals)
}

/** Handle mouse movement for parallax camera */
function onMouseMove(e) {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1
}

/** Handle window resize */
function onResize() {
    if (!camera || !renderer) return
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
}

/** Main animation loop using requestAnimationFrame */
function animate() {
    animationId = requestAnimationFrame(animate)
    const time = performance.now() * 0.001

    // Animate roses: floating + slow rotation
    roses.forEach(rose => {
        const { speed, rotSpeed, floatAmplitude, floatOffset, basePos } = rose.userData
        rose.position.y = basePos.y + Math.sin(time * speed + floatOffset) * floatAmplitude
        rose.position.x = basePos.x + Math.cos(time * speed * 0.7 + floatOffset) * floatAmplitude * 0.3
        rose.rotation.x += rotSpeed
        rose.rotation.y += rotSpeed * 1.3
    })

    // Animate petal particles: slow drift
    if (petals) {
        const positions = petals.geometry.attributes.position.array
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] -= 0.003 // Slow downward drift
            // Reset petal to top when it falls below
            if (positions[i + 1] < -7.5) {
                positions[i + 1] = 7.5
                positions[i] = (Math.random() - 0.5) * 15
            }
        }
        petals.geometry.attributes.position.needsUpdate = true
        petals.rotation.y = time * 0.02
    }

    // Mouse parallax: smooth camera follow
    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02
    camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.02
    camera.lookAt(0, 0, -2)

    renderer.render(scene, camera)
}

/** Cleanup Three.js resources */
export function destroyHeroScene() {
    if (animationId) cancelAnimationFrame(animationId)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('resize', onResize)
    if (renderer) renderer.dispose()
}
