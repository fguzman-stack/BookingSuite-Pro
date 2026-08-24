/**
 * BookingSuite Pro - Multi-Niche Configuration System
 * Configurations for different business niches
 */

const nicheConfigs = {
    barber: {
        name: 'Barber Shop',
        theme: {
            primary: '#2C3E50',
            secondary: '#34495E',
            accent: '#E74C3C',
            background: '#ECF0F1',
            text: '#2C3E50'
        },
        services: [
            { id: 1, name: 'Classic Haircut', price: 25, duration: 30, category: 'hair', description: 'Traditional men\'s haircut with styling' },
            { id: 2, name: 'Beard Trim & Shape', price: 20, duration: 20, category: 'beard', description: 'Professional beard grooming and styling' },
            { id: 3, name: 'Hot Towel Shave', price: 35, duration: 45, category: 'shave', description: 'Traditional hot towel shave experience' },
            { id: 4, name: 'Haircut & Beard', price: 40, duration: 50, category: 'combo', description: 'Complete grooming package' },
            { id: 5, name: 'Kids Haircut', price: 18, duration: 25, category: 'hair', description: 'Gentle haircut for children' },
            { id: 6, name: 'Buzz Cut', price: 15, duration: 15, category: 'hair', description: 'All-over clipper cut' }
        ],
        testimonials: [
            { name: 'Mike Johnson', rating: 5, text: 'Best barber in town! Great atmosphere and professional service.' },
            { name: 'David Smith', rating: 5, text: 'Been coming here for years. Always consistent quality.' },
            { name: 'Chris Wilson', rating: 4, text: 'Great haircut at a fair price. Highly recommend!' }
        ],
        about: {
            title: 'Traditional Barbering with Modern Style',
            description: 'Experience classic barbering techniques combined with contemporary styling. Our skilled barbers provide precision cuts, traditional shaves, and modern grooming services in a welcoming atmosphere.',
            features: ['Hot Towel Shaves', 'Beard Sculpting', 'Traditional Techniques', 'Walk-ins Welcome']
        },
        contact: {
            phone: '+1 (555) 123-4567',
            email: 'info@barbershop.com',
            address: '123 Main Street, Downtown, NY 10001',
            hours: 'Mon-Fri: 9am-7pm, Sat: 8am-6pm, Sun: 10am-4pm'
        }
    },
    
    spa: {
        name: 'Wellness Spa',
        theme: {
            primary: '#8B5A8C',
            secondary: '#A86AA4',
            accent: '#F4A261',
            background: '#FDF2E9',
            text: '#5D4E75'
        },
        services: [
            { id: 1, name: 'Swedish Massage', price: 80, duration: 60, category: 'massage', description: 'Relaxing full-body massage with gentle pressure' },
            { id: 2, name: 'Deep Tissue Massage', price: 100, duration: 60, category: 'massage', description: 'Therapeutic massage for muscle tension relief' },
            { id: 3, name: 'Facial Treatment', price: 65, duration: 45, category: 'facial', description: 'Rejuvenating facial with natural products' },
            { id: 4, name: 'Body Scrub', price: 55, duration: 30, category: 'body', description: 'Exfoliating treatment for smooth skin' },
            { id: 5, name: 'Hot Stone Therapy', price: 120, duration: 75, category: 'massage', description: 'Heated stone massage for deep relaxation' },
            { id: 6, name: 'Aromatherapy Session', price: 75, duration: 50, category: 'aromatherapy', description: 'Essential oils treatment for mind and body' }
        ],
        testimonials: [
            { name: 'Sarah Wilson', rating: 5, text: 'Amazing spa experience! The massage was incredibly relaxing.' },
            { name: 'Emma Davis', rating: 5, text: 'Professional staff and beautiful atmosphere. Will definitely return!' },
            { name: 'Lisa Garcia', rating: 5, text: 'Best facial I\'ve ever had. My skin feels wonderful!' }
        ],
        about: {
            title: 'Relax, Rejuvenate, Renew',
            description: 'Escape to our tranquil spa sanctuary where expert therapists provide healing treatments designed to restore balance to your mind, body, and spirit. Experience the perfect blend of ancient wisdom and modern wellness techniques.',
            features: ['Certified Therapists', 'Organic Products', 'Private Treatment Rooms', 'Relaxation Lounge']
        },
        contact: {
            phone: '+1 (555) 234-5678',
            email: 'relax@wellnessspa.com',
            address: '456 Serenity Lane, Peaceful Valley, CA 90210',
            hours: 'Mon-Sat: 9am-8pm, Sun: 10am-6pm'
        }
    },
    
    clinic: {
        name: 'Medical Clinic',
        theme: {
            primary: '#1A5276',
            secondary: '#2E86AB',
            accent: '#A23B72',
            background: '#F8F9FA',
            text: '#2C3E50'
        },
        services: [
            { id: 1, name: 'General Consultation', price: 120, duration: 30, category: 'consultation', description: 'Comprehensive health assessment and advice' },
            { id: 2, name: 'Health Check-up', price: 200, duration: 45, category: 'checkup', description: 'Complete physical examination and tests' },
            { id: 3, name: 'Vaccination', price: 85, duration: 15, category: 'vaccination', description: 'Immunization and preventive care' },
            { id: 4, name: 'Blood Test', price: 95, duration: 20, category: 'diagnostic', description: 'Laboratory blood analysis' },
            { id: 5, name: 'ECG Test', price: 150, duration: 30, category: 'diagnostic', description: 'Heart rhythm monitoring and analysis' },
            { id: 6, name: 'Follow-up Visit', price: 80, duration: 20, category: 'followup', description: 'Progress review and treatment adjustment' }
        ],
        testimonials: [
            { name: 'Dr. James Miller', rating: 5, text: 'Professional medical care with attention to detail.' },
            { name: 'Patricia Brown', rating: 5, text: 'Clean facility and friendly staff. Highly recommended.' },
            { name: 'Robert Taylor', rating: 4, text: 'Efficient service and thorough examination.' }
        ],
        about: {
            title: 'Comprehensive Healthcare Services',
            description: 'Our modern medical clinic provides comprehensive healthcare services with state-of-the-art equipment and experienced medical professionals. We focus on preventive care, accurate diagnosis, and personalized treatment plans.',
            features: ['Board Certified Doctors', 'Modern Equipment', 'Same Day Appointments', 'Insurance Accepted']
        },
        contact: {
            phone: '+1 (555) 345-6789',
            email: 'appointments@medicalclinic.com',
            address: '789 Health Plaza, Medical District, TX 75201',
            hours: 'Mon-Fri: 8am-6pm, Sat: 9am-2pm, Emergency: 24/7'
        }
    },
    
    fitness: {
        name: 'Fitness Center',
        theme: {
            primary: '#FF6B35',
            secondary: '#F7931E',
            accent: '#2ECC71',
            background: '#FFF5F0',
            text: '#333333'
        },
        services: [
            { id: 1, name: 'Personal Training', price: 60, duration: 60, category: 'training', description: 'One-on-one fitness coaching and guidance' },
            { id: 2, name: 'Group Fitness Class', price: 25, duration: 45, category: 'class', description: 'High-energy group workout sessions' },
            { id: 3, name: 'Yoga Session', price: 35, duration: 60, category: 'yoga', description: 'Mind-body connection through yoga practice' },
            { id: 4, name: 'Nutrition Consultation', price: 90, duration: 45, category: 'nutrition', description: 'Personalized nutrition planning and advice' },
            { id: 5, name: 'Physical Assessment', price: 75, duration: 30, category: 'assessment', description: 'Fitness level evaluation and goal setting' },
            { id: 6, name: 'Recovery Massage', price: 55, duration: 30, category: 'recovery', description: 'Post-workout muscle recovery treatment' }
        ],
        testimonials: [
            { name: 'Tom Anderson', rating: 5, text: 'Great trainers and excellent equipment. Achieved my fitness goals!' },
            { name: 'Amy Rodriguez', rating: 5, text: 'Love the variety of classes and the supportive community atmosphere.' },
            { name: 'Kevin Lee', rating: 4, text: 'Clean facilities and knowledgeable staff. Worth the investment.' }
        ],
        about: {
            title: 'Transform Your Fitness Journey',
            description: 'Achieve your fitness goals with our comprehensive training programs, state-of-the-art equipment, and certified fitness professionals. Whether you\'re a beginner or an athlete, we have the perfect program for you.',
            features: ['Certified Trainers', 'Modern Equipment', 'Flexible Scheduling', 'Progress Tracking']
        },
        contact: {
            phone: '+1 (555) 456-7890',
            email: 'fitness@fitnesscenter.com',
            address: '321 Fit Street, Active City, FL 33101',
            hours: 'Mon-Fri: 5am-11pm, Sat-Sun: 6am-10pm'
        }
    }
};

// Theme application function — sets data-theme attribute which drives CSS niche palettes
function applyNicheTheme(niche) {
    const config = nicheConfigs[niche];
    if (!config) return;
    
    // Drive the CSS niche variables via the data-theme attribute
    document.documentElement.setAttribute('data-theme', niche);
    
    // Update page title
    document.title = `${config.name} - BookingSuite Pro`;
    
    // Update dynamic content if data-* attributes present
    updateContactInfo(config.contact);
    updateAboutSection(config.about);
    updateServices(config.services);
    updateTestimonials(config.testimonials);
    
    // Sync the footer select if present
    const sel = document.getElementById('theme-selector');
    if (sel) sel.value = niche;
    
    // Persist
    localStorage.setItem('currentNiche', niche);
}

function updateContactInfo(contact) {
    const phoneElements = document.querySelectorAll('[data-contact="phone"]');
    const emailElements = document.querySelectorAll('[data-contact="email"]');
    const addressElements = document.querySelectorAll('[data-contact="address"]');
    const hoursElements = document.querySelectorAll('[data-contact="hours"]');
    
    phoneElements.forEach(el => el.textContent = contact.phone);
    emailElements.forEach(el => {
        el.textContent = contact.email;
        el.href = `mailto:${contact.email}`;
    });
    addressElements.forEach(el => el.textContent = contact.address);
    hoursElements.forEach(el => el.textContent = contact.hours);
}

function updateAboutSection(about) {
    const titleElement = document.querySelector('[data-about="title"]');
    const descriptionElement = document.querySelector('[data-about="description"]');
    const featuresContainer = document.querySelector('[data-about="features"]');
    
    if (titleElement) titleElement.textContent = about.title;
    if (descriptionElement) descriptionElement.textContent = about.description;
    
    if (featuresContainer) {
        featuresContainer.innerHTML = about.features.map(feature => 
            `<li><i class="fas fa-check-circle text-primary me-2"></i>${feature}</li>`
        ).join('');
    }
}

function updateServices(services) {
    const servicesContainer = document.querySelector('[data-services="list"]');
    if (!servicesContainer) return;
    
    servicesContainer.innerHTML = services.map(service => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="service-card">
                <div class="service-icon">
                    <i class="fas fa-${getServiceIcon(service.category)}"></i>
                </div>
                <h5 class="service-title">${service.name}</h5>
                <p class="service-description">${service.description}</p>
                <div class="service-price-duration">
                    <span class="service-price">$${service.price}</span>
                    <span class="service-duration">${service.duration} min</span>
                </div>
                <button class="btn btn-primary btn-book-service" data-service-id="${service.id}">
                    Book Now
                </button>
            </div>
        </div>
    `).join('');
}

function getServiceIcon(category) {
    const icons = {
        hair: 'cut',
        beard: 'user-tie',
        shave: 'sparkles',
        combo: 'star',
        massage: 'spa',
        facial: 'face-smile',
        body: 'hand-sparkles',
        aromatherapy: 'leaf',
        consultation: 'user-md',
        checkup: 'stethoscope',
        vaccination: 'syringe',
        diagnostic: 'microscope',
        followup: 'clipboard-check',
        training: 'dumbbell',
        class: 'users',
        yoga: 'om',
        nutrition: 'apple-alt',
        assessment: 'chart-line',
        recovery: 'heart-pulse'
    };
    return icons[category] || 'circle';
}

function updateTestimonials(testimonials) {
    const testimonialsContainer = document.querySelector('[data-testimonials="list"]');
    if (!testimonialsContainer) return;
    
    testimonialsContainer.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-item">
            <div class="testimonial-rating">
                ${Array.from({length: 5}, (_, i) => 
                    `<i class="fas fa-star ${i < testimonial.rating ? 'text-warning' : 'text-muted'}"></i>`
                ).join('')}
            </div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">
                <strong>${testimonial.name}</strong>
            </div>
        </div>
    `).join('');
}

// Initialize niche system — only restore from localStorage if saved
document.addEventListener('DOMContentLoaded', function() {
    // Check for niche parameter in URL (explicit request)
    const urlParams = new URLSearchParams(window.location.search);
    const urlNiche = urlParams.get('niche');
    
    if (urlNiche && nicheConfigs[urlNiche]) {
        applyNicheTheme(urlNiche);
        return;
    }
    
    // Restore saved niche if previously selected by user
    const savedNiche = localStorage.getItem('currentNiche');
    if (savedNiche && nicheConfigs[savedNiche]) {
        applyNicheTheme(savedNiche);
    }
    // else: leave the default CSS theme (violet/cyan from :root)
});


function setupNicheSwitcher() {
    // Add niche switcher to navigation if it doesn't exist
    const existingSwitcher = document.querySelector('.niche-switcher');
    if (existingSwitcher) return;
    
    const switcherHTML = `
        <div class="niche-switcher position-fixed" style="top: 20px; right: 20px; z-index: 9999;">
            <div class="dropdown">
                <button class="btn btn-outline-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    <i class="fas fa-palette"></i> Theme
                </button>
                <ul class="dropdown-menu">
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

// Export for use in other scripts
window.nicheConfigs = nicheConfigs;
window.applyNicheTheme = applyNicheTheme;
