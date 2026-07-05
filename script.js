// Interactivité du header, du carrousel du hero, du carrousel d'événements et de la carte interactive
const mapColors = ['#dc2626', '#7c3aed', '#2563eb', '#f97316'];

function createPinIcon(color) {
    return L.divIcon({
        html: `<span style="display:block;width:18px;height:18px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,.35);"></span>`,
        className: '',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-list a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            console.log('Navigation vers:', target);
        });
    });

    // Application button
    const appButton = document.querySelector('.app-button');
    if (appButton) {
        appButton.addEventListener('click', function() {
            console.log('Application button clicked');
        });
    }

    // Language selector
    const languageSelector = document.querySelector('.language-selector');
    if (languageSelector) {
        languageSelector.addEventListener('click', function() {
            console.log('Language selector clicked');
        });
    }

    // Hero carousel pagination
    const hero = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');
    const indicator = document.querySelector('.carousel-indicator');

    if (hero && heroBg && indicator) {
        const slideImages = hero.getAttribute('data-slide-images');
        const slides = slideImages ? slideImages.split(',').map(src => src.trim()).filter(Boolean) : ['images/img1.png'];

        slides.forEach((src, index) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
            dot.type = 'button';
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Afficher la diapositive ${index + 1}`);
            dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
            dot.dataset.index = index;
            dot.addEventListener('click', function() {
                const currentIndex = Number(this.dataset.index);
                heroBg.src = slides[currentIndex];
                heroBg.alt = `Background ${currentIndex + 1}`;

                document.querySelectorAll('.carousel-dot').forEach((item, itemIndex) => {
                    const isActive = itemIndex === currentIndex;
                    item.classList.toggle('active', isActive);
                    item.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });
            });
            indicator.appendChild(dot);
        });
    }

    // Events carousel scroll button
    const eventsCarousel = document.getElementById('eventsCarousel');
    const eventsScrollBtn = document.querySelector('.events-scroll-btn');

    if (eventsCarousel && eventsScrollBtn) {
        eventsScrollBtn.addEventListener('click', function() {
            const cardWidth = eventsCarousel.querySelector('.event-card').offsetWidth + 20;
            eventsCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
    }

    // Global ripple effect for buttons and button-like elements
    document.addEventListener('click', function(event) {
        const trigger = event.target.closest('button, .btn, .hero-btn, .store-btn, .event-link, .social-links a, .map-floating-btn, .favorite-btn, .arrow-btn, .events-scroll-btn, .app-button, .faq-question');

        if (!trigger) {
            return;
        }

        const rect = trigger.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height) * 1.4;
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        trigger.appendChild(ripple);
        ripple.addEventListener('animationend', function() {
            ripple.remove();
        }, { once: true });
    });

    // Scroll reveal for cards and FAQ items
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window && revealElements.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach((element) => observer.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add('visible'));
    }

    // FAQ accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const button = item.querySelector('.faq-question');

        if (button) {
            button.addEventListener('click', function() {
                const isOpen = item.classList.contains('open');

                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('open');
                    const otherButton = otherItem.querySelector('.faq-question');
                    if (otherButton) {
                        otherButton.setAttribute('aria-expanded', 'false');
                    }
                });

                if (!isOpen) {
                    item.classList.add('open');
                    button.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });

    // Interactive map
    const mapContainer = document.getElementById('map');
    if (mapContainer && typeof L !== 'undefined') {
        const map = L.map('map', { zoomControl: true }).setView([6.3703, 2.3912], 14);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '© OpenStreetMap contributors © CARTO',
            maxZoom: 19
        }).addTo(map);

        const places = [
            { name: 'Cadjehoun', coords: [6.3585, 2.3900], color: mapColors[0] },
            { name: 'Haie Vive', coords: [6.3500, 2.4100], color: mapColors[1] },
            { name: 'Djomé Hountin', coords: [6.3800, 2.3950], color: mapColors[2] },
            { name: 'Gbégamey', coords: [6.3600, 2.4300], color: mapColors[3] },
            { name: 'Plateau', coords: [6.3650, 2.4300], color: mapColors[0] }
        ];

        places.forEach((place, index) => {
            const marker = L.marker(place.coords, { icon: createPinIcon(place.color) }).addTo(map);
            marker.bindPopup(`<strong>${place.name}</strong>`);
        });

        const userMarker = L.circleMarker([6.3703, 2.3912], {
            radius: 10,
            color: '#38bdf8',
            fillColor: '#38bdf8',
            fillOpacity: 0.8,
            weight: 3
        }).addTo(map);

        const geoButton = document.createElement('button');
        geoButton.className = 'leaflet-control-geolocate';
        geoButton.innerHTML = '📍';
        geoButton.title = 'Localiser ma position';
        geoButton.onclick = function() {
            if (!navigator.geolocation) {
                alert('La géolocalisation n’est pas disponible sur ce navigateur.');
                return;
            }

            navigator.geolocation.getCurrentPosition(function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                const userCoords = [lat, lng];
                map.setView(userCoords, 15);
                userMarker.setLatLng(userCoords);
                userMarker.setStyle({ color: '#38bdf8', fillColor: '#38bdf8' });
                L.circle(userCoords, {
                    radius: 80,
                    color: '#38bdf8',
                    fillColor: '#38bdf8',
                    fillOpacity: 0.15,
                    weight: 1
                }).addTo(map);
            }, function() {
                alert('Impossible de récupérer votre position.');
            });
        };

        const geolocateControl = L.control({ position: 'topright' });
        geolocateControl.onAdd = function() {
            const div = L.DomUtil.create('div', 'leaflet-bar');
            div.appendChild(geoButton);
            return div;
        };
        geolocateControl.addTo(map);

        setTimeout(function() {
            map.invalidateSize();
        }, 200);
    }

    // ===== SCROLL DETECTION & NAVBAR =====
    let scrollTimeout;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        
        scrollTimeout = requestAnimationFrame(() => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    });

    // ===== SCROLL-TO-TOP BUTTON =====
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== EVENTS CAROUSEL CONTROL =====
    const carousel = document.querySelector('.events-carousel-track');
    const scrollBtn = document.querySelector('.events-scroll-btn');

    if (scrollBtn && carousel) {
        scrollBtn.addEventListener('click', () => {
            carousel.style.animationPlayState = 'paused';
            
            // Scroll right
            const wrapper = document.querySelector('.events-carousel-wrapper');
            wrapper.scrollBy({ left: 250, behavior: 'smooth' });
            
            // Resume after 3 seconds of inactivity
            setTimeout(() => {
                carousel.style.animationPlayState = 'running';
            }, 3000);
        });
    }

    // ===== HERO TITLE ANIMATION =====
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 100);
    }

    // ===== PARALLAX EFFECT =====
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        const heroBg = document.querySelector('.hero-bg');
        
        if (hero && heroBg) {
            const scrolled = window.scrollY * 0.5;
            heroBg.style.transform = `translateY(${scrolled}px)`;
        }
    });

    // ===== BUTTON CURSOR LIGHT EFFECT =====
    document.querySelectorAll('button, .btn, a.btn').forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const gradient = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)`;
            button.style.backgroundImage = gradient;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.backgroundImage = 'none';
        });
    });
});
