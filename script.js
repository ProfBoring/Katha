// ==================== VIDEO CONTROL ====================
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('heroVideo');
    
    if (video) {
        // Attempt to autoplay the video
        const playPromise = video.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('Video autoplay started successfully');
                })
                .catch(error => {
                    console.log('Autoplay prevented. User interaction required:', error);
                    // Fallback: play on user interaction
                    document.addEventListener('click', () => {
                        video.play();
                    }, { once: true });
                });
        }
        
        // When video ends, pause on last frame (keeps it static)
        video.addEventListener('ended', () => {
            video.pause();
            console.log('Video ended - holding on last frame');
        });
        
        // Error handling
        video.addEventListener('error', (e) => {
            console.error('Video loading error:', e);
        });
    }
});

// ==================== SMOOTH SCROLLING ====================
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

// ==================== FORM SWITCHING ====================
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');
const showLoginLink = document.getElementById('showLogin');
const showSignupLink = document.getElementById('showSignup');

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
});

showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
});

// ==================== FORM VALIDATION ====================

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (flexible for international formats)
const phoneRegex = /^[\d\s\-\+\(\)]+$/;

// Password strength validation (min 8 chars, at least 1 letter and 1 number)
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

// Input validation helper
function validateInput(input, validationFn, errorMessage) {
    const value = input.value.trim();
    
    if (!value) {
        showError(input, 'This field is required');
        return false;
    }
    
    if (validationFn && !validationFn(value)) {
        showError(input, errorMessage);
        return false;
    }
    
    clearError(input);
    return true;
}

function showError(input, message) {
    clearError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'input-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#C1554D';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.style.paddingLeft = '1.5rem';
    
    input.parentElement.appendChild(errorDiv);
    input.style.borderColor = '#C1554D';
}

function clearError(input) {
    const errorDiv = input.parentElement.querySelector('.input-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    input.style.borderColor = '';
}

// Real-time validation on blur
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim()) {
            validateField(input);
        }
    });
    
    input.addEventListener('input', () => {
        if (input.parentElement.querySelector('.input-error')) {
            validateField(input);
        }
    });
});

function validateField(input) {
    const { type, name } = input;
    
    switch(name) {
        case 'email':
            return validateInput(
                input, 
                (val) => emailRegex.test(val), 
                'Please enter a valid email address'
            );
        case 'mobile':
            return validateInput(
                input, 
                (val) => phoneRegex.test(val) && val.length >= 10, 
                'Please enter a valid phone number'
            );
        case 'password':
            return validateInput(
                input, 
                (val) => passwordRegex.test(val), 
                'Password must be at least 8 characters with letters and numbers'
            );
        case 'fullName':
            return validateInput(
                input, 
                (val) => val.length >= 2, 
                'Please enter your full name'
            );
        default:
            return validateInput(input, null, '');
    }
}

// Sign Up Form Submission
document.getElementById('signup').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('signupEmail');
    const mobile = document.getElementById('mobile');
    const password = document.getElementById('signupPassword');
    
    const isValidName = validateField(fullName);
    const isValidEmail = validateField(email);
    const isValidMobile = validateField(mobile);
    const isValidPassword = validateField(password);
    
    if (isValidName && isValidEmail && isValidMobile && isValidPassword) {
        console.log('Sign up form valid:', {
            fullName: fullName.value,
            email: email.value,
            mobile: mobile.value
        });
        
        // Success feedback
        alert('Sign up successful! (Demo mode - no backend connected)');
        e.target.reset();
    }
});

// Login Form Submission
document.getElementById('login').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    
    const isValidEmail = validateField(email);
    const isValidPassword = validateInput(password, null, '');
    
    if (isValidEmail && isValidPassword) {
        console.log('Login form valid:', {
            email: email.value
        });
        
        // Success feedback
        alert('Login successful! (Demo mode - no backend connected)');
        e.target.reset();
    }
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe auth section for scroll animation
const authSection = document.querySelector('.auth-section');
if (authSection) {
    authSection.style.opacity = '0';
    authSection.style.transform = 'translateY(30px)';
    authSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(authSection);
}
