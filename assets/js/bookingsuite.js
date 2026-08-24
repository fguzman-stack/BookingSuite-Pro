/**
 * BookingSuite Pro - Main JavaScript Module
 * Premium HTML/CSS/JS Template for Service Booking
 */

class BookingSuite {
    constructor() {
        this.init();
    }

    init() {
        this.initNavigation();
        this.initAnimations();
        this.initThemeSelector();
        this.initLocalStorage();
        this.initFormValidation();
        this.initBookingFlow();
        this.initTestimonials();
        this.initFAQ();
        this.initMultiNiche();
    }

    // Navigation Module
    initNavigation() {
        // Bootstrap maneja el colapso; no duplicar la lógica de toggle
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse) {
            document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    if (navbarCollapse.classList.contains('show')) {
                        const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
                        collapse.hide();
                    }
                });
            });
        }

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Active navigation highlighting
        this.updateActiveNavigation();
        window.addEventListener('scroll', () => this.updateActiveNavigation());

        // Navbar scrolled state
        const navbar = document.querySelector('.navbar');
        const updateNavbarScrolled = () => {
            if (!navbar) return;
            const threshold = 16;
            if (window.scrollY > threshold) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        updateNavbarScrolled();
        window.addEventListener('scroll', updateNavbarScrolled);
    }

    updateActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Animation Module
    initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe animated elements
        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
            observer.observe(el);
        });
    }

    // Theme Selector Module
    initThemeSelector() {
        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) {
            themeSelector.addEventListener('change', (e) => {
                this.setTheme(e.target.value);
            });
        }

        // Dropdown de tema en la navbar
        document.querySelectorAll('[data-theme-value]').forEach(item => {
            item.addEventListener('click', (e) => {
                const value = e.currentTarget.getAttribute('data-theme-value');
                this.setTheme(value);
            });
        });
        // Dropdown de nicho en la navbar
        document.querySelectorAll('[data-niche-value]').forEach(item => {
            item.addEventListener('click', (e) => {
                const niche = e.currentTarget.getAttribute('data-niche-value');
                localStorage.setItem('currentNiche', niche);
                if (typeof window.applyNicheTheme === 'function') {
                    window.applyNicheTheme(niche);
                }
            });
        });

        // Load saved theme or default
        let savedTheme = localStorage.getItem('bookingsuite-theme');
        if (!savedTheme) {
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            savedTheme = prefersDark ? 'dark' : 'light';
        }
        this.setTheme(savedTheme);
    }

    setTheme(theme) {
        const validNiche = ['barber', 'spa', 'clinic', 'fitness'];

        if (theme === 'dark') {
            document.documentElement.setAttribute('data-bs-theme', 'dark');
            localStorage.setItem('bookingsuite-theme', 'dark');
        } else if (theme === 'light' || theme === 'default') {
            document.documentElement.setAttribute('data-bs-theme', 'light');
            if (theme === 'default') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.removeItem('currentNiche');
            }
            localStorage.setItem('bookingsuite-theme', theme);
        } else if (validNiche.includes(theme)) {
            // Niche: apply via niche-configs
            if (typeof window.applyNicheTheme === 'function') {
                window.applyNicheTheme(theme);
            }
            return; // applyNicheTheme already persists
        }

        const themeSelector = document.getElementById('theme-selector');
        if (themeSelector) themeSelector.value = theme;
    }

    // LocalStorage Module
    initLocalStorage() {
        // Initialize demo data if not exists
        if (!localStorage.getItem('bookingsuite-bookings')) {
            this.initializeDemoData();
        }
    }

    initializeDemoData() {
        const demoBookings = [
            {
                id: 'demo-1',
                serviceId: 'service-1',
                customerName: 'Juan Pérez',
                customerEmail: 'juan@example.com',
                customerPhone: '+1234567890',
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
                time: '10:00',
                status: 'confirmed',
                createdAt: new Date().toISOString()
            },
            {
                id: 'demo-2',
                serviceId: 'service-2',
                customerName: 'María García',
                customerEmail: 'maria@example.com',
                customerPhone: '+1234567891',
                date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
                time: '14:30',
                status: 'pending',
                createdAt: new Date().toISOString()
            }
        ];

        const demoServices = [
            {
                id: 'service-1',
                name: 'Corte de Cabello',
                description: 'Corte profesional con estilista certificado',
                duration: 45,
                price: 35,
                category: 'peluqueria',
                image: 'assets/img/placeholders/service-1.svg'
            },
            {
                id: 'service-2',
                name: 'Tratamiento Facial',
                description: 'Limpieza profunda y hidratación de la piel',
                duration: 60,
                price: 65,
                category: 'estetica',
                image: 'assets/img/placeholders/service-2.svg'
            },
            {
                id: 'service-3',
                name: 'Masaje Relajante',
                description: 'Masaje de cuerpo completo para relajación',
                duration: 90,
                price: 80,
                category: 'masajes',
                image: 'assets/img/placeholders/service-3.svg'
            }
        ];

        const demoSettings = {
            businessName: 'BookingSuite Demo',
            businessEmail: 'info@bookingsuite-demo.com',
            businessPhone: '+1234567890',
            workingHours: {
                monday: { open: '09:00', close: '18:00' },
                tuesday: { open: '09:00', close: '18:00' },
                wednesday: { open: '09:00', close: '18:00' },
                thursday: { open: '09:00', close: '18:00' },
                friday: { open: '09:00', close: '18:00' },
                saturday: { open: '10:00', close: '16:00' },
                sunday: { open: 'closed', close: 'closed' }
            }
        };

        localStorage.setItem('bookingsuite-bookings', JSON.stringify(demoBookings));
        localStorage.setItem('bookingsuite-services', JSON.stringify(demoServices));
        localStorage.setItem('bookingsuite-settings', JSON.stringify(demoSettings));
    }

    // Form Validation Module
    initFormValidation() {
        const forms = document.querySelectorAll('.needs-validation');
        
        forms.forEach(form => {
            form.addEventListener('submit', (event) => {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            });
        });

        // Custom validation for email
        document.querySelectorAll('input[type="email"]').forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value && !this.isValidEmail(input.value)) {
                    input.classList.add('is-invalid');
                    input.classList.remove('is-valid');
                } else {
                    input.classList.remove('is-invalid');
                    input.classList.add('is-valid');
                }
            });
        });

        // Custom validation for phone
        document.querySelectorAll('input[type="tel"]').forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value && !this.isValidPhone(input.value)) {
                    input.classList.add('is-invalid');
                    input.classList.remove('is-valid');
                } else {
                    input.classList.remove('is-invalid');
                    input.classList.add('is-valid');
                }
            });
        });
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    // Booking Flow Module
    initBookingFlow() {
        // Service selection
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviceId = card.dataset.serviceId;
                if (serviceId) {
                    this.selectService(serviceId);
                }
            });
        });

        // Booking form submission
        const bookingForm = document.getElementById('booking-form');
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processBooking(bookingForm);
            });
        }

        // Date picker initialization
        this.initDatePicker();
    }

    selectService(serviceId) {
        // Store selected service in session storage
        sessionStorage.setItem('selected-service', serviceId);
        
        // Visual feedback
        document.querySelectorAll('.service-card').forEach(card => {
            card.classList.remove('border-primary', 'border-3');
        });
        
        const selectedCard = document.querySelector(`[data-service-id="${serviceId}"]`);
        if (selectedCard) {
            selectedCard.classList.add('border-primary', 'border-3');
        }

        // Enable next step
        const nextButton = document.getElementById('booking-next-step');
        if (nextButton) {
            nextButton.disabled = false;
        }
    }

    initDatePicker() {
        const dateInputs = document.querySelectorAll('input[type="date"]');
        dateInputs.forEach(input => {
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            input.setAttribute('min', today);
            
            // Add event listener for date validation
            input.addEventListener('change', () => {
                this.validateBookingDate(input.value);
            });
        });
    }

    validateBookingDate(date) {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Please select a future date.');
            return false;
        }
        
        // Check if it's a working day
        const dayOfWeek = selectedDate.getDay();
        const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const dayName = dayNames[dayOfWeek];
        
        const settings = JSON.parse(localStorage.getItem('bookingsuite-settings'));
        if (settings && settings.workingHours[dayName].open === 'closed') {
            alert('Sorry, we are closed on Sundays.');
            return false;
        }
        
        return true;
    }

    processBooking(form) {
        const formData = new FormData(form);
        const booking = {
            id: 'booking-' + Date.now(),
            serviceId: sessionStorage.getItem('selected-service'),
            customerName: formData.get('customerName'),
            customerEmail: formData.get('customerEmail'),
            customerPhone: formData.get('customerPhone'),
            date: formData.get('bookingDate'),
            time: formData.get('bookingTime'),
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        // Validate booking data
        if (!this.validateBookingData(booking)) {
            return;
        }

        // Save booking
        const bookings = JSON.parse(localStorage.getItem('bookingsuite-bookings')) || [];
        bookings.push(booking);
        localStorage.setItem('bookingsuite-bookings', JSON.stringify(bookings));

        // Clear session storage
        sessionStorage.removeItem('selected-service');

        // Redirect to confirmation
        window.location.href = 'booking-confirmation.html?booking=' + booking.id;
    }

    validateBookingData(booking) {
        if (!booking.serviceId) {
            alert('Please select a service.');
            return false;
        }
        
        if (!booking.customerName || !booking.customerEmail || !booking.customerPhone) {
            alert('Please complete all required fields.');
            return false;
        }
        
        if (!this.isValidEmail(booking.customerEmail)) {
            alert('Please enter a valid email.');
            return false;
        }
        
        if (!this.validateBookingDate(booking.date)) {
            return false;
        }
        
        return true;
    }

    // Testimonials Module
    initTestimonials() {
        const testimonialsSwiper = document.querySelector('.testimonials-swiper');
        if (testimonialsSwiper && typeof Swiper !== 'undefined') {
            new Swiper('.testimonials-swiper', {
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                },
            });
        }
    }

    // FAQ Module
    initFAQ() {
        const accordionButtons = document.querySelectorAll('.accordion-button');
        accordionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const target = document.querySelector(button.getAttribute('data-bs-target'));
                if (target) {
                    // Close other accordions
                    document.querySelectorAll('.accordion-collapse').forEach(collapse => {
                        if (collapse !== target && collapse.classList.contains('show')) {
                            const bsCollapse = new bootstrap.Collapse(collapse, { toggle: false });
                            bsCollapse.hide();
                        }
                    });
                }
            });
        });
    }

    // Multi-Niche System
    initMultiNiche() {
        // Check if niche-configs.js is loaded
        if (typeof window.applyNicheTheme === 'function') {
            // Apply niche theme on page load
            const urlParams = new URLSearchParams(window.location.search);
            const niche = urlParams.get('niche') || localStorage.getItem('currentNiche') || 'barber';
            
            if (niche && window.nicheConfigs && window.nicheConfigs[niche]) {
                window.applyNicheTheme(niche);
            }
        }
    }

    addNicheSwitcher() {
        // Check if switcher already exists
        if (document.querySelector('.niche-switcher')) return;
        
        const switcherHTML = `
            <div class="niche-switcher position-fixed">
                <div class="dropdown">
                    <button class="btn btn-outline-primary dropdown-toggle btn-sm" type="button" data-bs-toggle="dropdown" aria-label="Theme switcher">
                        <i class="fas fa-palette"></i> Theme
                    </button>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="?niche=barber">Barber Shop</a></li>
                        <li><a class="dropdown-item" href="?niche=spa">Wellness Spa</a></li>
                        <li><a class="dropdown-item" href="?niche=clinic">Medical Clinic</a></li>
                        <li><a class="dropdown-item" href="?niche=fitness">Fitness Center</a></li>
                    </ul>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('afterbegin', switcherHTML);
    }

    // Utility Methods
    static formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    static formatDate(dateString) {
        return new Intl.DateTimeFormat('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(new Date(dateString));
    }

    static formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        return `${hours}:${minutes}`;
    }

    // Get bookings from localStorage
    static getBookings() {
        return JSON.parse(localStorage.getItem('bookingsuite-bookings')) || [];
    }

    // Get services from localStorage
    static getServices() {
        return JSON.parse(localStorage.getItem('bookingsuite-services')) || [];
    }

    // Get settings from localStorage
    static getSettings() {
        return JSON.parse(localStorage.getItem('bookingsuite-settings')) || {};
    }

    // Booking Step 1 - Service Selection
    initBookingStep1() {
        this.loadServicesForBooking();
        this.initCategoryFilters();
        this.initDatePicker();
        this.initTimeSlots();
        this.loadBookingData();
    }

    loadServicesForBooking() {
        const servicesList = document.getElementById('servicesList');
        const services = this.getServices();
        
        if (servicesList && services.length > 0) {
            servicesList.innerHTML = services.map(service => `
                <div class="service-card-item mb-3" data-category="${service.category}" data-service-id="${service.id}">
                    <div class="card service-card h-100">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-md-8">
                                    <h5 class="service-title">${service.name}</h5>
                                    <p class="service-description text-muted mb-2">${service.description}</p>
                                    <div class="service-meta">
                                        <span class="service-duration">
                                            <i class="fas fa-clock me-1"></i>
                                            ${service.duration} min
                                        </span>
                                        <span class="service-category ms-3">
                                            <i class="fas fa-tag me-1"></i>
                                            ${this.getCategoryName(service.category)}
                                        </span>
                                    </div>
                                </div>
                                <div class="col-md-4 text-end">
                                    <div class="service-price mb-2">
                                        <span class="price-amount">${BookingSuite.formatCurrency(service.price)}</span>
                                    </div>
                                    <button class="btn btn-primary btn-select-service" data-service-id="${service.id}">
                                        Seleccionar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            // Add event listeners for service selection
            document.querySelectorAll('.btn-select-service').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const serviceId = btn.dataset.serviceId;
                    this.selectServiceForBooking(serviceId);
                });
            });
        }
    }

    initCategoryFilters() {
        const categoryButtons = document.querySelectorAll('.category-filters .btn');
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                categoryButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter services
                const category = btn.dataset.category;
                this.filterServicesByCategory(category);
            });
        });
    }

    filterServicesByCategory(category) {
        const serviceItems = document.querySelectorAll('.service-card-item');
        serviceItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    selectServiceForBooking(serviceId) {
        const services = this.getServices();
        const service = services.find(s => s.id === serviceId);
        
        if (service) {
            // Store in session storage
            sessionStorage.setItem('booking-service', JSON.stringify(service));
            
            // Update UI
            this.updateBookingSummary(service);
            this.showServiceSelected();
            
            // Scroll to summary
            document.querySelector('.booking-summary').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    updateBookingSummary(service) {
        document.getElementById('serviceName').textContent = service.name;
        document.getElementById('serviceDuration').textContent = `${service.duration} minutos`;
        document.getElementById('totalPrice').textContent = BookingSuite.formatCurrency(service.price);
        
        // Update date and time if available
        const bookingDate = sessionStorage.getItem('booking-date');
        const bookingTime = sessionStorage.getItem('booking-time');
        
        if (bookingDate) {
            document.getElementById('serviceDate').textContent = BookingSuite.formatDate(bookingDate);
        }
        
        if (bookingTime) {
            document.getElementById('serviceTime').textContent = bookingTime;
        }
    }

    showServiceSelected() {
        document.getElementById('selectedService').style.display = 'block';
        document.getElementById('dateTimeSection').style.display = 'block';
        document.getElementById('noSelection').style.display = 'none';
        document.getElementById('continueBtn').disabled = false;
    }

    initDatePicker() {
        const bookingDate = document.getElementById('bookingDate');
        if (bookingDate) {
            flatpickr(bookingDate, {
                locale: 'en',
                dateFormat: 'Y-m-d',
                minDate: 'today',
                maxDate: new Date().fp_incr(30), // 30 days from now
                disable: [
                    function(date) {
                        // Disable Sundays
                        return date.getDay() === 0;
                    }
                ],
                onChange: (selectedDates, dateStr) => {
                    this.loadAvailableTimeSlots(dateStr);
                    // Update booking summary
                    document.getElementById('serviceDate').textContent = BookingSuite.formatDate(dateStr);
                }
            });
        }
    }

    initTimeSlots() {
        const timeSlots = document.getElementById('timeSlots');
        if (timeSlots) {
            // Default time slots
            const slots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
            
            timeSlots.innerHTML = slots.map(time => `
                <button class="btn btn-outline-secondary time-slot me-2 mb-2" data-time="${time}">
                    ${time}
                </button>
            `).join('');

            // Add event listeners
            timeSlots.querySelectorAll('.time-slot').forEach(slot => {
                slot.addEventListener('click', () => {
                    // Remove active class from all slots
                    timeSlots.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
                    // Add active class to clicked slot
                    slot.classList.add('active');
                    
                    // Store selected time
                    sessionStorage.setItem('booking-time', slot.dataset.time);
                    
                    // Update booking summary
                    document.getElementById('serviceTime').textContent = slot.dataset.time;
                });
            });
        }
    }

    loadAvailableTimeSlots(date) {
        // In a real application, this would check against existing bookings
        // For demo purposes, we'll just show all time slots
        const timeSlots = document.getElementById('timeSlots');
        if (timeSlots) {
            const slots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
            
            timeSlots.innerHTML = slots.map(time => `
                <button class="btn btn-outline-secondary time-slot me-2 mb-2" data-time="${time}">
                    ${time}
                </button>
            `).join('');

            // Re-add event listeners
            timeSlots.querySelectorAll('.time-slot').forEach(slot => {
                slot.addEventListener('click', () => {
                    timeSlots.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
                    slot.classList.add('active');
                    sessionStorage.setItem('booking-time', slot.dataset.time);
                });
            });
        }
    }

    getCategoryName(category) {
        const categories = {
            'hair': 'Hair',
            'beard': 'Beard',
            'facial': 'Facial',
            'massage': 'Massage',
            'peluqueria': 'Hair',
            'estetica': 'Esthetics',
            'masajes': 'Massage',
            'otros': 'Other'
        };
        return categories[category] || category;
    }

    loadBookingData() {
        // Load previously selected data if user goes back
        const savedService = sessionStorage.getItem('booking-service');
        const savedDate = sessionStorage.getItem('booking-date');
        const savedTime = sessionStorage.getItem('booking-time');

        if (savedService) {
            const service = JSON.parse(savedService);
            this.updateBookingSummary(service);
            this.showServiceSelected();
        }

        if (savedDate && document.getElementById('bookingDate')) {
            document.getElementById('bookingDate').value = savedDate;
            this.loadAvailableTimeSlots(savedDate);
        }

        if (savedTime) {
            const timeSlot = document.querySelector(`[data-time="${savedTime}"]`);
            if (timeSlot) {
                timeSlot.classList.add('active');
            }
        }

        // Continue button handler
        const continueBtn = document.getElementById('continueBtn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                this.goToBookingStep2();
            });
        }
    }

    goToBookingStep2() {
        const service = sessionStorage.getItem('booking-service');
        const date = document.getElementById('bookingDate')?.value;
        const time = sessionStorage.getItem('booking-time');

        if (!service || !date || !time) {
            alert('Por favor, completa todos los campos');
            return;
        }

        // Store date
        sessionStorage.setItem('booking-date', date);
        
        // Navigate to step 2
        window.location.href = 'booking-step-2.html';
    }

    // Booking Step 2 - Customer Information
    initBookingStep2() {
        this.loadBookingSummary();
        this.initCustomerForm();
        this.initBackButton();
    }

    loadBookingSummary() {
        const service = sessionStorage.getItem('booking-service');
        const date = sessionStorage.getItem('booking-date');
        const time = sessionStorage.getItem('booking-time');

        if (!service || !date || !time) {
            // If no booking data, redirect to step 1
            window.location.href = 'booking-step-1.html';
            return;
        }

        const serviceData = JSON.parse(service);
        
        // Update summary
        document.getElementById('serviceNameStep2').textContent = serviceData.name;
        document.getElementById('serviceDateStep2').textContent = BookingSuite.formatDate(date);
        document.getElementById('serviceTimeStep2').textContent = time;
        document.getElementById('totalPriceStep2').textContent = BookingSuite.formatCurrency(serviceData.price);

        // Load saved customer data if exists
        this.loadSavedCustomerData();
    }

    loadSavedCustomerData() {
        const savedData = sessionStorage.getItem('booking-customer');
        if (savedData) {
            const customer = JSON.parse(savedData);
            document.getElementById('firstName').value = customer.firstName || '';
            document.getElementById('lastName').value = customer.lastName || '';
            document.getElementById('email').value = customer.email || '';
            document.getElementById('phone').value = customer.phone || '';
            document.getElementById('notes').value = customer.notes || '';
            document.getElementById('newsletter').checked = customer.newsletter || false;
            document.getElementById('smsReminders').checked = customer.smsReminders || false;
        }
    }

    initCustomerForm() {
        const form = document.getElementById('customerForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (this.validateCustomerForm()) {
                    this.saveCustomerData();
                    this.goToBookingStep3();
                }
            });
        }
    }

    validateCustomerForm() {
        const form = document.getElementById('customerForm');
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const terms = document.getElementById('terms');

        let isValid = true;

        // Reset validation states
        form.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-invalid', 'is-valid');
        });

        // Validate required fields
        if (!firstName.value.trim()) {
            firstName.classList.add('is-invalid');
            isValid = false;
        } else {
            firstName.classList.add('is-valid');
        }

        if (!lastName.value.trim()) {
            lastName.classList.add('is-invalid');
            isValid = false;
        } else {
            lastName.classList.add('is-valid');
        }

        if (!this.isValidEmail(email.value)) {
            email.classList.add('is-invalid');
            isValid = false;
        } else {
            email.classList.add('is-valid');
        }

        if (!this.isValidPhone(phone.value)) {
            phone.classList.add('is-invalid');
            isValid = false;
        } else {
            phone.classList.add('is-valid');
        }

        if (!terms.checked) {
            terms.classList.add('is-invalid');
            isValid = false;
        }

        return isValid;
    }

    saveCustomerData() {
        const customerData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            notes: document.getElementById('notes').value.trim(),
            newsletter: document.getElementById('newsletter').checked,
            smsReminders: document.getElementById('smsReminders').checked
        };

        sessionStorage.setItem('booking-customer', JSON.stringify(customerData));
    }

    initBackButton() {
        const backBtn = document.getElementById('backBtn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = 'booking-step-1.html';
            });
        }
    }

    goToBookingStep3() {
        window.location.href = 'booking-confirmation.html';
    }

    // Booking Confirmation
    initBookingConfirmation() {
        this.loadConfirmationData();
        this.saveBookingToLocalStorage();
        this.clearSessionStorage();
    }

    loadConfirmationData() {
        const service = sessionStorage.getItem('booking-service');
        const date = sessionStorage.getItem('booking-date');
        const time = sessionStorage.getItem('booking-time');
        const customer = sessionStorage.getItem('booking-customer');

        if (!service || !date || !time || !customer) {
            // If no booking data, redirect to step 1
            window.location.href = 'booking-step-1.html';
            return;
        }

        const serviceData = JSON.parse(service);
        const customerData = JSON.parse(customer);
        
        // Generate booking number
        const bookingNumber = this.generateBookingNumber();
        
        // Update confirmation page
        document.getElementById('bookingNumber').textContent = bookingNumber;
        document.getElementById('confirmedService').textContent = serviceData.name;
        document.getElementById('confirmedDateTime').textContent = `${BookingSuite.formatDate(date)} a las ${time}`;
        document.getElementById('confirmedCustomer').textContent = `${customerData.firstName} ${customerData.lastName}`;
        document.getElementById('confirmedEmail').textContent = customerData.email;
        document.getElementById('confirmedPhone').textContent = customerData.phone;
        document.getElementById('confirmedTotal').textContent = BookingSuite.formatCurrency(serviceData.price);

        // Show notes if provided
        if (customerData.notes) {
            document.getElementById('confirmedNotes').textContent = customerData.notes;
            document.getElementById('confirmedNotesRow').style.display = 'flex';
        }

        // Store booking number for saving
        sessionStorage.setItem('booking-number', bookingNumber);
        sessionStorage.setItem('booking-service-data', serviceData.name);
        sessionStorage.setItem('booking-date-formatted', BookingSuite.formatDate(date));
        sessionStorage.setItem('booking-time-formatted', time);
        sessionStorage.setItem('booking-customer-name', `${customerData.firstName} ${customerData.lastName}`);
        sessionStorage.setItem('booking-total', serviceData.price);
    }

    generateBookingNumber() {
        const prefix = 'BK';
        const date = new Date();
        const year = date.getFullYear().toString().slice(-2);
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        
        return `${prefix}${year}${month}${day}${random}`;
    }

    saveBookingToLocalStorage() {
        const bookingNumber = sessionStorage.getItem('booking-number');
        const service = sessionStorage.getItem('booking-service-data');
        const date = sessionStorage.getItem('booking-date-formatted');
        const time = sessionStorage.getItem('booking-time-formatted');
        const customer = sessionStorage.getItem('booking-customer-name');
        const total = sessionStorage.getItem('booking-total');

        if (bookingNumber) {
            const booking = {
                id: bookingNumber,
                service: service,
                date: date,
                time: time,
                customer: customer,
                total: parseFloat(total),
                status: 'confirmed',
                createdAt: new Date().toISOString()
            };

            // Get existing bookings
            const bookings = BookingSuite.getBookings();
            
            // Add new booking
            bookings.push(booking);
            
            // Save to localStorage
            localStorage.setItem('bookingsuite-bookings', JSON.stringify(bookings));
        }
    }

    clearSessionStorage() {
        // Keep only the confirmation data needed for the page
        const keepKeys = [
            'booking-number',
            'booking-service-data',
            'booking-date-formatted',
            'booking-time-formatted',
            'booking-customer-name',
            'booking-total'
        ];

        const keepData = {};
        keepKeys.forEach(key => {
            const value = sessionStorage.getItem(key);
            if (value) {
                keepData[key] = value;
            }
        });

        // Clear all session storage
        sessionStorage.clear();

        // Restore only the data we need
        Object.keys(keepData).forEach(key => {
            sessionStorage.setItem(key, keepData[key]);
        });
    }
}

// Initialize BookingSuite when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.bookingSuite = new BookingSuite();
});

// Global utility functions
window.BookingSuiteUtils = {
    formatCurrency: BookingSuite.formatCurrency,
    formatDate: BookingSuite.formatDate,
    formatTime: BookingSuite.formatTime,
    getBookings: BookingSuite.getBookings,
    getServices: BookingSuite.getServices,
    getSettings: BookingSuite.getSettings
};
