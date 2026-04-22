
function showError(input, errorElement, message) {
    input.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}


function clearError(input, errorElement) {
    input.classList.remove('invalid');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


const contactForm = document.getElementById('contactForm');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const categoryInput = document.getElementById('category');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const categoryError = document.getElementById('categoryError');
    const messageError = document.getElementById('messageError');

    // Validation function for contact form
    function validateContactForm() {
        let isValid = true;

        // Validation 1: Full Name - required, min 2 characters
        if (nameInput.value.trim().length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters long');
            isValid = false;
        } else {
            clearError(nameInput, nameError);
        }

        // Validation 2: Email - valid email format
        if (!isValidEmail(emailInput.value.trim())) {
            showError(emailInput, emailError, 'Please enter a valid email address (e.g., name@example.com)');
            isValid = false;
        } else {
            clearError(emailInput, emailError);
        }

        // Validation 3: Category - must select an option
        if (categoryInput.value === '') {
            showError(categoryInput, categoryError, 'Please select a category');
            isValid = false;
        } else {
            clearError(categoryInput, categoryError);
        }

        // Validation 4: Message - required, min 10 characters
        if (messageInput.value.trim().length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters long');
            isValid = false;
        } else {
            clearError(messageInput, messageError);
        }

        return isValid;
    }

    // Validate on form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateContactForm()) {
            alert('Contact form submitted successfully!');
            contactForm.reset();
            // Clear all errors after successful submission
            clearError(nameInput, nameError);
            clearError(emailInput, emailError);
            clearError(categoryInput, categoryError);
            clearError(messageInput, messageError);
        }
    });

    // Reset button functionality
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            contactForm.reset();
            clearError(nameInput, nameError);
            clearError(emailInput, emailError);
            clearError(categoryInput, categoryError);
            clearError(messageInput, messageError);
        });
    }

    // Real-time validation on blur (when user leaves a field)
    nameInput.addEventListener('blur', function() {
        if (nameInput.value.trim() !== '' && nameInput.value.trim().length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters long');
        } else {
            clearError(nameInput, nameError);
        }
    });

    emailInput.addEventListener('blur', function() {
        if (emailInput.value.trim() !== '' && !isValidEmail(emailInput.value.trim())) {
            showError(emailInput, emailError, 'Please enter a valid email address');
        } else {
            clearError(emailInput, emailError);
        }
    });

    categoryInput.addEventListener('change', function() {
        if (categoryInput.value !== '') {
            clearError(categoryInput, categoryError);
        }
    });

    messageInput.addEventListener('blur', function() {
        if (messageInput.value.trim() !== '' && messageInput.value.trim().length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters long');
        } else {
            clearError(messageInput, messageError);
        }
    });
}



const loginForm = document.getElementById('loginForm');

if (loginForm) {
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');
    
    const loginEmailError = document.getElementById('loginEmailError');
    const loginPasswordError = document.getElementById('loginPasswordError');

    // Validation function for login form
    function validateLoginForm() {
        let isValid = true;

        // Validation 1: Email - valid email format
        if (!isValidEmail(loginEmailInput.value.trim())) {
            showError(loginEmailInput, loginEmailError, 'Please enter a valid email address (e.g., name@example.com)');
            isValid = false;
        } else {
            clearError(loginEmailInput, loginEmailError);
        }

        // Validation 2: Password - required, min 8 characters
        if (loginPasswordInput.value.length < 8) {
            showError(loginPasswordInput, loginPasswordError, 'Password must be at least 8 characters long');
            isValid = false;
        } else {
            clearError(loginPasswordInput, loginPasswordError);
        }

        // Validation 3: Password pattern - uppercase, lowercase, number, special character
        const password = loginPasswordInput.value;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[@$!%*?&]/.test(password);
        
        if (password.length >= 8 && (!hasUppercase || !hasLowercase || !hasNumber || !hasSpecial)) {
            showError(loginPasswordInput, loginPasswordError, 'Password must include uppercase, lowercase, number, and special character (@$!%*?&)');
            isValid = false;
        } else if (loginPasswordInput.value.length >= 8) {
            clearError(loginPasswordInput, loginPasswordError);
        }

        return isValid;
    }

    // Validate on form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateLoginForm()) {
            alert('Login successful!');
            loginForm.reset();
            // Clear all errors after successful submission
            clearError(loginEmailInput, loginEmailError);
            clearError(loginPasswordInput, loginPasswordError);
        }
    });

    // Reset button functionality
    const loginResetBtn = document.getElementById('loginResetBtn');
    if (loginResetBtn) {
        loginResetBtn.addEventListener('click', function() {
            loginForm.reset();
            clearError(loginEmailInput, loginEmailError);
            clearError(loginPasswordInput, loginPasswordError);
        });
    }

    // Real-time validation on blur
    loginEmailInput.addEventListener('blur', function() {
        if (loginEmailInput.value.trim() !== '' && !isValidEmail(loginEmailInput.value.trim())) {
            showError(loginEmailInput, loginEmailError, 'Please enter a valid email address');
        } else {
            clearError(loginEmailInput, loginEmailError);
        }
    });

    loginPasswordInput.addEventListener('blur', function() {
        if (loginPasswordInput.value !== '') {
            const password = loginPasswordInput.value;
            const hasUppercase = /[A-Z]/.test(password);
            const hasLowercase = /[a-z]/.test(password);
            const hasNumber = /\d/.test(password);
            const hasSpecial = /[@$!%*?&]/.test(password);
            
            if (password.length < 8) {
                showError(loginPasswordInput, loginPasswordError, 'Password must be at least 8 characters long');
            } else if (!hasUppercase || !hasLowercase || !hasNumber || !hasSpecial) {
                showError(loginPasswordInput, loginPasswordError, 'Password must include uppercase, lowercase, number, and special character');
            } else {
                clearError(loginPasswordInput, loginPasswordError);
            }
        }
    });
}

