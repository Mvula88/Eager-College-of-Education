// ===== Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile nav when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.btn-apply)');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Navbar Background on Scroll =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// ===== Registration Form - WhatsApp Submission =====
const registrationForm = document.getElementById('registrationForm');

registrationForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        idNumber: document.getElementById('idNumber').value.trim(),
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim() || 'Not provided',
        previousSchool: document.getElementById('previousSchool').value.trim(),
        highestQualification: document.getElementById('highestQualification').value,
        program: document.getElementById('program').value,
        session: document.getElementById('session').value,
        intake: document.getElementById('intake').value,
        hostel: document.getElementById('hostel').checked ? 'Yes' : 'No',
        additionalInfo: document.getElementById('additionalInfo').value.trim() || 'None'
    };

    // Validate required fields
    if (!formData.fullName || !formData.idNumber || !formData.dob || !formData.gender ||
        !formData.phone || !formData.previousSchool || !formData.highestQualification ||
        !formData.program || !formData.session || !formData.intake) {
        alert('Please fill in all required fields marked with *');
        return;
    }

    // Format date of birth
    const dobFormatted = formatDate(formData.dob);

    // Create the WhatsApp message
    const message = `*ONLINE REGISTRATION*
Eager College of Education
==============================

*PERSONAL DETAILS*
Full Name: ${formData.fullName}
ID Number: ${formData.idNumber}
Date of Birth: ${dobFormatted}
Gender: ${formData.gender}
Phone: ${formData.phone}
Email: ${formData.email}

*EDUCATIONAL BACKGROUND*
Previous School: ${formData.previousSchool}
Highest Qualification: ${formData.highestQualification}

*PROGRAM SELECTION*
Program: ${formData.program}
Session: ${formData.session}
Intake: ${formData.intake}

*ADDITIONAL INFORMATION*
Hostel Required: ${formData.hostel}
Additional Info: ${formData.additionalInfo}

==============================
_Submitted via Online Registration Form_`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp number (Namibia country code: 264)
    const whatsappNumber = '264817595266';

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Confirmation dialog
    const confirmSubmit = confirm(
        `You are about to submit your application to Eager College of Education via WhatsApp.\n\n` +
        `Name: ${formData.fullName}\n` +
        `Program: ${formData.program}\n` +
        `Session: ${formData.session}\n\n` +
        `Click OK to proceed to WhatsApp.`
    );

    if (confirmSubmit) {
        // Open WhatsApp in new tab
        window.open(whatsappURL, '_blank');

        // Show success message
        showSuccessMessage();

        // Reset form
        registrationForm.reset();
    }
});

// Format date helper function
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
}

// Show success message
function showSuccessMessage() {
    const formActions = document.querySelector('.form-actions');

    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <p>Your application is ready to be sent via WhatsApp!</p>
        <p class="small">Complete the submission in WhatsApp to finish your application.</p>
    `;

    // Add styles
    successDiv.style.cssText = `
        background-color: #d4edda;
        color: #155724;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        margin-top: 20px;
        animation: fadeIn 0.5s ease;
    `;

    // Add animation keyframes
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .success-message i {
            font-size: 40px;
            margin-bottom: 10px;
            color: #28a745;
        }
        .success-message p {
            margin: 5px 0;
        }
        .success-message .small {
            font-size: 14px;
            color: #666;
        }
    `;
    document.head.appendChild(styleSheet);

    // Remove existing success messages
    const existingSuccess = document.querySelector('.success-message');
    if (existingSuccess) {
        existingSuccess.remove();
    }

    // Add success message
    formActions.appendChild(successDiv);

    // Remove after 10 seconds
    setTimeout(() => {
        successDiv.style.animation = 'fadeIn 0.5s ease reverse';
        setTimeout(() => successDiv.remove(), 500);
    }, 10000);
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.stat-item, .program-card, .gallery-item, .info-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Add animation class styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animationStyles);

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (target === 5 ? '.0' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (target === 5 ? '.0' : '+');
        }
    }, 16);
}

// Observe stats section for counter animation
const statsSection = document.querySelector('.stats-section');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text);
                if (!isNaN(number) && !stat.classList.contains('animated')) {
                    stat.classList.add('animated');
                    if (text.includes('.')) {
                        animateCounter(stat, 5);
                    } else {
                        animateCounter(stat, number);
                    }
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===== Form Input Validation Feedback =====
const formInputs = document.querySelectorAll('.register-form input, .register-form select, .register-form textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
            this.style.borderColor = '#dc3545';
        } else if (this.value.trim()) {
            this.style.borderColor = '#28a745';
        }
    });

    input.addEventListener('focus', function() {
        this.style.borderColor = '#d4a853';
    });
});

// ===== Phone Number Formatting =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        if (value.length >= 3) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        }
        if (value.length >= 7) {
            value = value.slice(0, 7) + ' ' + value.slice(7);
        }
        e.target.value = value;
    });
}

// ===== ID Number Validation =====
const idInput = document.getElementById('idNumber');
if (idInput) {
    idInput.addEventListener('input', function(e) {
        // Allow only numbers and limit to 11 characters (Namibian ID format)
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 11);
    });
}

console.log('Eager College of Education website loaded successfully!');
