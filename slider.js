// ============================================
// ARKA Power TECH - Slider/Carousel JavaScript
// Professional Sliders for Hero, Testimonials, Projects
// Version: 2.0 | Complete & Optimized
// ============================================

// ============================================
// Wait for DOM to be fully loaded
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // Initialize all sliders
    initHeroSlider();
    initTestimonialSlider();
    initProjectSlider();
    initPartnerSlider();
    initGallerySlider();
    
    console.log('ARKA Power TECH - Sliders initialized successfully');
});

// ============================================
// Hero Slider - Main Banner Slider
// ============================================
function initHeroSlider() {
    const heroSlider = document.querySelector('.hero-slider');
    if (!heroSlider) return;
    
    let currentSlide = 0;
    let autoSlideInterval;
    const slides = heroSlider.querySelectorAll('.hero-slide');
    const prevBtn = heroSlider.querySelector('.hero-prev');
    const nextBtn = heroSlider.querySelector('.hero-next');
    const dotsContainer = heroSlider.querySelector('.hero-dots');
    
    if (slides.length === 0) return;
    
    // Create dots if they don't exist
    if (dotsContainer && slides.length > 1) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('hero-dot');
            dot.setAttribute('data-index', index);
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dotsContainer.appendChild(dot);
        });
    }
    
    const dots = document.querySelectorAll('.hero-dot');
    
    function showSlide(index) {
        // Normalize index
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.display = 'none';
        });
        
        // Show current slide
        slides[index].style.display = 'block';
        setTimeout(() => {
            slides[index].classList.add('active');
        }, 10);
        
        // Update dots
        if (dots.length) {
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
        showSlide(currentSlide - 1);
    }
    
    function startAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    }
    
    // Event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }
    
    if (dots.length) {
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                showSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });
    }
    
    // Pause on hover
    heroSlider.addEventListener('mouseenter', stopAutoSlide);
    heroSlider.addEventListener('mouseleave', startAutoSlide);
    
    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    heroSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
    });
    
    heroSlider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
            nextSlide();
        } else if (touchEndX - touchStartX > 50) {
            prevSlide();
        }
        startAutoSlide();
    });
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (heroSlider.matches(':hover')) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopAutoSlide();
                startAutoSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopAutoSlide();
                startAutoSlide();
            }
        }
    });
    
    // Start slider
    showSlide(0);
    startAutoSlide();
}

// ============================================
// Testimonial Slider
// ============================================
function initTestimonialSlider() {
    const sliderContainer = document.querySelector('.testimonial-slider');
    if (!sliderContainer) return;
    
    let currentIndex = 0;
    let autoSlideInterval;
    const slides = sliderContainer.querySelectorAll('.testimonial-item, .testimonial-slide');
    const prevBtn = sliderContainer.querySelector('.testimonial-prev, .prev-testimonial');
    const nextBtn = sliderContainer.querySelector('.testimonial-next, .next-testimonial');
    const dotsContainer = sliderContainer.querySelector('.testimonial-dots');
    
    if (slides.length === 0) return;
    
    // Create dots if they don't exist
    if (dotsContainer && slides.length > 1) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('testimonial-dot');
            dot.setAttribute('data-index', index);
            dot.setAttribute('aria-label', `View testimonial ${index + 1}`);
            dotsContainer.appendChild(dot);
        });
    }
    
    const dots = document.querySelectorAll('.testimonial-dot');
    
    function showTestimonial(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
            slide.classList.toggle('active', i === index);
        });
        
        if (dots.length) {
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
        
        currentIndex = index;
        
        // Add fade animation
        slides[index].style.animation = 'fadeIn 0.5s ease';
        setTimeout(() => {
            if (slides[index]) slides[index].style.animation = '';
        }, 500);
    }
    
    function nextTestimonial() {
        showTestimonial(currentIndex + 1);
    }
    
    function prevTestimonial() {
        showTestimonial(currentIndex - 1);
    }
    
    function startAutoSlide() {
        if (slides.length > 1) {
            if (autoSlideInterval) clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(nextTestimonial, 6000);
        }
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevTestimonial();
        stopAutoSlide();
        startAutoSlide();
    });
    
    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextTestimonial();
        stopAutoSlide();
        startAutoSlide();
    });
    
    if (dots.length) {
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                showTestimonial(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });
    }
    
    // Pause on hover
    sliderContainer.addEventListener('mouseenter', stopAutoSlide);
    sliderContainer.addEventListener('mouseleave', startAutoSlide);
    
    showTestimonial(0);
    startAutoSlide();
}

// ============================================
// Project Slider / Gallery
// ============================================
function initProjectSlider() {
    const sliderContainer = document.querySelector('.projects-slider, .project-gallery');
    if (!sliderContainer) return;
    
    let currentIndex = 0;
    const slides = sliderContainer.querySelectorAll('.project-slide, .gallery-item');
    const prevBtn = sliderContainer.querySelector('.project-prev, .gallery-prev');
    const nextBtn = sliderContainer.querySelector('.project-next, .gallery-next');
    
    if (slides.length === 0) return;
    
    function showProject(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'flex' : 'none';
        });
        
        currentIndex = index;
    }
    
    function nextProject() {
        showProject(currentIndex + 1);
    }
    
    function prevProject() {
        showProject(currentIndex - 1);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevProject);
    if (nextBtn) nextBtn.addEventListener('click', nextProject);
    
    // Auto slide for project gallery
    let autoSlide = setInterval(nextProject, 5000);
    
    sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
    sliderContainer.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextProject, 5000);
    });
    
    showProject(0);
}

// ============================================
// Partner / Brand Slider
// ============================================
function initPartnerSlider() {
    const sliderContainer = document.querySelector('.partner-slider, .brand-slider');
    if (!sliderContainer) return;
    
    const slides = sliderContainer.querySelectorAll('.partner-item, .brand-item');
    if (slides.length <= 3) return;
    
    let currentIndex = 0;
    let visibleCount = getVisibleCount();
    
    function getVisibleCount() {
        if (window.innerWidth >= 1024) return 4;
        if (window.innerWidth >= 768) return 3;
        return 2;
    }
    
    function showPartnerSlide(index) {
        const maxIndex = slides.length - visibleCount;
        if (index < 0) index = 0;
        if (index > maxIndex) index = maxIndex;
        
        slides.forEach((slide, i) => {
            if (i >= index && i < index + visibleCount) {
                slide.style.display = 'flex';
            } else {
                slide.style.display = 'none';
            }
        });
        
        currentIndex = index;
    }
    
    function nextPartner() {
        showPartnerSlide(currentIndex + 1);
    }
    
    function prevPartner() {
        showPartnerSlide(currentIndex - 1);
    }
    
    // Update on window resize
    window.addEventListener('resize', () => {
        visibleCount = getVisibleCount();
        showPartnerSlide(currentIndex);
    });
    
    // Auto slide
    let autoSlide = setInterval(nextPartner, 4000);
    
    sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlide));
    sliderContainer.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextPartner, 4000);
    });
    
    showPartnerSlide(0);
}

// ============================================
// Gallery Slider with Thumbnails
// ============================================
function initGallerySlider() {
    const galleryContainer = document.querySelector('.gallery-slider');
    if (!galleryContainer) return;
    
    const mainSlider = galleryContainer.querySelector('.gallery-main');
    const thumbnails = galleryContainer.querySelectorAll('.gallery-thumb');
    const prevBtn = galleryContainer.querySelector('.gallery-prev');
    const nextBtn = galleryContainer.querySelector('.gallery-next');
    
    if (!mainSlider) return;
    
    const slides = mainSlider.querySelectorAll('.gallery-slide');
    let currentIndex = 0;
    
    function showGallerySlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
        });
        
        // Update thumbnails
        if (thumbnails.length) {
            thumbnails.forEach((thumb, i) => {
                thumb.classList.toggle('active', i === index);
            });
        }
        
        currentIndex = index;
    }
    
    function nextGallerySlide() {
        showGallerySlide(currentIndex + 1);
    }
    
    function prevGallerySlide() {
        showGallerySlide(currentIndex - 1);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevGallerySlide);
    if (nextBtn) nextBtn.addEventListener('click', nextGallerySlide);
    
    if (thumbnails.length) {
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                showGallerySlide(index);
            });
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (galleryContainer.matches(':hover')) {
            if (e.key === 'ArrowLeft') {
                prevGallerySlide();
            } else if (e.key === 'ArrowRight') {
                nextGallerySlide();
            }
        }
    });
    
    showGallerySlide(0);
}

// ============================================
// Auto-scroll Horizontal Gallery
// ============================================
function initAutoScrollGallery() {
    const gallery = document.querySelector('.horizontal-gallery, .auto-scroll-gallery');
    if (!gallery) return;
    
    let isScrolling = true;
    let scrollInterval;
    const scrollSpeed = 2;
    
    function startAutoScroll() {
        scrollInterval = setInterval(() => {
            if (gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth) {
                gallery.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                gallery.scrollBy({ left: 300, behavior: 'smooth' });
            }
        }, 4000);
    }
    
    function stopAutoScroll() {
        clearInterval(scrollInterval);
    }
    
    startAutoScroll();
    
    gallery.addEventListener('mouseenter', stopAutoScroll);
    gallery.addEventListener('mouseleave', startAutoScroll);
}

// ============================================
// Progress Bar for Sliders
// ============================================
function initSliderProgress() {
    const sliders = document.querySelectorAll('.slider-with-progress');
    
    sliders.forEach(slider => {
        const progressBar = slider.querySelector('.slider-progress');
        if (!progressBar) return;
        
        let currentSlide = 0;
        const totalSlides = slider.querySelectorAll('.slide').length;
        
        function updateProgress() {
            const progress = ((currentSlide + 1) / totalSlides) * 100;
            progressBar.style.width = `${progress}%`;
        }
        
        // Observe slide changes
        const observer = new MutationObserver(() => {
            updateProgress();
        });
        
        observer.observe(slider, { attributes: true, subtree: true });
        updateProgress();
    });
}

// ============================================
// Helper Functions
// ============================================

// Add fade animation to slides
function addSlideAnimation(slide, animationType = 'fade') {
    const animations = {
        fade: 'fadeIn 0.5s ease',
        slide: 'slideIn 0.5s ease',
        zoom: 'zoomIn 0.5s ease'
    };
    
    slide.style.animation = animations[animationType] || animations.fade;
    setTimeout(() => {
        slide.style.animation = '';
    }, 500);
}

// Initialize all sliders after page load
window.addEventListener('load', function() {
    initAutoScrollGallery();
    initSliderProgress();
});

// Export slider functions for use in other files
window.ARKASliders = {
    initHeroSlider,
    initTestimonialSlider,
    initProjectSlider,
    initPartnerSlider,
    initGallerySlider,
    initAutoScrollGallery
};