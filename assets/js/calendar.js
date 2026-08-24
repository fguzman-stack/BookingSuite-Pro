/**
 * BookingSuite Pro - Calendar Management
 * Advanced calendar functionality with appointment scheduling
 */

class BookingCalendar {
    constructor() {
        this.currentDate = new Date();
        this.currentView = 'month';
        this.appointments = this.loadAppointments();
        this.selectedAppointment = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderCalendar();
        this.initializeDatePicker();
        this.loadSampleAppointments();
    }

    setupEventListeners() {
        // Navigation controls
        document.getElementById('prevMonth')?.addEventListener('click', () => this.navigateMonth(-1));
        document.getElementById('nextMonth')?.addEventListener('click', () => this.navigateMonth(1));
        document.getElementById('todayBtn')?.addEventListener('click', () => this.goToToday());

        // View controls
        document.querySelectorAll('[data-view]').forEach(btn => {
            btn.addEventListener('click', (e) => this.changeView(e.target.dataset.view));
        });

        // Appointment form
        document.getElementById('saveAppointment')?.addEventListener('click', () => this.saveAppointment());
        
        // Appointment details
        document.getElementById('editAppointment')?.addEventListener('click', () => this.editAppointment());
        document.getElementById('cancelAppointment')?.addEventListener('click', () => this.cancelAppointment());

        // Modal events
        const newAppointmentModal = document.getElementById('newAppointmentModal');
        if (newAppointmentModal) {
            newAppointmentModal.addEventListener('hidden.bs.modal', () => this.resetAppointmentForm());
        }
    }

    initializeDatePicker() {
        const appointmentDate = document.getElementById('appointmentDate');
        if (appointmentDate) {
            flatpickr(appointmentDate, {
                dateFormat: 'Y-m-d',
                minDate: 'today',
                locale: {
                    firstDayOfWeek: 0
                }
            });
        }
    }

    loadSampleAppointments() {
        if (this.appointments.length === 0) {
            const sampleAppointments = [
                {
                    id: this.generateId(),
                    customerName: 'John Smith',
                    customerPhone: '+1 555-0123',
                    date: this.formatDate(new Date()),
                    time: '10:00',
                    service: 'haircut',
                    serviceName: 'Haircut',
                    price: 25,
                    status: 'confirmed',
                    notes: 'Regular customer, prefers scissor cut'
                },
                {
                    id: this.generateId(),
                    customerName: 'Sarah Johnson',
                    customerPhone: '+1 555-0124',
                    date: this.formatDate(new Date()),
                    time: '14:00',
                    service: 'massage',
                    serviceName: 'Massage',
                    price: 60,
                    status: 'pending',
                    notes: 'First time visitor'
                },
                {
                    id: this.generateId(),
                    customerName: 'Mike Wilson',
                    customerPhone: '+1 555-0125',
                    date: this.formatDate(new Date(Date.now() + 86400000)), // Tomorrow
                    time: '11:00',
                    service: 'beard',
                    serviceName: 'Beard Trim',
                    price: 15,
                    status: 'confirmed',
                    notes: ''
                }
            ];

            this.appointments = sampleAppointments;
            this.saveAppointments();
        }
    }

    renderCalendar() {
        const calendarBody = document.getElementById('calendarBody');
        const currentMonthElement = document.getElementById('currentMonth');
        
        if (!calendarBody || !currentMonthElement) return;

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update month display
        currentMonthElement.textContent = this.formatMonthYear(this.currentDate);

        // Clear calendar
        calendarBody.innerHTML = '';

        if (this.currentView === 'month') {
            this.renderMonthView(calendarBody, year, month);
        } else if (this.currentView === 'week') {
            this.renderWeekView(calendarBody, year, month);
        } else if (this.currentView === 'day') {
            this.renderDayView(calendarBody, year, month);
        }
    }

    renderMonthView(container, year, month) {
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        let currentWeek = document.createElement('div');
        currentWeek.className = 'calendar-week';

        for (let i = 0; i < 42; i++) { // 6 weeks * 7 days
            const cellDate = new Date(startDate);
            cellDate.setDate(startDate.getDate() + i);

            const dayCell = this.createDayCell(cellDate, month);
            currentWeek.appendChild(dayCell);

            if ((i + 1) % 7 === 0) {
                container.appendChild(currentWeek);
                currentWeek = document.createElement('div');
                currentWeek.className = 'calendar-week';
            }
        }
    }

    renderWeekView(container, year, month) {
        // Week view implementation
        const startOfWeek = new Date(this.currentDate);
        startOfWeek.setDate(this.currentDate.getDate() - this.currentDate.getDay());

        const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        
        weekDays.forEach((day, index) => {
            const cellDate = new Date(startOfWeek);
            cellDate.setDate(startOfWeek.getDate() + index);
            
            const dayColumn = document.createElement('div');
            dayColumn.className = 'week-day-column';
            
            const dayHeader = document.createElement('div');
            dayHeader.className = 'week-day-header';
            dayHeader.innerHTML = `
                <div class="day-name">${day}</div>
                <div class="day-date">${cellDate.getDate()}</div>
            `;
            
            const dayAppointments = document.createElement('div');
            dayAppointments.className = 'week-day-appointments';
            this.renderDayAppointments(dayAppointments, cellDate);
            
            dayColumn.appendChild(dayHeader);
            dayColumn.appendChild(dayAppointments);
            container.appendChild(dayColumn);
        });
    }

    renderDayView(container, year, month) {
        // Day view implementation
        const dayHeader = document.createElement('div');
        dayHeader.className = 'day-view-header';
        dayHeader.innerHTML = `
            <h4>${this.formatDate(this.currentDate)}</h4>
            <div class="day-stats">
                <span class="appointment-count">${this.getDayAppointments(this.currentDate).length} appointments</span>
            </div>
        `;
        
        const daySchedule = document.createElement('div');
        daySchedule.className = 'day-schedule';
        
        // Time slots from 9 AM to 6 PM
        for (let hour = 9; hour <= 18; hour++) {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.innerHTML = `
                <div class="time-label">${hour}:00</div>
                <div class="time-content" data-time="${hour}:00">
                    ${this.renderTimeSlotAppointments(hour)}
                </div>
            `;
            daySchedule.appendChild(timeSlot);
        }
        
        container.appendChild(dayHeader);
        container.appendChild(daySchedule);
    }

    createDayCell(date, currentMonth) {
        const cell = document.createElement('div');
        const isCurrentMonth = date.getMonth() === currentMonth;
        const isToday = this.isToday(date);
        const dayAppointments = this.getDayAppointments(date);

        cell.className = `calendar-day ${!isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`;
        cell.dataset.date = this.formatDate(date);

        cell.innerHTML = `
            <div class="day-number">${date.getDate()}</div>
            <div class="day-appointments">
                ${dayAppointments.slice(0, 3).map(apt => `
                    <div class="appointment-item ${apt.status}" data-id="${apt.id}">
                        <span class="appointment-time">${apt.time}</span>
                        <span class="appointment-name">${apt.customerName}</span>
                    </div>
                `).join('')}
                ${dayAppointments.length > 3 ? `<div class="more-appointments">+${dayAppointments.length - 3} more</div>` : ''}
            </div>
        `;

        // Add click event to show appointment details
        cell.addEventListener('click', (e) => {
            if (e.target.closest('.appointment-item')) {
                const appointmentId = e.target.closest('.appointment-item').dataset.id;
                this.showAppointmentDetails(appointmentId);
            } else if (isCurrentMonth) {
                this.showNewAppointmentModal(date);
            }
        });

        return cell;
    }

    renderDayAppointments(container, date) {
        const appointments = this.getDayAppointments(date);
        
        appointments.forEach(appointment => {
            const appointmentElement = document.createElement('div');
            appointmentElement.className = `appointment-card ${appointment.status}`;
            appointmentElement.dataset.id = appointment.id;
            appointmentElement.innerHTML = `
                <div class="appointment-time">${appointment.time}</div>
                <div class="appointment-info">
                    <div class="appointment-name">${appointment.customerName}</div>
                    <div class="appointment-service">${appointment.serviceName}</div>
                </div>
                <div class="appointment-price">$${appointment.price}</div>
            `;
            
            appointmentElement.addEventListener('click', () => this.showAppointmentDetails(appointment.id));
            container.appendChild(appointmentElement);
        });
    }

    renderTimeSlotAppointments(hour) {
        const timeStr = `${hour}:00`;
        const dayAppointments = this.getDayAppointments(this.currentDate);
        const slotAppointments = dayAppointments.filter(apt => apt.time === timeStr);
        
        return slotAppointments.map(apt => `
            <div class="time-slot-appointment ${apt.status}" data-id="${apt.id}">
                <span class="appointment-name">${apt.customerName}</span>
                <span class="appointment-service">${apt.serviceName}</span>
            </div>
        `).join('');
    }

    getDayAppointments(date) {
        const dateStr = this.formatDate(date);
        return this.appointments.filter(apt => apt.date === dateStr);
    }

    showNewAppointmentModal(date) {
        const modal = new bootstrap.Modal(document.getElementById('newAppointmentModal'));
        const appointmentDate = document.getElementById('appointmentDate');
        
        if (appointmentDate && date) {
            appointmentDate.value = this.formatDate(date);
        }
        
        modal.show();
    }

    showAppointmentDetails(appointmentId) {
        const appointment = this.appointments.find(apt => apt.id === appointmentId);
        if (!appointment) return;

        this.selectedAppointment = appointment;
        
        const modal = new bootstrap.Modal(document.getElementById('appointmentDetailsModal'));
        const detailsContainer = document.getElementById('appointmentDetails');
        
        detailsContainer.innerHTML = `
            <div class="appointment-details">
                <div class="detail-row">
                    <span class="detail-label">Customer:</span>
                    <span class="detail-value">${appointment.customerName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Phone:</span>
                    <span class="detail-value">${appointment.customerPhone}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Date & Time:</span>
                    <span class="detail-value">${appointment.date} at ${appointment.time}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Service:</span>
                    <span class="detail-value">${appointment.serviceName} - $${appointment.price}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value">
                        <span class="badge badge-${appointment.status}">${appointment.status.toUpperCase()}</span>
                    </span>
                </div>
                ${appointment.notes ? `
                <div class="detail-row">
                    <span class="detail-label">Notes:</span>
                    <span class="detail-value">${appointment.notes}</span>
                </div>
                ` : ''}
            </div>
        `;
        
        modal.show();
    }

    saveAppointment() {
        const form = document.getElementById('appointmentForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);
        const appointment = {
            id: this.generateId(),
            customerName: document.getElementById('customerName').value,
            customerPhone: document.getElementById('customerPhone').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('appointmentTime').value,
            service: document.getElementById('serviceSelect').value,
            serviceName: this.getServiceName(document.getElementById('serviceSelect').value),
            price: this.getServicePrice(document.getElementById('serviceSelect').value),
            status: 'confirmed',
            notes: document.getElementById('notes').value
        };

        this.appointments.push(appointment);
        this.saveAppointments();
        this.renderCalendar();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('newAppointmentModal'));
        modal.hide();
        
        this.showNotification('Appointment saved successfully!', 'success');
    }

    editAppointment() {
        if (!this.selectedAppointment) return;
        
        // Populate form with selected appointment data
        document.getElementById('customerName').value = this.selectedAppointment.customerName;
        document.getElementById('customerPhone').value = this.selectedAppointment.customerPhone;
        document.getElementById('appointmentDate').value = this.selectedAppointment.date;
        document.getElementById('appointmentTime').value = this.selectedAppointment.time;
        document.getElementById('serviceSelect').value = this.selectedAppointment.service;
        document.getElementById('notes').value = this.selectedAppointment.notes;
        
        // Close details modal and open edit modal
        const detailsModal = bootstrap.Modal.getInstance(document.getElementById('appointmentDetailsModal'));
        detailsModal.hide();
        
        const editModal = new bootstrap.Modal(document.getElementById('newAppointmentModal'));
        editModal.show();
        
        // Update save button to handle edit
        const saveBtn = document.getElementById('saveAppointment');
        saveBtn.textContent = 'Update Appointment';
        saveBtn.onclick = () => this.updateAppointment();
    }

    updateAppointment() {
        const form = document.getElementById('appointmentForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (!this.selectedAppointment) return;

        // Update appointment data
        this.selectedAppointment.customerName = document.getElementById('customerName').value;
        this.selectedAppointment.customerPhone = document.getElementById('customerPhone').value;
        this.selectedAppointment.date = document.getElementById('appointmentDate').value;
        this.selectedAppointment.time = document.getElementById('appointmentTime').value;
        this.selectedAppointment.service = document.getElementById('serviceSelect').value;
        this.selectedAppointment.serviceName = this.getServiceName(document.getElementById('serviceSelect').value);
        this.selectedAppointment.price = this.getServicePrice(document.getElementById('serviceSelect').value);
        this.selectedAppointment.notes = document.getElementById('notes').value;

        this.saveAppointments();
        this.renderCalendar();
        
        // Close modal and reset
        const modal = bootstrap.Modal.getInstance(document.getElementById('newAppointmentModal'));
        modal.hide();
        
        this.resetAppointmentForm();
        this.showNotification('Appointment updated successfully!', 'success');
    }

    cancelAppointment() {
        if (!this.selectedAppointment) return;

        if (confirm('Are you sure you want to cancel this appointment?')) {
            this.selectedAppointment.status = 'cancelled';
            this.saveAppointments();
            this.renderCalendar();
            
            const modal = bootstrap.Modal.getInstance(document.getElementById('appointmentDetailsModal'));
            modal.hide();
            
            this.showNotification('Appointment cancelled successfully!', 'warning');
        }
    }

    resetAppointmentForm() {
        const form = document.getElementById('appointmentForm');
        if (form) {
            form.reset();
        }
        
        // Reset save button
        const saveBtn = document.getElementById('saveAppointment');
        saveBtn.textContent = 'Save Appointment';
        saveBtn.onclick = () => this.saveAppointment();
        
        this.selectedAppointment = null;
    }

    navigateMonth(direction) {
        this.currentDate.setMonth(this.currentDate.getMonth() + direction);
        this.renderCalendar();
    }

    goToToday() {
        this.currentDate = new Date();
        this.renderCalendar();
    }

    changeView(view) {
        this.currentView = view;
        
        // Update active button
        document.querySelectorAll('[data-view]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        this.renderCalendar();
    }

    // Utility methods
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    formatMonthYear(date) {
        return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }

    isToday(date) {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    }

    getServiceName(serviceValue) {
        const services = {
            'haircut': 'Haircut',
            'beard': 'Beard Trim',
            'coloring': 'Hair Coloring',
            'massage': 'Massage',
            'facial': 'Facial'
        };
        return services[serviceValue] || 'Service';
    }

    getServicePrice(serviceValue) {
        const prices = {
            'haircut': 25,
            'beard': 15,
            'coloring': 45,
            'massage': 60,
            'facial': 35
        };
        return prices[serviceValue] || 0;
    }

    generateId() {
        return 'apt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    loadAppointments() {
        const stored = localStorage.getItem('bookingsuite_appointments');
        return stored ? JSON.parse(stored) : [];
    }

    saveAppointments() {
        localStorage.setItem('bookingsuite_appointments', JSON.stringify(this.appointments));
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize calendar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BookingCalendar();
});