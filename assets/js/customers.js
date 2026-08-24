/**
 * BookingSuite Pro - Customer Management
 * Advanced customer management with data analysis and communication tools
 */

class CustomerManager {
    constructor() {
        this.customers = this.loadCustomers();
        this.appointments = this.loadAppointments();
        this.filteredCustomers = [];
        this.selectedCustomers = [];
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.selectedCustomer = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSampleCustomers();
        this.updateStats();
        this.renderCustomers();
        this.setupFilters();
    }

    setupEventListeners() {
        // Form submissions
        document.getElementById('saveCustomer')?.addEventListener('click', () => this.saveCustomer());
        document.getElementById('sendBulkEmail')?.addEventListener('click', () => this.sendBulkEmail());
        
        // Customer actions
        document.getElementById('editCustomer')?.addEventListener('click', () => this.editCustomer());
        document.getElementById('deleteCustomer')?.addEventListener('click', () => this.deleteCustomer());
        
        // Filter and search
        document.getElementById('searchCustomer')?.addEventListener('input', () => this.filterCustomers());
        document.getElementById('customerType')?.addEventListener('change', () => this.filterCustomers());
        document.getElementById('sortBy')?.addEventListener('change', () => this.filterCustomers());
        
        // Bulk actions
        document.getElementById('selectAll')?.addEventListener('change', () => this.toggleSelectAll());
        document.getElementById('bulkEmail')?.addEventListener('click', () => this.showBulkEmailModal());
        document.getElementById('exportCustomers')?.addEventListener('click', () => this.exportCustomers());
        document.getElementById('refreshCustomers')?.addEventListener('click', () => this.refreshCustomers());
        
        // Modal events
        const newCustomerModal = document.getElementById('newCustomerModal');
        if (newCustomerModal) {
            newCustomerModal.addEventListener('hidden.bs.modal', () => this.resetCustomerForm());
        }
    }

    loadSampleCustomers() {
        if (this.customers.length === 0) {
            const sampleCustomers = [
                {
                    id: this.generateId(),
                    firstName: 'John',
                    lastName: 'Smith',
                    email: 'john.smith@email.com',
                    phone: '+1 555-0123',
                    dateOfBirth: '1985-06-15',
                    customerType: 'regular',
                    address: '123 Main St, New York, NY 10001',
                    notes: 'Prefers morning appointments',
                    registrationDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'active'
                },
                {
                    id: this.generateId(),
                    firstName: 'Sarah',
                    lastName: 'Johnson',
                    email: 'sarah.j@email.com',
                    phone: '+1 555-0124',
                    dateOfBirth: '1990-03-22',
                    customerType: 'vip',
                    address: '456 Oak Ave, Los Angeles, CA 90001',
                    notes: 'VIP customer, prefers premium services',
                    registrationDate: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'active'
                },
                {
                    id: this.generateId(),
                    firstName: 'Michael',
                    lastName: 'Wilson',
                    email: 'mike.wilson@email.com',
                    phone: '+1 555-0125',
                    dateOfBirth: '1988-11-08',
                    customerType: 'new',
                    address: '789 Pine Rd, Chicago, IL 60601',
                    notes: 'First time customer',
                    registrationDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'active'
                },
                {
                    id: this.generateId(),
                    firstName: 'Emma',
                    lastName: 'Davis',
                    email: 'emma.davis@email.com',
                    phone: '+1 555-0126',
                    dateOfBirth: '1992-07-30',
                    customerType: 'regular',
                    address: '321 Elm St, Houston, TX 77001',
                    notes: 'Loyal customer for 2 years',
                    registrationDate: new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'active'
                },
                {
                    id: this.generateId(),
                    firstName: 'David',
                    lastName: 'Brown',
                    email: 'david.brown@email.com',
                    phone: '+1 555-0127',
                    dateOfBirth: '1983-02-14',
                    customerType: 'regular',
                    address: '654 Maple Dr, Phoenix, AZ 85001',
                    notes: 'Prefers weekend appointments',
                    registrationDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    status: 'active'
                }
            ];

            this.customers = sampleCustomers;
            this.saveCustomers();
        }
    }

    updateStats() {
        const totalCustomers = this.customers.length;
        const returningCustomers = this.customers.filter(customer => {
            const customerAppointments = this.appointments.filter(apt => 
                apt.customerName === `${customer.firstName} ${customer.lastName}`
            );
            return customerAppointments.length > 1;
        }).length;
        
        const totalAppointments = this.appointments.length;
        const totalRevenue = this.appointments.reduce((sum, apt) => sum + (apt.price || 0), 0);

        document.getElementById('totalCustomers').textContent = totalCustomers;
        document.getElementById('returningCustomers').textContent = returningCustomers;
        document.getElementById('totalAppointments').textContent = totalAppointments;
        document.getElementById('totalRevenue').textContent = `$${totalRevenue.toLocaleString()}`;
    }

    renderCustomers() {
        const tbody = document.getElementById('customersTableBody');
        if (!tbody) return;

        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const customersToShow = this.filteredCustomers.slice(startIndex, endIndex);

        tbody.innerHTML = customersToShow.map(customer => {
            const customerAppointments = this.appointments.filter(apt => 
                apt.customerName === `${customer.firstName} ${customer.lastName}`
            );
            const totalRevenue = customerAppointments.reduce((sum, apt) => sum + (apt.price || 0), 0);
            const lastVisit = customerAppointments.length > 0 
                ? customerAppointments.sort((a, b) => new Date(b.date) - new Date(a.date))[0].date
                : 'Never';

            return `
                <tr>
                    <td>
                        <input type="checkbox" class="form-check-input customer-checkbox" 
                               data-id="${customer.id}" 
                               ${this.selectedCustomers.includes(customer.id) ? 'checked' : ''}>
                    </td>
                    <td>
                        <div class="d-flex align-items-center">
                            <div class="customer-avatar me-3">
                                <i class="fas fa-user"></i>
                            </div>
                            <div>
                                <div class="fw-semibold">${customer.firstName} ${customer.lastName}</div>
                                <div class="text-muted small">${this.getCustomerTypeLabel(customer.customerType)}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div>
                            <div><i class="fas fa-envelope text-muted me-1"></i>${customer.email}</div>
                            <div><i class="fas fa-phone text-muted me-1"></i>${customer.phone}</div>
                        </div>
                    </td>
                    <td>
                        <span class="badge bg-primary">${customerAppointments.length}</span>
                    </td>
                    <td>
                        <span class="fw-semibold">$${totalRevenue.toLocaleString()}</span>
                    </td>
                    <td>
                        ${lastVisit === 'Never' ? '<span class="text-muted">Never</span>' : this.formatDate(lastVisit)}
                    </td>
                    <td>
                        <span class="badge ${this.getStatusBadgeClass(customer.status)}">
                            ${customer.status.toUpperCase()}
                        </span>
                    </td>
                    <td>
                        <div class="d-flex gap-1">
                            <button class="btn btn-sm btn-outline-primary" 
                                    onclick="customerManager.showCustomerDetails('${customer.id}')"
                                    title="View Details">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-warning" 
                                    onclick="customerManager.editCustomer('${customer.id}')"
                                    title="Edit">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" 
                                    onclick="customerManager.deleteCustomer('${customer.id}')"
                                    title="Delete">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        this.renderPagination();
        this.updateTableInfo();
    }

    renderPagination() {
        const pagination = document.getElementById('pagination');
        if (!pagination) return;

        const totalPages = Math.ceil(this.filteredCustomers.length / this.itemsPerPage);
        
        let paginationHTML = '';
        
        // Previous button
        paginationHTML += `
            <li class="page-item ${this.currentPage === 1 ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="customerManager.goToPage(${this.currentPage - 1}); return false;">Previous</a>
            </li>
        `;

        // Page numbers
        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <li class="page-item ${i === this.currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" onclick="customerManager.goToPage(${i}); return false;">${i}</a>
                </li>
            `;
        }

        // Next button
        paginationHTML += `
            <li class="page-item ${this.currentPage === totalPages ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="customerManager.goToPage(${this.currentPage + 1}); return false;">Next</a>
            </li>
        `;

        pagination.innerHTML = paginationHTML;
    }

    updateTableInfo() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endIndex = Math.min(this.currentPage * this.itemsPerPage, this.filteredCustomers.length);
        const totalRecords = this.filteredCustomers.length;

        document.getElementById('showingStart').textContent = startIndex;
        document.getElementById('showingEnd').textContent = endIndex;
        document.getElementById('totalRecords').textContent = totalRecords;
    }

    goToPage(page) {
        const totalPages = Math.ceil(this.filteredCustomers.length / this.itemsPerPage);
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page;
            this.renderCustomers();
        }
    }

    setupFilters() {
        // Add event listeners to individual checkboxes
        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('customer-checkbox')) {
                const customerId = e.target.dataset.id;
                if (e.target.checked) {
                    if (!this.selectedCustomers.includes(customerId)) {
                        this.selectedCustomers.push(customerId);
                    }
                } else {
                    this.selectedCustomers = this.selectedCustomers.filter(id => id !== customerId);
                }
                this.updateSelectAllCheckbox();
            }
        });
    }

    filterCustomers() {
        const searchTerm = document.getElementById('searchCustomer')?.value.toLowerCase() || '';
        const customerType = document.getElementById('customerType')?.value || '';
        const sortBy = document.getElementById('sortBy')?.value || 'name';

        this.filteredCustomers = this.customers.filter(customer => {
            const matchesSearch = !searchTerm || 
                customer.firstName.toLowerCase().includes(searchTerm) ||
                customer.lastName.toLowerCase().includes(searchTerm) ||
                customer.email.toLowerCase().includes(searchTerm) ||
                customer.phone.includes(searchTerm);

            const matchesType = !customerType || customer.customerType === customerType;

            return matchesSearch && matchesType;
        });

        // Sort customers
        this.filteredCustomers.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
                case 'date':
                    return new Date(b.registrationDate) - new Date(a.registrationDate);
                case 'appointments':
                    const aAppointments = this.appointments.filter(apt => 
                        apt.customerName === `${a.firstName} ${a.lastName}`
                    ).length;
                    const bAppointments = this.appointments.filter(apt => 
                        apt.customerName === `${b.firstName} ${b.lastName}`
                    ).length;
                    return bAppointments - aAppointments;
                case 'revenue':
                    const aRevenue = this.appointments.filter(apt => 
                        apt.customerName === `${a.firstName} ${a.lastName}`
                    ).reduce((sum, apt) => sum + (apt.price || 0), 0);
                    const bRevenue = this.appointments.filter(apt => 
                        apt.customerName === `${b.firstName} ${b.lastName}`
                    ).reduce((sum, apt) => sum + (apt.price || 0), 0);
                    return bRevenue - aRevenue;
                default:
                    return 0;
            }
        });

        this.currentPage = 1;
        this.renderCustomers();
    }

    toggleSelectAll() {
        const selectAll = document.getElementById('selectAll');
        const checkboxes = document.querySelectorAll('.customer-checkbox');
        
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAll.checked;
            const customerId = checkbox.dataset.id;
            
            if (selectAll.checked) {
                if (!this.selectedCustomers.includes(customerId)) {
                    this.selectedCustomers.push(customerId);
                }
            } else {
                this.selectedCustomers = this.selectedCustomers.filter(id => id !== customerId);
            }
        });
    }

    updateSelectAllCheckbox() {
        const selectAll = document.getElementById('selectAll');
        const checkboxes = document.querySelectorAll('.customer-checkbox');
        const checkedBoxes = document.querySelectorAll('.customer-checkbox:checked');
        
        if (checkboxes.length === 0) {
            selectAll.checked = false;
            selectAll.indeterminate = false;
        } else if (checkedBoxes.length === checkboxes.length) {
            selectAll.checked = true;
            selectAll.indeterminate = false;
        } else if (checkedBoxes.length === 0) {
            selectAll.checked = false;
            selectAll.indeterminate = false;
        } else {
            selectAll.checked = false;
            selectAll.indeterminate = true;
        }
    }

    saveCustomer() {
        const form = document.getElementById('customerForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const customerData = {
            id: this.selectedCustomer?.id || this.generateId(),
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            dateOfBirth: document.getElementById('dateOfBirth').value,
            customerType: document.getElementById('customerTypeSelect').value,
            address: document.getElementById('address').value,
            notes: document.getElementById('notes').value,
            registrationDate: this.selectedCustomer?.registrationDate || new Date().toISOString().split('T')[0],
            status: 'active'
        };

        if (this.selectedCustomer) {
            // Update existing customer
            const index = this.customers.findIndex(c => c.id === this.selectedCustomer.id);
            if (index !== -1) {
                this.customers[index] = customerData;
            }
        } else {
            // Add new customer
            this.customers.push(customerData);
        }

        this.saveCustomers();
        this.updateStats();
        this.filterCustomers();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('newCustomerModal'));
        modal.hide();
        
        this.resetCustomerForm();
        this.showNotification('Customer saved successfully!', 'success');
    }

    showCustomerDetails(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return;

        this.selectedCustomer = customer;
        const customerAppointments = this.appointments.filter(apt => 
            apt.customerName === `${customer.firstName} ${customer.lastName}`
        );
        const totalRevenue = customerAppointments.reduce((sum, apt) => sum + (apt.price || 0), 0);

        const detailsContainer = document.getElementById('customerDetails');
        detailsContainer.innerHTML = `
            <div class="row">
                <div class="col-md-4">
                    <div class="text-center mb-4">
                        <div class="customer-avatar-large mb-3">
                            <i class="fas fa-user"></i>
                        </div>
                        <h5>${customer.firstName} ${customer.lastName}</h5>
                        <span class="badge ${this.getStatusBadgeClass(customer.status)}">${customer.status.toUpperCase()}</span>
                    </div>
                    <div class="customer-info">
                        <h6>Contact Information</h6>
                        <div class="mb-2"><i class="fas fa-envelope text-muted me-2"></i>${customer.email}</div>
                        <div class="mb-2"><i class="fas fa-phone text-muted me-2"></i>${customer.phone}</div>
                        ${customer.dateOfBirth ? `<div class="mb-2"><i class="fas fa-birthday-cake text-muted me-2"></i>${this.formatDate(customer.dateOfBirth)}</div>` : ''}
                        ${customer.address ? `<div class="mb-2"><i class="fas fa-map-marker-alt text-muted me-2"></i>${customer.address}</div>` : ''}
                    </div>
                </div>
                <div class="col-md-8">
                    <div class="customer-stats mb-4">
                        <div class="row text-center">
                            <div class="col-4">
                                <div class="stat-value">${customerAppointments.length}</div>
                                <div class="stat-label">Total Appointments</div>
                            </div>
                            <div class="col-4">
                                <div class="stat-value">$${totalRevenue.toLocaleString()}</div>
                                <div class="stat-label">Total Revenue</div>
                            </div>
                            <div class="col-4">
                                <div class="stat-value">${this.getCustomerTypeLabel(customer.customerType)}</div>
                                <div class="stat-label">Customer Type</div>
                            </div>
                        </div>
                    </div>
                    
                    ${customer.notes ? `
                    <div class="customer-notes mb-4">
                        <h6>Notes</h6>
                        <p class="text-muted">${customer.notes}</p>
                    </div>
                    ` : ''}
                    
                    <div class="recent-appointments">
                        <h6>Recent Appointments</h6>
                        ${customerAppointments.length > 0 ? `
                            <div class="list-group">
                                ${customerAppointments.slice(0, 5).map(apt => `
                                    <div class="list-group-item">
                                        <div class="d-flex justify-content-between align-items-center">
                                            <div>
                                                <div class="fw-semibold">${apt.serviceName}</div>
                                                <div class="text-muted small">${apt.date} at ${apt.time}</div>
                                            </div>
                                            <div class="text-end">
                                                <div class="fw-semibold">$${apt.price}</div>
                                                <span class="badge ${this.getStatusBadgeClass(apt.status)}">${apt.status.toUpperCase()}</span>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : '<p class="text-muted">No appointments found.</p>'}
                    </div>
                </div>
            </div>
        `;

        const modal = new bootstrap.Modal(document.getElementById('customerDetailsModal'));
        modal.show();
    }

    editCustomer(customerId) {
        const customer = this.customers.find(c => c.id === customerId);
        if (!customer) return;

        this.selectedCustomer = customer;
        
        // Populate form
        document.getElementById('firstName').value = customer.firstName;
        document.getElementById('lastName').value = customer.lastName;
        document.getElementById('email').value = customer.email;
        document.getElementById('phone').value = customer.phone;
        document.getElementById('dateOfBirth').value = customer.dateOfBirth || '';
        document.getElementById('customerTypeSelect').value = customer.customerType;
        document.getElementById('address').value = customer.address || '';
        document.getElementById('notes').value = customer.notes || '';
        
        // Close details modal and open edit modal
        const detailsModal = bootstrap.Modal.getInstance(document.getElementById('customerDetailsModal'));
        detailsModal.hide();
        
        const editModal = new bootstrap.Modal(document.getElementById('newCustomerModal'));
        editModal.show();
        
        // Update save button
        const saveBtn = document.getElementById('saveCustomer');
        saveBtn.textContent = 'Update Customer';
    }

    deleteCustomer(customerId) {
        if (!customerId && !this.selectedCustomer) return;
        
        const customer = customerId ? this.customers.find(c => c.id === customerId) : this.selectedCustomer;
        if (!customer) return;

        if (confirm(`Are you sure you want to delete ${customer.firstName} ${customer.lastName}? This action cannot be undone.`)) {
            this.customers = this.customers.filter(c => c.id !== customer.id);
            this.saveCustomers();
            this.updateStats();
            this.filterCustomers();
            
            // Close modal if open
            const detailsModal = bootstrap.Modal.getInstance(document.getElementById('customerDetailsModal'));
            if (detailsModal) detailsModal.hide();
            
            this.showNotification('Customer deleted successfully!', 'success');
        }
    }

    showBulkEmailModal() {
        if (this.selectedCustomers.length === 0) {
            this.showNotification('Please select customers first!', 'warning');
            return;
        }

        document.getElementById('selectedCount').textContent = this.selectedCustomers.length;
        const modal = new bootstrap.Modal(document.getElementById('bulkEmailModal'));
        modal.show();
    }

    sendBulkEmail() {
        const subject = document.getElementById('emailSubject').value;
        const message = document.getElementById('emailMessage').value;
        
        if (!subject || !message) {
            this.showNotification('Please fill in all fields!', 'warning');
            return;
        }

        const selectedCustomerData = this.customers.filter(c => this.selectedCustomers.includes(c.id));
        
        // Simulate sending emails
        this.showNotification(`Sending emails to ${selectedCustomerData.length} customers...`, 'info');
        
        setTimeout(() => {
            this.showNotification('Bulk email sent successfully!', 'success');
            
            // Close modal and reset form
            const modal = bootstrap.Modal.getInstance(document.getElementById('bulkEmailModal'));
            modal.hide();
            document.getElementById('bulkEmailForm').reset();
        }, 2000);
    }

    exportCustomers() {
        const csvContent = this.generateCSV();
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `customers_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Customers exported successfully!', 'success');
    }

    generateCSV() {
        const headers = ['Name', 'Email', 'Phone', 'Customer Type', 'Registration Date', 'Total Appointments', 'Total Revenue', 'Status'];
        const rows = this.filteredCustomers.map(customer => {
            const customerAppointments = this.appointments.filter(apt => 
                apt.customerName === `${customer.firstName} ${customer.lastName}`
            );
            const totalRevenue = customerAppointments.reduce((sum, apt) => sum + (apt.price || 0), 0);
            
            return [
                `${customer.firstName} ${customer.lastName}`,
                customer.email,
                customer.phone,
                this.getCustomerTypeLabel(customer.customerType),
                customer.registrationDate,
                customerAppointments.length,
                `$${totalRevenue}`,
                customer.status
            ];
        });

        return [headers, ...rows].map(row => 
            Array.isArray(row) ? row.map(field => `"${field}"`).join(',') : row
        ).join('\n');
    }

    refreshCustomers() {
        this.filterCustomers();
        this.showNotification('Customer list refreshed!', 'info');
    }

    resetCustomerForm() {
        const form = document.getElementById('customerForm');
        if (form) {
            form.reset();
        }
        
        // Reset save button
        const saveBtn = document.getElementById('saveCustomer');
        saveBtn.textContent = 'Save Customer';
        
        this.selectedCustomer = null;
    }

    // Utility methods
    getCustomerTypeLabel(type) {
        const labels = {
            'regular': 'Regular Customer',
            'vip': 'VIP Customer',
            'new': 'New Customer'
        };
        return labels[type] || 'Regular Customer';
    }

    getStatusBadgeClass(status) {
        const classes = {
            'active': 'bg-success',
            'inactive': 'bg-secondary',
            'suspended': 'bg-warning'
        };
        return classes[status] || 'bg-secondary';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }

    generateId() {
        return 'cust_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    loadCustomers() {
        const stored = localStorage.getItem('bookingsuite_customers');
        return stored ? JSON.parse(stored) : [];
    }

    saveCustomers() {
        localStorage.setItem('bookingsuite_customers', JSON.stringify(this.customers));
    }

    loadAppointments() {
        const stored = localStorage.getItem('bookingsuite_appointments');
        return stored ? JSON.parse(stored) : [];
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Initialize customer manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.customerManager = new CustomerManager();
});