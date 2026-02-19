/**
 * Animations Module — GSAP + ScrollTrigger
 * 
 * Handles all scroll-based and timeline animations:
 * - Hero text reveal timeline
 * - ScrollTrigger section reveals (fade-up, fade-left, fade-right)
 * - Scroll-triggered flower bloom SVG animation
 * - Parallax depth effects
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

/**
 * Initialize all GSAP animations
 */
export function initAnimations() {
    initHeroTimeline()
    initScrollAnimations()
    initParallax()
}

/**
 * Hero section text reveal timeline
 * Uses staggered fade-in-up for each element
 */
function initHeroTimeline() {
    const tl = gsap.timeline({
        delay: 2.2, // Wait for page loader
        defaults: { ease: 'power3.out' }
    })

    tl.to('#heroSub', {
        opacity: 1,
        y: 0,
        duration: 1,
        from: { y: 30 }
    })
        .to('#heroTitle', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            from: { y: 50 }
        }, '-=0.6')
        .to('#heroDesc', {
            opacity: 1,
            y: 0,
            duration: 1,
            from: { y: 30 }
        }, '-=0.7')
        .to('#heroCta', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            from: { y: 20 }
        }, '-=0.5')
}

/**
 * ScrollTrigger-based section animations
 * Elements with data-animate attribute get animated on scroll
 */
function initScrollAnimations() {
    // Fade Up animations
    const fadeUpElements = document.querySelectorAll('[data-animate="fade-up"]')
    fadeUpElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse',
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
    })

    // Fade Right animations
    const fadeRightElements = document.querySelectorAll('[data-animate="fade-right"]')
    fadeRightElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse',
            },
            x: -80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
    })

    // Fade Left animations
    const fadeLeftElements = document.querySelectorAll('[data-animate="fade-left"]')
    fadeLeftElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                end: 'top 50%',
                toggleActions: 'play none none reverse',
            },
            x: 80,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
    })

    // Stagger animations for grid items
    animateGridItems('#servicesGrid .tilt-card', 'top 85%')
    animateGridItems('#packagesGrid .pricing-card', 'top 85%')
    animateGridItems('#testimonialsGrid .testimonial-card', 'top 85%')
    animateGridItems('#instaGrid .insta-item', 'top 90%')
}

/**
 * Animate grid children with staggered reveal
 */
function animateGridItems(selector, start) {
    const items = document.querySelectorAll(selector)
    if (items.length === 0) return

    gsap.from(items, {
        scrollTrigger: {
            trigger: items[0].parentElement,
            start: start,
            toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    })
}

/**
 * Parallax depth effects on scroll
 */
function initParallax() {
    // Hero parallax — content moves up while canvas stays
    const heroContent = document.querySelector('.hero-content')
    if (heroContent) {
        gsap.to(heroContent, {
            scrollTrigger: {
                trigger: '#home',
                start: 'top top',
                end: 'bottom top',
                scrub: 1,
            },
            y: -150,
            opacity: 0,
        })
    }

    // Gallery images parallax
    const galleryItems = document.querySelectorAll('.masonry-item img')
    galleryItems.forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
            },
            y: -30,
        })
    })
}
