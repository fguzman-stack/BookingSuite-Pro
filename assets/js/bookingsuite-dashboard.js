/**
 * BookingSuite Pro - Dashboard JavaScript
 * Premium booking management dashboard with charts and analytics
 */

class BookingSuiteDashboard {
    constructor() {
        this.bookings = [];
        this.services = [];
        this.charts = {};
        this.colors = {
            primary: '#007bff',
            success: '#28a745',
            warning: '#ffc107',
            danger: '#dc3545',
            info: '#17a2b8',
            light: '#f8f9fa',
            dark: '#343a40'
        };
    }

    initDashboard() {
        this.loadData();
        this.initCharts();
        this.updateMetrics();
        this.loadAppointments();
        this.setupEventListeners();
    }

    loadData() {
        // Load bookings from localStorage or generate sample data
        this.bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        this.services = JSON.parse(localStorage.getItem('services') || '[]');
        
        // Generate sample data if empty
        if (this.bookings.length === 0) {
            this.generateSampleData();
        }
    }

    generateSampleData() {
        const services = [
            { id: 1, name: 'Haircut', price: 25, category: 'barber' },
            { id: 2, name: 'Beard Trim', price: 15, category: 'barber' },
            { id: 3, name: 'Massage', price: 60, category: 'spa' },
            { id: 4, name: 'Facial', price: 45, category: 'spa' },
            { id: 5, name: 'Consultation', price: 80, category: 'clinic' }
        ];

        const bookings = [];
        const today = new Date();
        
        // Generate bookings for the last 30 days
        for (let i = 0; i < 30; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            
            // Generate 1-5 bookings per day
            const bookingsPerDay = Math.floor(Math.random() * 5) + 1;
            
            for (let j = 0; j < bookingsPerDay; j++) {
                const service = services[Math.floor(Math.random() * services.length)];
                const hour = Math.floor(Math.random() * 12) + 8; // 8 AM to 8 PM
                const minute = Math.random() > 0.5 ? 0 : 30;
                
                bookings.push({
                    id: `booking_${i}_${j}`,
                    serviceId: service.id,
                    serviceName: service.name,
                    servicePrice: service.price,
                    customerName: this.getRandomName(),
                    customerEmail: this.getRandomEmail(),
                    customerPhone: this.getRandomPhone(),
                    date: date.toISOString().split('T')[0],
                    time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
                    status: date <= today ? (Math.random() > 0.2 ? 'completed' : 'cancelled') : 'confirmed',
                    createdAt: new Date(date.getTime() - Math.random() * 86400000).toISOString()
                });
            }
        }

        this.bookings = bookings;
        this.services = services;
        
        // Save to localStorage
        localStorage.setItem('bookings', JSON.stringify(bookings));
        localStorage.setItem('services', JSON.stringify(services));
    }

    getRandomName() {
        const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'David Brown', 'Lisa Garcia', 'Tom Anderson', 'Emma Davis', 'Chris Martinez', 'Amy Rodriguez'];
        return names[Math.floor(Math.random() * names.length)];
    }

    getRandomEmail() {
        const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com'];
        const name = this.getRandomName().toLowerCase().replace(' ', '.');
        const domain = domains[Math.floor(Math.random() * domains.length)];
        return `${name}@${domain}`;
    }

    getRandomPhone() {
        return `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    }

    updateMetrics() {
        const today = new Date().toISOString().split('T')[0];
        const todayBookings = this.bookings.filter(b => b.date === today && b.status === 'confirmed').length;
        const totalBookings = this.bookings.length;
        const completedBookings = this.bookings.filter(b => b.status === 'completed');
        const totalRevenue = completedBookings.reduce((sum, b) => sum + b.servicePrice, 0);
        const avgBookingValue = completedBookings.length > 0 ? totalRevenue / completedBookings.length : 0;

        document.getElementById('totalBookings').textContent = totalBookings;
        document.getElementById('todayBookings').textContent = todayBookings;
        document.getElementById('totalRevenue').textContent = `$${totalRevenue.toLocaleString()}`;
        document.getElementById('avgBookingValue').textContent = `$${avgBookingValue.toFixed(0)}`;
    }

    initCharts() {
        this.initBookingsChart();
        this.initServicesChart();
        this.initRevenueChart();
    }

    initBookingsChart() {
        const ctx = document.getElementById('bookingsChart').getContext('2d');
        const last7Days = this.getLast7DaysData();
        
        this.charts.bookings = new Chart(ctx, {
            type: 'line',
            data: {
                labels: last7Days.labels,
                datasets: [{
                    label: 'Bookings',
                    data: last7Days.bookings,
                    borderColor: this.colors.primary,
                    backgroundColor: this.colors.primary + '20',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    initServicesChart() {
        const ctx = document.getElementById('servicesChart').getContext('2d');
        const serviceData = this.getServicePopularityData();
        
        this.charts.services = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: serviceData.labels,
                datasets: [{
                    data: serviceData.data,
                    backgroundColor: [
                        this.colors.primary,
                        this.colors.success,
                        this.colors.warning,
                        this.colors.info,
                        this.colors.danger
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    initRevenueChart() {
        const ctx = document.getElementById('revenueChart').getContext('2d');
        const last7Days = this.getLast7DaysData();
        
        this.charts.revenue = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: last7Days.labels,
                datasets: [{
                    label: 'Revenue',
                    data: last7Days.revenue,
                    backgroundColor: this.colors.success,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value;
                            }
                        }
                    }
                }
            }
        });
    }

    getLast7DaysData() {
        const data = { labels: [], bookings: [], revenue: [] };
        const today = new Date();
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            const dayBookings = this.bookings.filter(b => b.date === dateStr);
            const dayRevenue = dayBookings
                .filter(b => b.status === 'completed')
                .reduce((sum, b) => sum + b.servicePrice, 0);
            
            data.labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
            data.bookings.push(dayBookings.length);
            data.revenue.push(dayRevenue);
        }
        
        return data;
    }

    getServicePopularityData() {
        const serviceCounts = {};
        
        this.bookings.forEach(booking => {
            if (booking.status === 'completed') {
                serviceCounts[booking.serviceName] = (serviceCounts[booking.serviceName] || 0) + 1;
            }
        });
        
        const sortedServices = Object.entries(serviceCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5);
        
        return {
            labels: sortedServices.map(([name]) => name),
            data: sortedServices.map(([,count]) => count)
        };
    }

    loadAppointments() {
        const today = new Date();
        const recentAppointments = this.bookings
            .filter(b => new Date(b.date) <= today)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);
        
        const upcomingAppointments = this.bookings
            .filter(b => new Date(b.date) > today)
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 5);
        
        this.renderAppointments('recentAppointments', recentAppointments, 'No recent appointments');
        this.renderAppointments('upcomingAppointments', upcomingAppointments, 'No upcoming appointments');
    }

    renderAppointments(containerId, appointments, emptyMessage) {
        const container = document.getElementById(containerId);
        
        if (appointments.length === 0) {
            container.innerHTML = `<div class="text-muted text-center py-3">${emptyMessage}</div>`;
            return;
        }
        
        container.innerHTML = appointments.map(appointment => `
            <div class="appointment-item d-flex align-items-center p-2 border-bottom">
                <div class="appointment-time me-3">
                    <div class="fw-bold">${appointment.time}</div>
                    <small class="text-muted">${new Date(appointment.date).toLocaleDateString()}</small>
                </div>
                <div class="appointment-details flex-grow-1">
                    <div class="fw-bold">${appointment.customerName}</div>
                    <small class="text-muted">${appointment.serviceName}</small>
                </div>
                <div class="appointment-status">
                    <span class="badge bg-${this.getStatusColor(appointment.status)}">
                        ${appointment.status}
                    </span>
                </div>
            </div>
        `).join('');
    }

    getStatusColor(status) {
        const colors = {
            confirmed: 'primary',
            completed: 'success',
            cancelled: 'danger',
            pending: 'warning'
        };
        return colors[status] || 'secondary';
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            const html = document.documentElement;
            const currentTheme = html.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            html.setAttribute('data-bs-theme', newTheme);
            
            const icon = document.querySelector('#themeToggle i');
            icon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        });

        // Sidebar toggle
        document.getElementById('sidebarToggle')?.addEventListener('click', () => {
            document.body.classList.toggle('sidebar-collapsed');
        });

        // Logout
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            localStorage.removeItem('dashboardAuthenticated');
            window.location.href = 'login.html';
        });
    }

    // Utility methods for external use
    getBookingStats() {
        const today = new Date().toISOString().split('T')[0];
        const todayBookings = this.bookings.filter(b => b.date === today).length;
        const totalBookings = this.bookings.length;
        const completedBookings = this.bookings.filter(b => b.status === 'completed').length;
        
        return {
            today: todayBookings,
            total: totalBookings,
            completed: completedBookings,
            pending: this.bookings.filter(b => b.status === 'confirmed').length,
            cancelled: this.bookings.filter(b => b.status === 'cancelled').length
        };
    }

    getRevenueStats() {
        const completedBookings = this.bookings.filter(b => b.status === 'completed');
        const totalRevenue = completedBookings.reduce((sum, b) => sum + b.servicePrice, 0);
        const avgValue = completedBookings.length > 0 ? totalRevenue / completedBookings.length : 0;
        
        return {
            total: totalRevenue,
            average: avgValue,
            completed: completedBookings.length
        };
    }
}