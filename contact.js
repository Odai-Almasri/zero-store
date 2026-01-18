// Contact Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Show success message
    showSuccessMessage(formData);
    
    // Reset form
    contactForm.reset();
}

function validateForm(data) {
    if (!data.name.trim()) {
        alert('Please enter your name.');
        return false;
    }
    
    if (!data.email.trim() || !isValidEmail(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!data.subject) {
        alert('Please select a subject.');
        return false;
    }
    
    if (!data.message.trim()) {
        alert('Please enter your message.');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage(data) {
    const message = `Thank you for contacting us, ${data.name}!\n\n` +
                   `We have received your message regarding "${data.subject}" ` +
                   `and will get back to you at ${data.email} as soon as possible.\n\n` +
                   `Have a great day!`;
    
    alert(message);
    
    // Optional: Log to console (in real app, this would send to a server)
    console.log('Form submitted:', data);
}
