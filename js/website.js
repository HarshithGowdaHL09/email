/**
 * website.js
 * Handles the simplified email form
 */

// ============================================
// DOM Elements
// ============================================
const emailForm = document.getElementById('emailForm');
const messageInput = document.getElementById('messageText');
const statusMessage = document.getElementById('statusMessage');

// ============================================
// Form Submission
// ============================================
if (emailForm) {
    emailForm.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Clear previous status messages
    clearStatusMessage();

    // Get the message
    const message = messageInput.value.trim();

    // Validate message
    if (!message) {
        showStatus('Please enter a message', 'error');
        return;
    }

    if (message.length < 5) {
        showStatus('Message must be at least 5 characters long', 'error');
        return;
    }

    // Show sending status
    showStatus('Sending...', 'sending');

    // Disable the button while sending
    const sendButton = emailForm.querySelector('.send-button');
    sendButton.disabled = true;

    // Send the email
    sendEmail(message, (success, resultMessage) => {
        // Re-enable the button
        sendButton.disabled = false;

        if (success) {
            showStatus(resultMessage, 'success');
            emailForm.reset();
        } else {
            showStatus(resultMessage, 'error');
        }
    });
}

/**
 * Show status message
 */
function showStatus(message, type) {
    if (statusMessage) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message show ${type}`;
    }
}

/**
 * Clear status message
 */
function clearStatusMessage() {
    if (statusMessage) {
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
    }
}
