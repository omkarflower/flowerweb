/**
 * OmKar Flowers — Main Entry Point
 * 
 * Orchestrates initialization of all modules:
 * 1. Three.js 3D hero scene
 * 2. GSAP + ScrollTrigger animations
 * 3. Interactive service/package/testimonial cards
 * 4. Gallery + Instagram grids
 * 5. UI utilities (cursor, loader, dark mode, etc.)
 */

import './styles/main.css'
import { initHeroScene } from './components/three-scene.js'
import { initAnimations } from './components/animations.js'
import { initGallery, initInstagram } from './components/gallery.js'
import { initServiceCards, initPackageCards, initTestimonials } from './components/cards.js'
import { initUI } from './components/ui.js'

/**
 * Boot sequence:
 * 1. Initialize UI utilities first (loader, cursor, dark mode, etc.)
 * 2. Initialize content generators (cards, gallery, etc.)
 * 3. Start Three.js 3D scene
 * 4. Start GSAP animations (after DOM content is generated)
 */
function init() {
    // 1. UI utilities (runs immediately)
    initUI()

    // 2. Generate dynamic content into the DOM
    initServiceCards()
    initPackageCards()
    initTestimonials()
    initGallery()
    initInstagram()

    // 3. Initialize Three.js hero scene
    const canvas = document.getElementById('hero-canvas')
    if (canvas) {
        initHeroScene(canvas)
    }

    // 4. Initialize GSAP animations (after content is in DOM)
    // Use a small delay to ensure DOM is fully painted
    requestAnimationFrame(() => {
        initAnimations()
    })
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    init()
}
