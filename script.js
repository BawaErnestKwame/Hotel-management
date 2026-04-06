// script.js - LuxeStay Hotel Landing Page

// Room Data
const rooms = [
    {
        id: 1,
        name: "Deluxe King Room",
        description: "Spacious room with king-size bed, city view, and luxury amenities",
        price: 299,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&h=350&fit=crop",
        features: ["King Bed", "City View", "Free WiFi", "Mini Bar"]
    },
    {
        id: 2,
        name: "Executive Suite",
        description: "Elegant suite with separate living area and premium services",
        price: 499,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=350&fit=crop",
        features: ["King Bed", "Living Area", "Jacuzzi", "Butler Service"]
    },
    {
        id: 3,
        name: "Family Room",
        description: "Perfect for families with two queen beds and kids amenities",
        price: 399,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500&h=350&fit=crop",
        features: ["2 Queen Beds", "Family View", "Play Area", "Free Breakfast"]
    },
    {
        id: 4,
        name: "Presidential Suite",
        description: "Ultimate luxury with panoramic views and exclusive access",
        price: 999,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=350&fit=crop",
        features: ["Master Bedroom", "Private Pool", "Home Theater", "Personal Chef"]
    }
];

// Testimonials Data
const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Business Traveler",
        text: "Absolutely incredible experience! The staff went above and beyond to make my stay memorable. The room was stunning and the amenities were top-notch.",
        image: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Tourist",
        text: "Best hotel I've ever stayed at. The attention to detail is remarkable. The infinity pool offers breathtaking views, and the spa services are world-class.",
        image: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Honeymoon Couple",
        text: "We chose LuxeStay for our honeymoon and it exceeded all expectations. Romantic atmosphere, exceptional service, and unforgettable memories.",
        image: "https://randomuser.me/api/portraits/women/3.jpg"
    }
];

// Render Rooms
function renderRooms() {
    const roomsGrid = document.getElementById('roomsGrid');
    if (!roomsGrid) return;
    
    roomsGrid.innerHTML = rooms.map(room => `
        <div class="room-card">
            <div class="room-image">
                <img src="${room.image}" alt="${room.name}">
                <div class="room-price">$${room.price}/night</div>
            </div>
            <div class="room-info">
                <h3>${room.name}</h3>
                <p>${room.description}</p>
                <div class="room-features">
                    ${room.features.map(feature => `<span><i class="fas fa-check"></i> ${feature}</span>`).join('')}
                </div>
                <button class="btn-primary book-room-btn" data-room="${room.name}" data-price="${room.price}">Book Now</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to book buttons
    document.querySelectorAll('.book-room-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const roomName = btn.getAttribute('data-room');
            const roomPrice = btn.getAttribute('data-price');
            alert(`Thank you for your interest in ${roomName}!\n\nOur reservation team will contact you shortly to confirm your booking.\nPrice: $${roomPrice}/night`);
        });
    });
}

// Render Testimonials
function renderTestimonials() {
    const slider = document.getElementById('testimonialsSlider');
    if (!slider) return;
    
    slider.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card">
            <i class="fas fa-quote-left"></i>
            <p>"${testimonial.text}"</p>
            <div class="testimonial-author">
                <h4>${testimonial.name}</h4>
                <p>${testimonial.role}</p>
            </div>
        </div>
    `).join('');
}

// Set minimum dates for booking form
function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = today;
        checkinInput.value = today;
    }
    
    if (checkoutInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        checkoutInput.min = tomorrow.toISOString().split('T')[0];
        checkoutInput.value = tomorrow.toISOString().split('T')[0];
    }
}

// Handle availability form submission
function handleAvailabilityForm() {
    const form = document.getElementById('availabilityForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;
        
        if (checkin && checkout) {
            alert(`Availability Check:\n\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}\n\nWe have rooms available for your selected dates! Our team will contact you shortly to confirm your reservation.`);
        } else {
            alert('Please select check-in and check-out dates.');
        }
    });
}

// Handle contact form submission
function handleContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('input[placeholder="Your Name"]').value;
        const email = form.querySelector('input[placeholder="Your Email"]').value;
        const message = form.querySelector('textarea').value;
        
        if (name && email && message) {
            alert(`Thank you ${name} for contacting us!\n\nWe have received your message and will respond within 24 hours.\n\nReference: We'll contact you at ${email}`);
            form.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Handle newsletter subscription
function handleNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input').value;
        
        if (email) {
            alert(`Thank you for subscribing to our newsletter!\n\nYou'll receive exclusive offers at ${email}`);
            form.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Smooth scrolling for navigation
function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link, .btn-primary, .btn-outline');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update active nav link
                    document.querySelectorAll('.nav-link').forEach(nav => {
                        nav.classList.remove('active');
                    });
                    if (link.classList.contains('nav-link')) {
                        link.classList.add('active');
                    }
                }
            }
        });
    });
}

// Active nav link on scroll
function setActiveNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '80px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.background = 'white';
            navMenu.style.padding = '2rem';
            navMenu.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        });
    }
}

// Gallery lightbox functionality
function setupGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img').src;
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0,0,0,0.9)';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.zIndex = '2000';
            modal.style.cursor = 'pointer';
            
            const imgElement = document.createElement('img');
            imgElement.src = img;
            imgElement.style.maxWidth = '90%';
            imgElement.style.maxHeight = '90%';
            imgElement.style.borderRadius = '10px';
            
            modal.appendChild(imgElement);
            document.body.appendChild(modal);
            
            modal.addEventListener('click', () => {
                modal.remove();
            });
        });
    });
}

// Animate on scroll
function setupScrollAnimation() {
    const elements = document.querySelectorAll('.room-card, .amenity-card, .gallery-item, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    renderRooms();
    renderTestimonials();
    setMinDates();
    handleAvailabilityForm();
    handleContactForm();
    handleNewsletterForm();
    setupSmoothScroll();
    setActiveNavOnScroll();
    setupMobileMenu();
    setupGallery();
    setupScrollAnimation();
    
    // Book Now button
    const bookNowBtn = document.getElementById('bookNowBtn');
    if (bookNowBtn) {
        bookNowBtn.addEventListener('click', () => {
            document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Explore Rooms button
    const exploreRoomsBtn = document.getElementById('exploreRoomsBtn');
    if (exploreRoomsBtn) {
        exploreRoomsBtn.addEventListener('click', () => {
            document.getElementById('rooms').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Contact button
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Add some parallax effect to hero section
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });
});