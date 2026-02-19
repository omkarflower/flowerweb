/**
 * Gallery Module
 * 
 * Manages the masonry gallery grid and lightbox with:
 * - Dynamic image grid generation
 * - Click-to-open lightbox with fade + scale
 * - Backdrop blur
 * - Keyboard navigation (Esc to close)
 */

// Gallery image data — using high-quality Unsplash images
const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80', alt: 'Wedding flower arrangement', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1561128290-005859b3fd88?w=400&q=80', alt: 'Stage decoration', h: 'short' },
    { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&q=80', alt: 'Wedding venue', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', alt: 'Rose bouquet', h: 'short' },
    { src: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=400&q=80', alt: 'Baroque theme', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400&q=80', alt: 'Floral entry gate', h: 'short' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80', alt: 'Wedding ceremony', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=400&q=80', alt: 'Event decoration', h: 'short' },
    { src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=400&q=80', alt: 'Mandap decoration', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1464699908537-0954e50791ee?w=400&q=80', alt: 'Flower arrangement', h: 'short' },
    { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&q=80', alt: 'Grand celebration', h: 'tall' },
    { src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=400&q=80', alt: 'Floral centerpiece', h: 'short' },
]

/**
 * Initialize the gallery and lightbox
 */
export function initGallery() {
    const grid = document.getElementById('galleryGrid')
    const lightbox = document.getElementById('lightbox')
    const lightboxImg = document.getElementById('lightboxImg')
    const lightboxClose = document.getElementById('lightboxClose')

    if (!grid) return

    // Render gallery items
    galleryImages.forEach((img, i) => {
        const item = document.createElement('div')
        item.className = 'masonry-item'
        item.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      <div class="masonry-overlay">
        <p class="text-white font-display text-sm">${img.alt}</p>
      </div>
    `
        item.addEventListener('click', () => openLightbox(img.src.replace('w=400', 'w=1200'), img.alt))
        grid.appendChild(item)
    })

    // Lightbox controls
    function openLightbox(src, alt) {
        lightboxImg.src = src
        lightboxImg.alt = alt
        lightbox.classList.add('active')
        document.body.style.overflow = 'hidden'
    }

    function closeLightbox() {
        lightbox.classList.remove('active')
        document.body.style.overflow = ''
        setTimeout(() => { lightboxImg.src = '' }, 400)
    }

    lightboxClose.addEventListener('click', closeLightbox)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox()
    })
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox()
    })
}

/**
 * Initialize Instagram preview grid
 */
export function initInstagram() {
    const grid = document.getElementById('instaGrid')
    if (!grid) return

    // Reuse gallery images for Instagram preview
    const instaImages = galleryImages.slice(0, 6)
    instaImages.forEach(img => {
        const item = document.createElement('div')
        item.className = 'insta-item'
        item.innerHTML = `
      <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      <div class="insta-overlay">
        <span class="text-white text-2xl">♥</span>
      </div>
    `
        grid.appendChild(item)
    })
}
