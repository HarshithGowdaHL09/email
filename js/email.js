/**
 * email.js
 * Handles EmailJS integration for contact form email sending
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://www.emailjs.com/
 * 2. Sign up for a free account
 * 3. Connect your email service (Gmail, Outlook, etc.)
 * 4. Get your Public Key, Service ID, and Template ID
 * 5. Replace the placeholders below with your actual keys
 * 6. DO NOT commit these keys to version control
 * 7. For production, use environment variables or store keys securely
 */

// ============================================
// EmailJS Configuration Placeholders
// ============================================

// PLACEHOLDER: Replace with your EmailJS Public Key
// Get it from: https://dashboard.emailjs.com/admin/account
const EMAILJS_PUBLIC_KEY = '3jgehrzUUCeSOvYxP';

// PLACEHOLDER: Replace with your Service ID
// Get it from: https://dashboard.emailjs.com/admin/settings
const EMAILJS_SERVICE_ID = 'service_939v9el';

// PLACEHOLDER: Replace with your Template ID
// Get it from: https://dashboard.emailjs.com/admin/templates
const EMAILJS_TEMPLATE_ID = 'template_4s1xh0l';

// ============================================
// EmailJS Initialization
// ============================================

/**
 * Initialize EmailJS library
 * This function should be called once when the page loads
 */
function initializeEmailJS() {
    // Check if EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        console.warn('EmailJS library not loaded. Please add EmailJS script to HTML.');
        return false;
    }

    // Initialize EmailJS with your public key
    try {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log('EmailJS initialized successfully');
        return true;
    } catch (error) {
        console.error('Failed to initialize EmailJS:', error);
        return false;
    }
}

// ============================================
// Send Email Function
// ============================================

/**
 * Send email using EmailJS
 * @param {Object} formData - Form data object
 * @param {String} formData.name - Sender's name
 * @param {String} formData.email - Sender's email
 * @param {String} formData.subject - Email subject
 * @param {String} formData.message - Email message
 * @param {Function} callback - Callback function(success, message)
 */
function sendEmail(message, callback) {
    // Validate configuration
    if (!isEmailJSConfigured()) {
        console.error('EmailJS is not configured. Please set up your API keys.');
        callback(false, 'Email service is not configured. Please contact the administrator.');
        return;
    }

    // Initialize EmailJS if not already done
    if (typeof emailjs === 'undefined') {
        loadEmailJSLibrary(() => {
            initializeEmailJS();
            sendEmailWithEmailJS(message, callback);
        });
        return;
    }

    sendEmailWithEmailJS(message, callback);
}

/**
 * Send email using EmailJS service
 * @private
 */
function sendEmailWithEmailJS(message, callback) {
    // Prepare template parameters
    const templateParams = {
        // Template parameter names should match your EmailJS template
        to_email: 'hlharshithgowda5@gmail.com', // Change this to your email
        message: message
    };

    // Send email
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(
            function (response) {
                console.log('Email sent successfully:', response);
                callback(true, 'Your message has been sent successfully! We will get back to you soon.');
            },
            function (error) {
                console.error('Failed to send email:', error);
                // Provide user-friendly error message
                let errorMessage = 'Failed to send message. Please try again later.';
                if (error.text) {
                    errorMessage = 'Error: ' + error.text;
                }
                callback(false, errorMessage);
            }
        );
}

/**
 * Check if EmailJS is properly configured
 * @returns {Boolean}
 */
function isEmailJSConfigured() {
    // Check if all required keys are configured (not placeholders)
    return (
        EMAILJS_PUBLIC_KEY !== 'YOUR_EMAILJS_PUBLIC_KEY_HERE' &&
        EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID_HERE' &&
        EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID_HERE' &&
        EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID
    );
}

/**
 * Load EmailJS library from CDN
 * @param {Function} callback - Callback when library is loaded
 */
function loadEmailJSLibrary(callback) {
    if (typeof emailjs !== 'undefined') {
        // Already loaded
        callback();
        return;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';

    script.onload = function () {
        console.log('EmailJS library loaded from CDN');
        callback();
    };

    script.onerror = function () {
        console.error('Failed to load EmailJS library from CDN');
        callback();
    };

    document.head.appendChild(script);
}

/**
 * Set EmailJS configuration at runtime (for advanced use)
 * @param {String} publicKey - EmailJS Public Key
 * @param {String} serviceId - EmailJS Service ID
 * @param {String} templateId - EmailJS Template ID
 */
function setEmailJSConfig(publicKey, serviceId, templateId) {
    EMAILJS_PUBLIC_KEY = publicKey;
    EMAILJS_SERVICE_ID = serviceId;
    EMAILJS_TEMPLATE_ID = templateId;

    // Re-initialize EmailJS with new keys
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        console.log('EmailJS configuration updated and re-initialized');
    }
}

// ============================================
// Auto-initialize EmailJS when page loads
// ============================================

// Load EmailJS library on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        loadEmailJSLibrary(() => {
            if (isEmailJSConfigured()) {
                initializeEmailJS();
            } else {
                console.log('EmailJS configuration placeholders detected. Replace with your actual keys to enable email sending.');
            }
        });
    });
} else {
    // DOM is already loaded
    loadEmailJSLibrary(() => {
        if (isEmailJSConfigured()) {
            initializeEmailJS();
        } else {
            console.log('EmailJS configuration placeholders detected. Replace with your actual keys to enable email sending.');
        }
    });
}
