// ================================================
// Cafe Adam - Gallery & Lightbox JavaScript
// ================================================

document.addEventListener('DOMContentLoaded', () => {
    initGallery();
});

// ================================================
// Gallery Initialization
// ================================================
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');

    // Add click event to each gallery item
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(item, index);
        });

        // Add keyboard navigation
        item.setAttribute('tabindex', '0');
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                openLightbox(item, index);
            }
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // Navigation arrows
    if (lightbox) {
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;

            if (e.key === 'ArrowRight') {
                navigateGallery(1);
            } else if (e.key === 'ArrowLeft') {
                navigateGallery(-1);
            }
        });
    }

    // Open lightbox function
    function openLightbox(item, index) {
        const img = item.querySelector('img');
        const caption = item.querySelector('.gallery-overlay h4');

        if (lightboxImg && img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxImg.dataset.index = index;
        }

        if (lightboxCaption && caption) {
            lightboxCaption.textContent = caption.textContent;
        }

        if (lightbox) {
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Close lightbox function
    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Navigate gallery function
    function navigateGallery(direction) {
        const currentIndex = parseInt(lightboxImg.dataset.index || 0);
        const totalItems = galleryItems.length;
        let newIndex = currentIndex + direction;

        // Wrap around
        if (newIndex < 0) {
            newIndex = totalItems - 1;
        } else if (newIndex >= totalItems) {
            newIndex = 0;
        }

        const newItem = galleryItems[newIndex];
        const img = newItem.querySelector('img');
        const caption = newItem.querySelector('.gallery-overlay h4');

        if (lightboxImg && img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxImg.dataset.index = newIndex;
        }

        if (lightboxCaption && caption) {
            lightboxCaption.textContent = caption.textContent;
        }
    }
}

// ================================================
// Gallery Filtering (Optional Enhancement)
// ================================================
function initGalleryFiltering() {
    const filterButtons = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter items
            galleryItems.forEach(item => {
                const category = item.dataset.category;

                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ================================================
// Lazy Loading Images
// ================================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    }
}

// Initialize lazy loading
initLazyLoading();

// ================================================
// Gallery Image Preloading
// ================================================
function preloadGalleryImages() {
    const galleryImages = document.querySelectorAll('.gallery-item img');
    const imageUrls = Array.from(galleryImages).map(img => img.src);

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Preload images after page load
window.addEventListener('load', () => {
    setTimeout(preloadGalleryImages, 1000);
});

// ================================================
// Touch Swipe Support for Lightbox
// ================================================
function initTouchSwipe() {
    const lightbox = document.getElementById('lightbox');
    let touchStartX = 0;
    let touchEndX = 0;

    if (!lightbox) return;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
                document.dispatchEvent(event);
            } else {
                // Swipe right - previous image
                const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
                document.dispatchEvent(event);
            }
        }
    }
}

// Initialize touch swipe
initTouchSwipe();

// ================================================
// Gallery Animation on Scroll
// ================================================
function animateGalleryOnScroll() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.95)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize gallery animation
animateGalleryOnScroll();

// ================================================
// Image Error Handling
// ================================================
function initImageErrorHandling() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Failed to load image:', this.src);
            // Optionally set a placeholder image
            // this.src = 'images/placeholder.jpg';
        });
    });
}

// Initialize error handling
initImageErrorHandling();

console.log('%c📸 Gallery initialized successfully', 'color: #8B4513; font-weight: bold;');
