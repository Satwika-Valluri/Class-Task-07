/*
   External JavaScript - Class Task 7 Age Restricted Form
   Form Validation and Processing Logic
*/

/**
 * Validates a name field
 * @param {string} name - The name to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateName(name) {
    name = name.trim();

    if (name.length === 0) {
        return { isValid: false, error: 'Name is required' };
    }

    if (name.length < 2) {
        return { isValid: false, error: 'Name must be at least 2 characters long' };
    }

    if (name.length > 50) {
        return { isValid: false, error: 'Name must not exceed 50 characters' };
    }

    if (!/^[a-zA-Z\s'-]+$/.test(name)) {
        return { isValid: false, error: 'Name can only contain letters, spaces, hyphens, and apostrophes' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates age input and checks if user is 18 or older
 * @param {number} age - The age to validate
 * @returns {object} - { isValid: boolean, isAdult: boolean, error: string }
 */
function validateAge(age) {
    // Check if age is provided
    if (age === '' || age === null) {
        return { isValid: false, isAdult: false, error: 'Age is required' };
    }

    // Convert to number if string
    const ageNum = parseInt(age, 10);

    // Check if it's a valid number
    if (isNaN(ageNum)) {
        return { isValid: false, isAdult: false, error: 'Please enter a valid number' };
    }

    // Check if age is in valid range
    if (ageNum < 0 || ageNum > 150) {
        return { isValid: false, isAdult: false, error: 'Age must be between 0 and 150' };
    }

    // Check if user is 18 or older
    const isAdult = ageNum >= 18;

    if (!isAdult) {
        return { 
            isValid: true, 
            isAdult: false, 
            error: 'You must be 18 years or older to proceed' 
        };
    }

    return { isValid: true, isAdult: true, error: '' };
}

/**
 * Validates email address
 * @param {string} email - The email to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateEmail(email) {
    email = email.trim();

    if (email.length === 0) {
        return { isValid: false, error: 'Email is required' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return { isValid: false, error: 'Please enter a valid email address' };
    }

    return { isValid: true, error: '' };
}

/**
 * Validates terms and conditions checkbox
 * @param {boolean} termsAccepted - Whether terms are accepted
 * @returns {object} - { isValid: boolean, error: string }
 */
function validateTerms(termsAccepted) {
    if (!termsAccepted) {
        return { isValid: false, error: 'You must agree to the terms to proceed' };
    }

    return { isValid: true, error: '' };
}

/**
 * Handles form submission
 * @param {event} event - The form submit event
 */
function handleFormSubmit(event) {
    event.preventDefault();

    // Get form values
    const fullName = document.getElementById('fullName').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const termsAccepted = document.getElementById('terms').checked;

    // Validate all fields
    const nameValidation = validateName(fullName);
    const ageValidation = validateAge(age);
    const emailValidation = validateEmail(email);
    const termsValidation = validateTerms(termsAccepted);

    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('ageError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('termsError').textContent = '';

    // Display errors if any
    if (!nameValidation.isValid) {
        document.getElementById('nameError').textContent = nameValidation.error;
    }

    if (!ageValidation.isValid) {
        document.getElementById('ageError').textContent = ageValidation.error;
        document.getElementById('ageError').style.color = '#e74c3c';
    }

    if (!emailValidation.isValid) {
        document.getElementById('emailError').textContent = emailValidation.error;
    }

    if (!termsValidation.isValid) {
        document.getElementById('termsError').textContent = termsValidation.error;
    }

    // If any validation failed, stop
    if (!nameValidation.isValid || !ageValidation.isValid || !emailValidation.isValid || !termsValidation.isValid) {
        console.log('Form validation failed');
        return false;
    }

    // If age check failed (under 18)
    if (!ageValidation.isAdult) {
        showResultCard(
            'Age Restriction Applied',
            `Sorry ${fullName}, you are ${age} years old. You must be 18 or older to access this service.`,
            'error'
        );
        console.log('Access denied: User is under 18');
        return false;
    }

    // Form is valid and user is 18+
    showSuccessResult(fullName, age, email);
    console.log('Form submitted successfully', { name: fullName, age: age, email: email });

    return false;
}

/**
 * Shows the success result card
 * @param {string} name - User's name
 * @param {number} age - User's age
 * @param {string} email - User's email
 */
function showSuccessResult(name, age, email) {
    const resultCard = `
        <div class="result-card success">
            <h2>✓ Verification Successful</h2>
            <p><strong>Welcome, ${name}!</strong></p>
            <p>Age Verified: <strong>${age} years old</strong></p>
            <p>Email Confirmed: <strong>${email}</strong></p>
            <p style="margin-top: 15px; font-size: 13px; opacity: 0.8;">
                You have successfully passed the age verification and can now access restricted content.
            </p>
        </div>
    `;

    showResultCard('', resultCard, 'success');
}

/**
 * Displays the result card
 * @param {string} title - Card title
 * @param {string} content - Card content
 * @param {string} type - Card type: 'success', 'error', 'warning'
 */
function showResultCard(title, content, type) {
    const form = document.getElementById('ageForm');
    const resultSection = document.getElementById('resultSection');
    const resultCardDiv = document.getElementById('resultCard');

    // Hide form and show results
    form.style.display = 'none';
    resultSection.style.display = 'block';

    // Clear previous classes and add new one
    resultCardDiv.className = `result-card ${type}`;

    // Set content
    if (type === 'success' && content.includes('<div')) {
        resultCardDiv.innerHTML = content;
    } else {
        resultCardDiv.innerHTML = `<h2>${title}</h2><p>${content}</p>`;
    }

    // Scroll to result
    resultCardDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Resets the form and shows input form again
 */
function resetForm() {
    document.getElementById('ageForm').reset();
    document.getElementById('ageForm').style.display = 'block';
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('fullName').focus();

    // Clear all errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('ageError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('termsError').textContent = '';

    console.log('Form reset');
}

// Console logging
console.log('Age Verification Form Script Loaded');
console.log('Validation functions available: validateName, validateAge, validateEmail, validateTerms');
