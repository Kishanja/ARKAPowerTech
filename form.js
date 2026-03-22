// ============================================
// ARKA Power TECH - Form Handling JavaScript
// Professional Form Validation & WhatsApp Integration
// Version: 2.0 | Complete & Optimized
// ============================================

// ============================================
// Wait for DOM to be fully loaded
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // Initialize all forms
    initContactForm();
    initFranchiseEnquiry();
    initNewsletterForm();
    initQuoteForm();
    initServiceRequestForm();
    
    console.log('ARKA Power TECH - Forms initialized successfully');
});

// ============================================
// Global Configuration
// ============================================
const ARKA_CONFIG = {
    whatsappNumber: '918619852591',  // Your WhatsApp number with country code
    companyName: 'ARKA Power TECH',
    adminEmail: 'info@arkapowertech.com',
    supportEmail: 'support@arkapowertech.com',
    adminPhone: '+91 8619852591'
};

// ============================================
// Contact Form Handler with WhatsApp Integration
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('fullname')?.value?.trim() || '',
            phone: document.getElementById('phone')?.value?.trim() || '',
            email: document.getElementById('email')?.value?.trim() || '',
            city: document.getElementById('city')?.value?.trim() || '',
            service: document.getElementById('service')?.value || '',
            budget: document.getElementById('budget')?.value || '',
            message: document.getElementById('message')?.value?.trim() || ''
        };
        
        // Validate
        if (!validateForm(formData)) {
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Send to WhatsApp
            await sendWhatsAppMessage(formData, 'contact');
            
            // Save to localStorage
            saveToLocalStorage(formData, 'contact');
            
            // Show success message
            showToast('✅ Thank you! Our solar expert will contact you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
        } catch (error) {
            console.error('Form submission error:', error);
            showToast('⚠️ Something went wrong. Please call us directly at ' + ARKA_CONFIG.adminPhone, 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// Franchise Enquiry Handler
// ============================================
function initFranchiseEnquiry() {
    // Handle franchise button clicks
    const franchiseButtons = document.querySelectorAll('.franchise-enquiry, .franchise-btn, .elite-enquiry, .franchise-wa-btn');
    
    franchiseButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get plan info
            let planName = 'Franchise Partner';
            let planPrice = 'Contact for Price';
            
            const card = this.closest('.franchise-plan-card, .elite-card, .franchise-card');
            if (card) {
                const titleElem = card.querySelector('h3');
                if (titleElem) planName = titleElem.innerText;
                const priceElem = card.querySelector('.price, .plan-price .price');
                if (priceElem) planPrice = priceElem.innerText;
            }
            
            // Get data attributes if present
            planName = this.getAttribute('data-plan') || planName;
            planPrice = this.getAttribute('data-price') || planPrice;
            
            // Create franchise enquiry data
            const formData = {
                name: '',
                phone: '',
                email: '',
                planName: planName,
                planPrice: planPrice,
                enquiryType: 'franchise',
                timestamp: new Date().toISOString()
            };
            
            // Send to WhatsApp
            sendWhatsAppMessage(formData, 'franchise');
            
            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                // Pre-fill service field if exists
                const serviceField = document.getElementById('service');
                if (serviceField) {
                    serviceField.value = `Franchise: ${planName}`;
                    serviceField.style.borderColor = '#2a9d8f';
                    setTimeout(() => {
                        serviceField.style.borderColor = '';
                    }, 2000);
                }
            }
            
            showToast(`📞 Franchise enquiry for ${planName} recorded! We'll contact you soon.`, 'info');
        });
    });
}

// ============================================
// Newsletter Form Handler
// ============================================
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form, #newsletterForm');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput?.value?.trim() || '';
        
        if (!email) {
            showToast('Please enter your email address', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }
        
        // Save to localStorage
        const subscriber = {
            email: email,
            date: new Date().toISOString(),
            source: window.location.href
        };
        
        let subscribers = JSON.parse(localStorage.getItem('arka_newsletter') || '[]');
        subscribers.push(subscriber);
        localStorage.setItem('arka_newsletter', JSON.stringify(subscribers));
        
        // Show success
        const btn = this.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        emailInput.value = '';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 3000);
        
        showToast('🎉 Thank you for subscribing! Stay tuned for updates.', 'success');
    });
}

// ============================================
// Quote Request Form
// ============================================
function initQuoteForm() {
    const quoteForm = document.getElementById('quoteForm');
    if (!quoteForm) return;
    
    quoteForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name')?.value?.trim() || '',
            phone: document.getElementById('phone')?.value?.trim() || '',
            email: document.getElementById('email')?.value?.trim() || '',
            address: document.getElementById('address')?.value?.trim() || '',
            roofType: document.getElementById('roofType')?.value || '',
            monthlyBill: document.getElementById('monthlyBill')?.value || '',
            message: document.getElementById('message')?.value?.trim() || '',
            enquiryType: 'quote'
        };
        
        if (!formData.name || !formData.phone) {
            showToast('Please enter your name and phone number', 'error');
            return;
        }
        
        const submitBtn = quoteForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            await sendWhatsAppMessage(formData, 'quote');
            saveToLocalStorage(formData, 'quote');
            showToast('✅ Quote request sent! We\'ll prepare a customized solution for you.', 'success');
            quoteForm.reset();
        } catch (error) {
            showToast('Error sending request. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// Service Request Form
// ============================================
function initServiceRequestForm() {
    const serviceForm = document.getElementById('serviceForm');
    if (!serviceForm) return;
    
    serviceForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name')?.value?.trim() || '',
            phone: document.getElementById('phone')?.value?.trim() || '',
            email: document.getElementById('email')?.value?.trim() || '',
            serviceType: document.getElementById('serviceType')?.value || '',
            preferredDate: document.getElementById('preferredDate')?.value || '',
            message: document.getElementById('message')?.value?.trim() || '',
            enquiryType: 'service'
        };
        
        if (!formData.name || !formData.phone || !formData.serviceType) {
            showToast('Please fill all required fields', 'error');
            return;
        }
        
        const submitBtn = serviceForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            await sendWhatsAppMessage(formData, 'service');
            saveToLocalStorage(formData, 'service');
            showToast('✅ Service request sent! We\'ll confirm your appointment soon.', 'success');
            serviceForm.reset();
        } catch (error) {
            showToast('Error sending request. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// WhatsApp Message Sender
// ============================================
async function sendWhatsAppMessage(formData, type) {
    const now = new Date();
    const timestamp = now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const date = now.toLocaleDateString('en-IN');
    const time = now.toLocaleTimeString('en-IN');
    const enquiryId = `ARKA-${Date.now().toString().slice(-8)}`;
    
    // Get IP address (optional)
    let ip = 'Unable to fetch';
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        ip = data.ip;
    } catch (e) {
        ip = 'Unable to fetch';
    }
    
    // Build message based on enquiry type
    let message = '';
    
    if (type === 'contact') {
        message = buildContactMessage(formData, timestamp, date, time, enquiryId, ip);
    } else if (type === 'franchise') {
        message = buildFranchiseMessage(formData, timestamp, date, time, enquiryId, ip);
    } else if (type === 'quote') {
        message = buildQuoteMessage(formData, timestamp, date, time, enquiryId, ip);
    } else if (type === 'service') {
        message = buildServiceMessage(formData, timestamp, date, time, enquiryId, ip);
    } else {
        message = buildGeneralMessage(formData, timestamp, date, time, enquiryId, ip);
    }
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${ARKA_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    return true;
}

// ============================================
// Build Contact Message
// ============================================
function buildContactMessage(data, timestamp, date, time, enquiryId, ip) {
    let message = `🏢 *ARKA POWER TECH - NEW ENQUIRY* 🏢\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📅 *ENQUIRY DETAILS:*\n`;
    message += `   📆 Date: ${date}\n`;
    message += `   ⏰ Time: ${time}\n`;
    message += `   🔢 Enquiry ID: ${enquiryId}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *CUSTOMER INFORMATION:*\n`;
    message += `   🧑 Name: ${data.name || 'Not provided'}\n`;
    message += `   📞 Phone: ${data.phone || 'Not provided'}\n`;
    message += `   📧 Email: ${data.email || 'Not provided'}\n`;
    message += `   📍 City: ${data.city || 'Not provided'}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🔧 *SERVICE DETAILS:*\n`;
    message += `   📋 Service: ${data.service || 'General Enquiry'}\n`;
    message += `   💰 Budget: ${data.budget || 'Not specified'}\n\n`;
    
    if (data.message) {
        message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
        message += `💬 *CUSTOMER MESSAGE:*\n`;
        message += `   "${data.message}"\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🌐 *TECHNICAL DETAILS:*\n`;
    message += `   🌍 IP Address: ${ip}\n`;
    message += `   📱 Source: Website Contact Form\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `⚡ *LEAD STATUS:* 🔴 NEW LEAD - HIGH PRIORITY\n`;
    message += `📞 *ACTION REQUIRED:* Contact customer within 2 hours\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `_This is an automated enquiry from ARKA Power TECH website._`;
    
    return message;
}

// ============================================
// Build Franchise Message
// ============================================
function buildFranchiseMessage(data, timestamp, date, time, enquiryId, ip) {
    let message = `🏢 *ARKA POWER TECH - FRANCHISE ENQUIRY* 🏢\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📅 *ENQUIRY DETAILS:*\n`;
    message += `   📆 Date: ${date}\n`;
    message += `   ⏰ Time: ${time}\n`;
    message += `   🔢 Enquiry ID: ${enquiryId}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🤝 *FRANCHISE DETAILS:*\n`;
    message += `   📋 Plan: ${data.planName || 'Franchise Partner'}\n`;
    message += `   💰 Investment: ${data.planPrice || 'Contact for Price'}\n\n`;
    
    if (data.name || data.phone || data.email) {
        message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
        message += `👤 *CUSTOMER INFORMATION:*\n`;
        if (data.name) message += `   🧑 Name: ${data.name}\n`;
        if (data.phone) message += `   📞 Phone: ${data.phone}\n`;
        if (data.email) message += `   📧 Email: ${data.email}\n`;
        message += `\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `⚡ *LEAD STATUS:* 🔴 NEW FRANCHISE LEAD\n`;
    message += `📞 *ACTION REQUIRED:* Call back within 2 hours\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `_This is an automated franchise enquiry from ARKA Power TECH website._`;
    
    return message;
}

// ============================================
// Build Quote Message
// ============================================
function buildQuoteMessage(data, timestamp, date, time, enquiryId, ip) {
    let message = `🏢 *ARKA POWER TECH - QUOTE REQUEST* 🏢\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📅 *ENQUIRY DETAILS:*\n`;
    message += `   📆 Date: ${date}\n`;
    message += `   ⏰ Time: ${time}\n`;
    message += `   🔢 Enquiry ID: ${enquiryId}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *CUSTOMER INFORMATION:*\n`;
    message += `   🧑 Name: ${data.name || 'Not provided'}\n`;
    message += `   📞 Phone: ${data.phone || 'Not provided'}\n`;
    message += `   📧 Email: ${data.email || 'Not provided'}\n`;
    message += `   📍 Address: ${data.address || 'Not provided'}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🔧 *SOLUTION DETAILS:*\n`;
    message += `   🏠 Roof Type: ${data.roofType || 'Not specified'}\n`;
    message += `   💰 Monthly Bill: ${data.monthlyBill || 'Not specified'}\n\n`;
    
    if (data.message) {
        message += `💬 *ADDITIONAL NOTES:*\n`;
        message += `   "${data.message}"\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `⚡ *QUOTE STATUS:* 🔴 NEW QUOTE REQUEST\n`;
    message += `📞 *ACTION REQUIRED:* Prepare quote and contact customer\n`;
    
    return message;
}

// ============================================
// Build Service Message
// ============================================
function buildServiceMessage(data, timestamp, date, time, enquiryId, ip) {
    let message = `🏢 *ARKA POWER TECH - SERVICE REQUEST* 🏢\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📅 *ENQUIRY DETAILS:*\n`;
    message += `   📆 Date: ${date}\n`;
    message += `   ⏰ Time: ${time}\n`;
    message += `   🔢 Enquiry ID: ${enquiryId}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *CUSTOMER INFORMATION:*\n`;
    message += `   🧑 Name: ${data.name || 'Not provided'}\n`;
    message += `   📞 Phone: ${data.phone || 'Not provided'}\n`;
    message += `   📧 Email: ${data.email || 'Not provided'}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `🔧 *SERVICE DETAILS:*\n`;
    message += `   📋 Service: ${data.serviceType || 'Not specified'}\n`;
    message += `   📅 Preferred Date: ${data.preferredDate || 'Not specified'}\n\n`;
    
    if (data.message) {
        message += `💬 *CUSTOMER MESSAGE:*\n`;
        message += `   "${data.message}"\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `⚡ *SERVICE STATUS:* 🔴 NEW SERVICE REQUEST\n`;
    message += `📞 *ACTION REQUIRED:* Confirm appointment with customer\n`;
    
    return message;
}

// ============================================
// Build General Message
// ============================================
function buildGeneralMessage(data, timestamp, date, time, enquiryId, ip) {
    let message = `🏢 *ARKA POWER TECH - NEW ENQUIRY* 🏢\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📅 *ENQUIRY DETAILS:*\n`;
    message += `   📆 Date: ${date}\n`;
    message += `   ⏰ Time: ${time}\n`;
    message += `   🔢 Enquiry ID: ${enquiryId}\n\n`;
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *CUSTOMER INFORMATION:*\n`;
    message += `   🧑 Name: ${data.name || 'Not provided'}\n`;
    message += `   📞 Phone: ${data.phone || 'Not provided'}\n`;
    message += `   📧 Email: ${data.email || 'Not provided'}\n\n`;
    
    if (data.message) {
        message += `💬 *MESSAGE:*\n`;
        message += `   "${data.message}"\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    message += `⚡ *STATUS:* 🔴 NEW LEAD\n`;
    
    return message;
}

// ============================================
// Form Validation
// ============================================
function validateForm(formData) {
    if (!formData.name || formData.name.trim() === '') {
        showToast('Please enter your full name', 'error');
        return false;
    }
    
    if (formData.name.length < 2) {
        showToast('Please enter a valid name (minimum 2 characters)', 'error');
        return false;
    }
    
    if (!formData.phone || formData.phone.trim() === '') {
        showToast('Please enter your phone number', 'error');
        return false;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone)) {
        showToast('Please enter a valid 10-digit mobile number (starts with 6-9)', 'error');
        return false;
    }
    
    if (formData.email && formData.email.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showToast('Please enter a valid email address', 'error');
            return false;
        }
    }
    
    return true;
}

// ============================================
// Save to Local Storage
// ============================================
function saveToLocalStorage(formData, type) {
    let storageKey = 'arka_enquiries';
    if (type === 'contact') storageKey = 'arka_contact_enquiries';
    else if (type === 'franchise') storageKey = 'arka_franchise_enquiries';
    else if (type === 'quote') storageKey = 'arka_quote_requests';
    else if (type === 'service') storageKey = 'arka_service_requests';
    
    let enquiries = JSON.parse(localStorage.getItem(storageKey) || '[]');
    enquiries.push({
        ...formData,
        enquiryType: type,
        timestamp: new Date().toISOString(),
        page: window.location.href,
        enquiryId: `ARKA-${Date.now().toString().slice(-8)}`
    });
    localStorage.setItem(storageKey, JSON.stringify(enquiries));
    console.log(`${type} enquiry saved:`, formData);
}

// ============================================
// Toast Notification System
// ============================================
function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-message');
    if (existingToast) existingToast.remove();
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    
    // Set icon based on type
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            toast.style.background = '#2a9d8f';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            toast.style.background = '#e76f51';
            break;
        case 'info':
            icon = '<i class="fas fa-info-circle"></i>';
            toast.style.background = '#f4a261';
            break;
        default:
            icon = '<i class="fas fa-bell"></i>';
            toast.style.background = '#2a9d8f';
    }
    
    toast.innerHTML = `${icon} <span>${message}</span>`;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        color: white;
        padding: 14px 24px;
        border-radius: 50px;
        font-weight: 500;
        z-index: 9999;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.9rem;
        max-width: 350px;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// Export for use in other files
// ============================================
window.ARKAForms = {
    sendWhatsAppMessage,
    showToast,
    validateForm,
    saveToLocalStorage
};