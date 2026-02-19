/**
 * UI Utilities Module
 * 
 * Handles:
 * - Custom animated cursor
 * - Page loader with bloom animation
 * - Dark mode toggle
 * - Background music toggle
 * - Falling petals (global)
 * - Mobile navigation (hamburger menu)
 * - Navbar scroll state (transparent → solid)
 * - Smooth scroll for nav links
 * - AI bouquet suggestion (static demo)
 */

/**
 * Initialize all UI utilities
 */
export function initUI() {
    initCustomCursor()
    initPageLoader()
    initDarkMode()
    initMusicToggle()
    initFallingPetals()
    initMobileMenu()
    initNavbarScroll()
    initSmoothScroll()
    initAISuggestion()
    initCtaPetalBurst()
}

// ============================================
// Custom Cursor
// ============================================
function initCustomCursor() {
    const cursor = document.getElementById('cursor')
    const dot = document.getElementById('cursorDot')
    if (!cursor || !dot) return

    // Only on desktop
    if (window.innerWidth < 768) return

    let cursorX = 0, cursorY = 0
    let dotX = 0, dotY = 0

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX
        cursorY = e.clientY
    })

    // Smooth follow with requestAnimationFrame
    function animateCursor() {
        dotX += (cursorX - dotX) * 0.15
        dotY += (cursorY - dotY) * 0.15

        cursor.style.left = `${cursorX}px`
        cursor.style.top = `${cursorY}px`
        dot.style.left = `${dotX}px`
        dot.style.top = `${dotY}px`

        requestAnimationFrame(animateCursor)
    }
    animateCursor()

    // Add hover effect to interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .tilt-card, .masonry-item, .pricing-card, .cta-btn, .hamburger, input, select, textarea')
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'))
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'))
    })
}

// ============================================
// Page Loader
// ============================================
function initPageLoader() {
    const loader = document.getElementById('pageLoader')
    if (!loader) return

    // Set individual petal rotations via CSS custom property
    const petals = loader.querySelectorAll('.loader-petal')
    petals.forEach((petal, i) => {
        petal.style.setProperty('--r', `${i * 45}deg`)
    })

    // Hide loader after content is ready
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden')
        }, 1800)
    })

    // Fallback: hide after 4s regardless
    setTimeout(() => {
        loader.classList.add('hidden')
    }, 4000)
}

// ============================================
// Dark Mode
// ============================================
function initDarkMode() {
    const toggle = document.getElementById('darkToggle')
    if (!toggle) return

    // Check saved preference
    const saved = localStorage.getItem('omkar-dark-mode')
    if (saved === 'true') {
        document.documentElement.classList.add('dark')
        toggle.classList.add('active')
    }

    toggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark')
        toggle.classList.toggle('active')
        localStorage.setItem('omkar-dark-mode', document.documentElement.classList.contains('dark'))
    })
}

// ============================================
// Background Music Toggle
// ============================================
function initMusicToggle() {
    const btn = document.getElementById('musicToggle')
    if (!btn) return

    let audio = null
    let isPlaying = false

    btn.addEventListener('click', () => {
        if (!audio) {
            // Create audio element with a royalty-free ambient track
            audio = new Audio()
            // Using a silent data URI as placeholder — user can replace with their own track
            audio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'
            audio.loop = true
            audio.volume = 0.3
        }

        if (isPlaying) {
            audio.pause()
            btn.classList.remove('playing')
        } else {
            audio.play().catch(() => {
                // Autoplay may be blocked
                console.log('Audio playback requires user interaction')
            })
            btn.classList.add('playing')
        }
        isPlaying = !isPlaying
    })
}

// ============================================
// Falling Petals (Global)
// ============================================
function initFallingPetals() {
    const container = document.getElementById('fallingPetals')
    if (!container) return

    const petalEmojis = ['🌸', '🌺', '💮', '✿', '🌹']
    const petalCount = window.innerWidth < 768 ? 8 : 15

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div')
        petal.className = 'falling-petal'
        petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)]
        petal.style.left = `${Math.random() * 100}vw`
        petal.style.setProperty('--duration', `${8 + Math.random() * 10}s`)
        petal.style.setProperty('--delay', `${Math.random() * 10}s`)
        petal.style.fontSize = `${0.8 + Math.random() * 0.8}rem`
        container.appendChild(petal)
    }
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger')
    const mobileMenu = document.getElementById('mobileMenu')
    const overlay = document.getElementById('mobileOverlay')
    if (!hamburger || !mobileMenu || !overlay) return

    function toggleMenu() {
        hamburger.classList.toggle('active')
        mobileMenu.classList.toggle('active')
        overlay.classList.toggle('active')
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : ''
    }

    hamburger.addEventListener('click', toggleMenu)
    overlay.addEventListener('click', toggleMenu)

    // Close on mobile nav link click
    const links = mobileMenu.querySelectorAll('.mobile-nav-link')
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) toggleMenu()
        })
    })
}

// ============================================
// Navbar Scroll State
// ============================================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar')
    if (!navbar) return

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled')
        } else {
            navbar.classList.remove('scrolled')
        }
    }, { passive: true })
}

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault()
            const target = document.querySelector(anchor.getAttribute('href'))
            if (target) {
                const offset = 80 // Navbar height
                const top = target.getBoundingClientRect().top + window.scrollY - offset
                window.scrollTo({ top, behavior: 'smooth' })
            }
        })
    })
}

// ============================================
// AI Bouquet Suggestion (Static Demo)
// ============================================
function initAISuggestion() {
    const btn = document.getElementById('aiSuggestBtn')
    const result = document.getElementById('aiResult')
    if (!btn || !result) return

    const suggestions = {
        'wedding-red': { title: 'Royal Red Rose Cascade', desc: 'A grand arrangement of 100+ premium red roses with cascading baby\'s breath and golden ribbon accents. Perfect for a dramatic wedding centerpiece.', price: '₹8,000 — ₹15,000' },
        'wedding-pink': { title: 'Blush Romance Garden', desc: 'Delicate pink peonies and garden roses arranged with eucalyptus and lavender for a romantic, dreamy wedding ambiance.', price: '₹7,000 — ₹12,000' },
        'wedding-white': { title: 'Pure Ivory Elegance', desc: 'Pristine white lilies, orchids, and roses with silver dollar eucalyptus. Timeless sophistication for your special day.', price: '₹9,000 — ₹16,000' },
        'birthday-mixed': { title: 'Vibrant Celebration Burst', desc: 'An explosion of colorful gerberas, sunflowers, and carnations arranged in a modern spiral design with festive ribbons.', price: '₹3,500 — ₹6,000' },
        'anniversary-red': { title: 'Eternal Love Bouquet', desc: 'Heart-shaped arrangement of 50 red roses symbolizing enduring love, adorned with crystal accents and satin wrapping.', price: '₹5,000 — ₹10,000' },
        'romantic-pastel': { title: 'Pastel Moonlight Serenade', desc: 'Soft pastel tulips, ranunculus, and sweet peas in a hand-tied bouquet with lace wrap. Effortlessly romantic.', price: '₹4,000 — ₹7,000' },
        'corporate-white': { title: 'Executive Orchid Statement', desc: 'Minimalist white phalaenopsis orchids in sleek modern vases. Professional elegance for boardrooms and lobbies.', price: '₹6,000 — ₹12,000' },
    }

    // Default suggestion for any combination
    const defaultSuggestion = { title: 'Enchanted Garden Collection', desc: 'A curated mix of seasonal flowers artfully arranged to match your occasion and color preference. Every arrangement is uniquely crafted.', price: '₹3,500 — ₹8,000' }

    btn.addEventListener('click', () => {
        const occasion = document.getElementById('aiOccasion').value
        const color = document.getElementById('aiColor').value

        const key = `${occasion}-${color}`
        const suggestion = suggestions[key] || defaultSuggestion

        document.getElementById('aiTitle').textContent = suggestion.title
        document.getElementById('aiDesc').textContent = suggestion.desc
        document.getElementById('aiPrice').textContent = `Estimated: ${suggestion.price}`

        result.classList.remove('hidden')

        // Animate reveal
        result.style.opacity = '0'
        result.style.transform = 'translateY(20px)'
        requestAnimationFrame(() => {
            result.style.transition = 'all 0.5s ease'
            result.style.opacity = '1'
            result.style.transform = 'translateY(0)'
        })
    })
}

// ============================================
// CTA Petal Burst on Click
// ============================================
function initCtaPetalBurst() {
    const cta = document.getElementById('heroCta')
    if (!cta) return

    cta.addEventListener('click', (e) => {
        const petals = ['🌸', '🌺', '🌹', '💮', '✿', '🌷']
        for (let i = 0; i < 12; i++) {
            const petal = document.createElement('span')
            petal.textContent = petals[Math.floor(Math.random() * petals.length)]
            petal.style.cssText = `
        position: fixed;
        font-size: ${14 + Math.random() * 14}px;
        pointer-events: none;
        z-index: 10000;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        opacity: 1;
        transition: all ${0.8 + Math.random() * 0.8}s ease-out;
      `
            document.body.appendChild(petal)

            requestAnimationFrame(() => {
                const angle = (Math.PI * 2 / 12) * i
                const distance = 100 + Math.random() * 80
                petal.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance - 50}px) rotate(${Math.random() * 720}deg)`
                petal.style.opacity = '0'
            })

            setTimeout(() => petal.remove(), 1600)
        }
    })
}
