/**
 * Interactive Cards Module
 * 
 * Manages:
 * - Service cards with 3D tilt effect on mouse move
 * - Petal burst animation on hover
 * - Glassmorphism styling
 * - Wedding package pricing cards
 * - Testimonial cards
 */

// ============================================
// Service Cards Data
// ============================================
const services = [
    { icon: '💒', title: 'Wedding Decorations', desc: 'Transform your wedding venue into a fairy-tale paradise with our stunning floral designs and elegant décor.' },
    { icon: '🏛️', title: 'Baroque Theme Decor', desc: 'Opulent baroque-inspired designs featuring gilded accents, dramatic florals, and classical elegance.' },
    { icon: '🎂', title: 'Birthday Events', desc: 'Make birthdays magical with custom themed decorations, balloon artistry, and vibrant flower arrangements.' },
    { icon: '🏢', title: 'Corporate Events', desc: 'Professional and sophisticated event décor for conferences, galas, and corporate celebrations.' },
    { icon: '🛕', title: 'Mandap Decoration', desc: 'Sacred and beautiful mandap setups blending traditional motifs with contemporary floral artistry.' },
    { icon: '🌿', title: 'Floral Entry Gates', desc: 'Grand entrance arches adorned with cascading flowers to welcome your guests in style.' },
    { icon: '🎭', title: 'Stage Design', desc: 'Breathtaking stage backdrops with layered florals, lighting, and dramatic visual compositions.' },
    { icon: '✨', title: 'Custom Themes', desc: 'Bespoke décor themes tailored to your vision — from rustic charm to modern minimalist elegance.' },
]

// ============================================
// Wedding Package Data
// ============================================
const packages = [
    {
        tier: 'Silver',
        price: '₹25,000',
        tagline: 'Elegant Essentials',
        featured: false,
        features: [
            'Basic Mandap Decoration',
            'Entrance Gate Flowers',
            'Stage Backdrop',
            '50 Chair Decorations',
            'Bridal Bouquet',
            'Basic Lighting Setup'
        ]
    },
    {
        tier: 'Gold',
        price: '₹55,000',
        tagline: 'Premium Collection',
        featured: true,
        features: [
            'Premium Mandap with Florals',
            'Grand Entry Gate',
            'Designer Stage Backdrop',
            '150 Chair Decorations',
            'Bridal & Groom Accessories',
            'Full Venue Lighting',
            'Floral Centerpieces (20)',
            'Car Decoration'
        ]
    },
    {
        tier: 'Royal',
        price: '₹1,20,000',
        tagline: 'The Grand Experience',
        featured: false,
        features: [
            'Baroque-Themed Full Venue',
            'Multiple Entry Installations',
            'Cinematic Stage Design',
            'Unlimited Chair Décor',
            'Full Bridal Party Accessories',
            'Premium Lighting & Effects',
            'Drone Photography Flowers',
            'Reception & Ceremony Decor',
            'Dedicated Design Consultant',
            'Day-of Coordination'
        ]
    }
]

// ============================================
// Testimonials Data
// ============================================
const testimonials = [
    {
        name: 'Priya & Rahul Sharma',
        event: 'Wedding Ceremony',
        quote: 'OmKar Flowers turned our wedding into a dream come true. The baroque-themed mandap was absolutely breathtaking. Every guest was mesmerized!',
        rating: 5
    },
    {
        name: 'Anita Verma',
        event: 'Birthday Celebration',
        quote: 'The flower decoration for my daughter\'s birthday was beyond beautiful. The team was professional, creative, and delivered more than we expected.',
        rating: 5
    },
    {
        name: 'Rajesh Kumar',
        event: 'Corporate Gala',
        quote: 'Exceptional quality and attention to detail. The stage design and floral arrangements elevated our corporate event to a luxury experience.',
        rating: 5
    }
]

/**
 * Initialize service cards with 3D tilt effect
 */
export function initServiceCards() {
    const grid = document.getElementById('servicesGrid')
    if (!grid) return

    services.forEach(service => {
        const card = document.createElement('div')
        card.className = 'tilt-card'
        card.innerHTML = `
      <div class="card-icon">${service.icon}</div>
      <h3 class="card-title">${service.title}</h3>
      <p class="card-desc">${service.desc}</p>
    `

        // 3D Tilt effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            const centerX = rect.width / 2
            const centerY = rect.height / 2

            const rotateX = ((y - centerY) / centerY) * -10
            const rotateY = ((x - centerX) / centerX) * 10

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`

            // Spotlight effect position
            const percentX = (x / rect.width) * 100
            const percentY = (y / rect.height) * 100
            card.style.setProperty('--mouse-x', `${percentX}%`)
            card.style.setProperty('--mouse-y', `${percentY}%`)
        })

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
        })

        // Petal burst on hover
        card.addEventListener('mouseenter', () => {
            createPetalBurst(card)
        })

        grid.appendChild(card)
    })
}

/**
 * Create a burst of petal emojis on hover
 */
function createPetalBurst(parent) {
    const petals = ['🌸', '🌺', '🌹', '💮', '✿']
    for (let i = 0; i < 6; i++) {
        const petal = document.createElement('span')
        petal.textContent = petals[Math.floor(Math.random() * petals.length)]
        petal.style.cssText = `
      position: absolute;
      font-size: ${12 + Math.random() * 12}px;
      pointer-events: none;
      z-index: 10;
      top: 50%;
      left: 50%;
      opacity: 1;
      transition: all ${0.6 + Math.random() * 0.6}s ease-out;
    `
        parent.appendChild(petal)

        // Animate outward
        requestAnimationFrame(() => {
            const angle = (Math.PI * 2 / 6) * i
            const distance = 60 + Math.random() * 40
            petal.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${Math.random() * 360}deg)`
            petal.style.opacity = '0'
        })

        // Remove after animation
        setTimeout(() => petal.remove(), 1200)
    }
}

/**
 * Initialize wedding package cards
 */
export function initPackageCards() {
    const grid = document.getElementById('packagesGrid')
    if (!grid) return

    packages.forEach(pkg => {
        const card = document.createElement('div')
        card.className = `pricing-card ${pkg.featured ? 'featured' : ''}`
        card.innerHTML = `
      <div class="mb-2">
        <span class="text-sm uppercase tracking-widest ${pkg.featured ? 'text-gold' : 'text-floral'} font-semibold">${pkg.tagline}</span>
      </div>
      <h3 class="font-display text-2xl font-bold mb-1 ${pkg.featured ? 'text-gold' : ''}">${pkg.tier}</h3>
      <p class="text-3xl font-display font-bold ${pkg.featured ? 'text-cream' : 'text-luxury dark:text-cream'} mb-6">${pkg.price}<span class="text-sm font-body font-normal opacity-60"> onwards</span></p>
      <ul class="text-left space-y-3 mb-8">
        ${pkg.features.map(f => `
          <li class="flex items-start gap-2 text-sm ${pkg.featured ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}">
            <span class="text-gold mt-0.5">✦</span>
            <span>${f}</span>
          </li>
        `).join('')}
      </ul>
      <a href="https://wa.me/918709783627?text=Hi! I'm interested in the ${pkg.tier} wedding package." target="_blank" class="cta-btn w-full text-center block ${pkg.featured ? '!bg-gold !text-luxury' : ''}">
        Book Now
      </a>
    `
        grid.appendChild(card)
    })
}

/**
 * Initialize testimonial cards
 */
export function initTestimonials() {
    const grid = document.getElementById('testimonialsGrid')
    if (!grid) return

    testimonials.forEach(t => {
        const card = document.createElement('div')
        card.className = 'testimonial-card'
        card.innerHTML = `
      <div class="flex justify-center mb-4">
        ${Array(t.rating).fill('⭐').join('')}
      </div>
      <p class="testimonial-quote">"${t.quote}"</p>
      <div class="gold-line"></div>
      <p class="font-display font-bold text-luxury dark:text-cream">${t.name}</p>
      <p class="text-sm text-gold">${t.event}</p>
    `
        grid.appendChild(card)
    })
}
