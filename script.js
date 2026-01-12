document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    const body = document.body;
    
    // Hide preloader when page is loaded
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('loaded');
            body.style.overflow = 'visible';
        }, 1500);
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scrolled');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll down
            header.classList.add('scrolled', 'scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll up
            header.classList.remove('scroll-down');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLeft = document.querySelector('.nav-left');
    const navRight = document.querySelector('.nav-right');
    const menuLines = document.querySelectorAll('.menu-line');
    
    mobileMenuBtn.addEventListener('click', function() {
        navLeft.classList.toggle('active');
        navRight.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Animate menu lines
        menuLines[0].classList.toggle('rotate-45');
        menuLines[0].classList.toggle('translate-y-1.5');
        menuLines[1].classList.toggle('opacity-0');
        menuLines[2].classList.toggle('rotate--45');
        menuLines[2].classList.toggle('translate-y--1.5');
    });

    // Fetch destinations from backend API
    let destinations = [];

    async function fetchDestinations() {
        try {
            const response = await fetch('/api/destinations');
            if (!response.ok) {
                throw new Error('Failed to fetch destinations');
            }
            const data = await response.json();
            destinations = data.destinations.map((destination, index) => ({
                id: index + 1,
                title: destination,
                location: destination,
                price: Math.floor(Math.random() * 90000) + 10000, // Random price for demo
                image: `../images/${destination.replace(/\s+/g, ' ').toLowerCase()}.jpg`
            }));
            populateDestinations();
        } catch (error) {
            console.error('Error fetching destinations:', error);
            // Fallback to hardcoded data if API fails
            destinations = [
                {
                    id: 1,
                    title: 'Australia',
                    location: 'Australia',
                    price: 100000,
                    image: '../images/Australia.jpg'
                },
                {
                    id: 2,
                    title: 'Brazil',
                    location: 'Brazil',
                    price: 80000,
                    image: '../images/brazil.jpg'
                },
                {
                    id: 3,
                    title: 'Canada',
                    location: 'Canada',
                    price: 10000,
                    image: '../images/canada.jpg'
                },
                {
                    id: 4,
                    title: 'France',
                    location: 'France',
                    price: 100000,
                    image: '../images/france.jpg'
                },
                {
                    id: 5,
                    title: 'Germany',
                    location: 'Germany',
                    price: 80000,
                    image: '../images/germeny.jpg'
                },
                {
                    id: 6,
                    title: 'India',
                    location: 'India',
                    price: 70000,
                    image: '../images/India.jpg'
                },
                {
                    id: 7,
                    title: 'Italy',
                    location: 'Italy',
                    price: 90000,
                    image: '../images/beautiful-shot-famous-roman-colosseum-amphitheater-breathtaking-sky-sunrise.jpg'
                },
                {
                    id: 8,
                    title: 'Japan',
                    location: 'Japan',
                    price: 80000,
                    image: '../images/japan.jpg'
                },
                {
                    id: 9,
                    title: 'New Zealand',
                    location: 'New Zealand',
                    price: 100000,
                    image: '../images/New Zealand.jpg'
                },
                {
                    id: 10,
                    title: 'South Africa',
                    location: 'South Africa',
                    price: 90000,
                    image: '../images/south africa.jpg'
                },
                {
                    id: 11,
                    title: 'Spain',
                    location: 'Spain',
                    price: 100000,
                    image: '../images/beautiful-shot-saint-peter-s-square-vatican-city.jpg'
                },
                {
                    id: 12,
                    title: 'Thailand',
                    location: 'Thailand',
                    price: 90000,
                    image: '../images/beautiful-landscape-mountain-fuji-with-chureito-pagoda-around-maple-leaf-tree-autumn-season.jpg'
                },
                {
                    id: 13,
                    title: 'UAE',
                    location: 'UAE',
                    price: 100000,
                    image: '../images/dubai-skyline-downtown-skyscrapers-sunset-modern-architecture-concept-with-highrise-buildings-world-famous-metropolis-united-arab-emirates.jpg'
                },
                {
                    id: 14,
                    title: 'United Kingdom',
                    location: 'United Kingdom',
                    price: 100000,
                    image: '../images/united kingdom.jpg'
                },
                {
                    id: 15,
                    title: 'United States',
                    location: 'United States',
                    price: 100000,
                    image: '../images/united states.jpg'
                }
            ];
            populateDestinations();
        }
    }

    // Populate destinations grid
    const destinationsGrid = document.getElementById('destinationsGrid');
    const destinationSelect = document.getElementById('destination');
    
    function populateDestinations() {
        // Clear existing content
        destinationsGrid.innerHTML = '';
        
        // Add destination cards
        destinations.forEach(destination => {
            const card = document.createElement('div');
            card.className = 'destination-card';
            // Format price with Indian Rupee symbol and Indian numbering system
            const formattedPrice = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0
            }).format(destination.price);
            
            card.innerHTML = `
                <img src="${destination.image}" alt="${destination.title}" class="destination-image">
                <div class="destination-overlay">
                    <h3 class="destination-title">${destination.title}</h3>
                    <p class="destination-location">${destination.location}</p>
                    <p class="destination-price">${formattedPrice}</p>
                </div>
            `;
            destinationsGrid.appendChild(card);
        });
        
        // Add options to destination select - Only show country names
        const uniqueCountries = [];
        destinations.forEach(destination => {
            // Only add country if it's not already in the list
            if (!uniqueCountries.includes(destination.location)) {
                uniqueCountries.push(destination.location);
                const option = document.createElement('option');
                option.value = destination.location.toLowerCase();
                option.textContent = destination.location;
                destinationSelect.appendChild(option);
            }
        });
    }

    // Initialize
    fetchDestinations();

    // Form submission
    const inquiryForm = document.getElementById('travelInquiry');
    const notification = document.getElementById('notification');
    const notificationMessage = document.querySelector('.notification-message');
    
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = this.querySelector('.btn-submit');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        
        btnText.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        
        // Simulate API call
        setTimeout(() => {
            // Reset form
            this.reset();
            
            // Show success message
            showNotification('Your inquiry has been sent successfully!');
            
            // Reset button
            btnText.textContent = 'Send Inquiry';
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }, 2000);
    });

    // Show notification
    function showNotification(message) {
        notificationMessage.textContent = message;
        notification.classList.add('show');
        
        // Hide notification after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (document.body.classList.contains('menu-open')) {
                    mobileMenuBtn.click();
                }
            }
        });
    });

    // Initialize animations on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };

    // Run on initial load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
});