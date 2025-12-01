// Main JavaScript file for Kenya Travel Guide website
// Contains: slideshow and lightbox functionality

// ============================================================================
// Slideshow Functionality (Gallery Page)
// Optimized slideshow - only loads visible and adjacent images
// ============================================================================
(function() {
    // Only initialize if slideshow container exists (gallery page)
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (!slideshowContainer) return;
    
    let currentSlide = 0;
    let slideInterval = null;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return; // Exit if no slides
    
    // Preload next and previous images
    function preloadAdjacentImages(index) {
        const nextIndex = (index + 1) % totalSlides;
        const prevIndex = (index - 1 + totalSlides) % totalSlides;
        
        [nextIndex, prevIndex].forEach(i => {
            const slide = slides[i];
            if (slide) {
                const img = slide.querySelector('img');
                if (img && !img.complete) {
                    const preloadImg = new Image();
                    preloadImg.src = img.src;
                }
            }
        });
    }
    
    function showSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        
        requestAnimationFrame(() => {
            slides.forEach(slide => slide.classList.remove('active'));
            if (slides[index]) {
                slides[index].classList.add('active');
                preloadAdjacentImages(index);
            }
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }
    
    // Initialize
    showSlide(0);
    
    // Start auto-advance after page load
    window.addEventListener('load', () => {
        slideInterval = setInterval(nextSlide, 3000);
    });
    
    // Pause on hover
    slideshowContainer.addEventListener('mouseenter', () => {
        if (slideInterval) clearInterval(slideInterval);
    });
    
    slideshowContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 2500);
    });
})();

// ============================================================================
// Lightbox Functionality (Gallery Page)
// Optimized lightbox with performance improvements
// ============================================================================
(function() {
    // Only initialize if lightbox exists (gallery page)
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    if (!galleryItems.length || !lightboxImage || !lightboxCaption || 
        !lightboxClose || !lightboxPrev || !lightboxNext) return;
    
    // Cache image data once
    const imageData = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        return {
            src: img.src,
            alt: img.alt || ''
        };
    });
    
    let currentImageIndex = 0;
    let isTransitioning = false;
    
    // Throttle function for smooth navigation
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Preload adjacent images
    function preloadImage(src) {
        const img = new Image();
        img.src = src;
    }
    
    function updateLightboxImage() {
        if (isTransitioning || !imageData[currentImageIndex]) return;
        
        isTransitioning = true;
        
        // Fade out current image
        lightboxImage.style.opacity = '0';
        
        // Use requestAnimationFrame for smooth transition
        requestAnimationFrame(() => {
            lightboxImage.src = imageData[currentImageIndex].src;
            lightboxImage.alt = imageData[currentImageIndex].alt;
            lightboxCaption.textContent = imageData[currentImageIndex].alt;
            
            // Preload next and previous images
            const nextIndex = (currentImageIndex + 1) % imageData.length;
            const prevIndex = (currentImageIndex - 1 + imageData.length) % imageData.length;
            preloadImage(imageData[nextIndex].src);
            preloadImage(imageData[prevIndex].src);
            
            // Fade in new image
            lightboxImage.onload = () => {
                requestAnimationFrame(() => {
                    lightboxImage.style.opacity = '1';
                    isTransitioning = false;
                });
            };
        });
    }
    
    function openLightbox(index) {
        if (index < 0 || index >= imageData.length) return;
        
        currentImageIndex = index;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Preload adjacent images
        const nextIndex = (index + 1) % imageData.length;
        const prevIndex = (index - 1 + imageData.length) % imageData.length;
        preloadImage(imageData[nextIndex].src);
        preloadImage(imageData[prevIndex].src);
        
        updateLightboxImage();
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        isTransitioning = false;
    }
    
    const showPreviousImage = throttle(() => {
        if (isTransitioning) return;
        currentImageIndex = (currentImageIndex - 1 + imageData.length) % imageData.length;
        updateLightboxImage();
    }, 300);
    
    const showNextImage = throttle(() => {
        if (isTransitioning) return;
        currentImageIndex = (currentImageIndex + 1) % imageData.length;
        updateLightboxImage();
    }, 300);
    
    // Event listeners
    const photoGallery = document.getElementById('photo-gallery');
    if (photoGallery) {
        photoGallery.addEventListener('click', (e) => {
            const item = e.target.closest('.gallery-item');
            if (item) {
                const index = parseInt(item.getAttribute('data-index'), 10);
                if (!isNaN(index)) {
                    openLightbox(index);
                }
            }
        });
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPreviousImage();
    });
    
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });
    
    // Keyboard navigation with debouncing
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            showPreviousImage();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            showNextImage();
        }
    });
})();

