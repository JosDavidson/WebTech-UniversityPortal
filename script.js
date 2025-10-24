// script.js

// Form Validation and Progress Tracking
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registration-form');
    const progressBar = document.getElementById('form-progress');
    const progressText = document.getElementById('progress-text');
    const formFields = form.querySelectorAll('input, select, textarea');
    
    // Calculate form completion percentage
    function updateProgress() {
        let filledFields = 0;
        formFields.forEach(field => {
            if (field.type !== 'submit' && field.type !== 'reset' && 
                ((field.type !== 'radio' && field.type !== 'checkbox' && field.value.trim() !== '') ||
                 (field.type === 'radio' && field.checked) ||
                 (field.type === 'checkbox' && field.checked))) {
                filledFields++;
            }
        });
        
        const progress = Math.round((filledFields / formFields.length) * 100);
        progressBar.value = progress;
        progressText.textContent = `${progress}%`;
    }
    
    // Add event listeners to form fields
    formFields.forEach(field => {
        if (field.type === 'radio' || field.type === 'checkbox') {
            field.addEventListener('change', updateProgress);
        } else {
            field.addEventListener('input', updateProgress);
        }
    });
    
    // Form validation on submit
    form.addEventListener('submit', function(event) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        // Clear previous error messages
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        
        // Check required fields
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                showError(field, 'This field is required');
            }
        });
        
        // Validate email format
        const emailField = document.getElementById('email');
        if (emailField.value && !isValidEmail(emailField.value)) {
            isValid = false;
            showError(emailField, 'Please enter a valid email address');
        }
        
        // Validate phone format
        const phoneField = document.getElementById('phone');
        if (phoneField.value && !isValidPhone(phoneField.value)) {
            isValid = false;
            showError(phoneField, 'Please enter a valid 10-digit phone number');
        }
        
        // Validate at least 2 interests selected
        const interestCheckboxes = form.querySelectorAll('input[name="interests"]:checked');
        if (interestCheckboxes.length < 2) {
            isValid = false;
            const interestsLabel = document.querySelector('label[for="interest-ai"]').parentElement;
            showError(interestsLabel, 'Please select at least 2 areas of interest');
        }
        
        // Validate file type if a file is selected
        const fileField = document.getElementById('photo');
        if (fileField.files.length > 0) {
            const fileName = fileField.files[0].name;
            const fileExtension = fileName.split('.').pop().toLowerCase();
            
            if (fileExtension === 'exe') {
                isValid = false;
                showError(fileField, 'Executable files are not allowed. Please upload an image file.');
            }
        }
        
        if (!isValid) {
            event.preventDefault();
            alert('Please fix the errors in the form before submitting.');
        } else {
            alert('Form submitted successfully!');
            // In a real application, the form would be submitted to the server
        }
    });
    
    // Helper function to show error messages
    function showError(field, message) {
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        field.parentNode.appendChild(error);
        field.style.borderColor = '#e74c3c';
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Phone validation (10 digits)
    function isValidPhone(phone) {
        const phoneRegex = /^\d{10}$/;
        return phoneRegex.test(phone);
    }
    
    // BMI Calculator (Plain JavaScript)
    const bmiCalculator = document.getElementById('calculate-bmi');
    bmiCalculator.addEventListener('click', function() {
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m
        
        if (isNaN(weight) || isNaN(height) || height <= 0) {
            document.getElementById('bmi-result').textContent = 'Please enter valid weight and height values.';
            return;
        }
        
        const bmi = weight / (height * height);
        let category = '';
        
        if (bmi < 18.5) {
            category = 'Underweight';
        } else if (bmi < 25) {
            category = 'Normal weight';
        } else if (bmi < 30) {
            category = 'Overweight';
        } else {
            category = 'Obese';
        }
        
        document.getElementById('bmi-result').textContent = 
            `Your BMI is ${bmi.toFixed(1)} (${category})`;
    });
});

// Currency Converter (jQuery)
$(document).ready(function() {
    // Exchange rates (simulated - in a real app, you'd fetch from an API)
    const exchangeRates = {
        USD: { EUR: 0.85, GBP: 0.73, INR: 74.5, JPY: 110.5 },
        EUR: { USD: 1.18, GBP: 0.86, INR: 87.8, JPY: 130.2 },
        GBP: { USD: 1.37, EUR: 1.16, INR: 101.9, JPY: 151.3 },
        INR: { USD: 0.013, EUR: 0.011, GBP: 0.0098, JPY: 1.48 },
        JPY: { USD: 0.009, EUR: 0.0077, GBP: 0.0066, INR: 0.68 }
    };
    
    // Function to convert currency
    function convertCurrency() {
        const amount = parseFloat($('#amount').val());
        const fromCurrency = $('#from-currency').val();
        const toCurrency = $('#to-currency').val();
        
        if (isNaN(amount) || amount < 0) {
            $('#conversion-result').text('Please enter a valid amount.');
            return;
        }
        
        if (fromCurrency === toCurrency) {
            $('#conversion-result').text(`${amount} ${fromCurrency} = ${amount} ${toCurrency}`);
            return;
        }
        
        let convertedAmount;
        if (exchangeRates[fromCurrency] && exchangeRates[fromCurrency][toCurrency]) {
            convertedAmount = amount * exchangeRates[fromCurrency][toCurrency];
        } else {
            // If direct rate not available, convert through USD
            convertedAmount = amount * exchangeRates[fromCurrency].USD * exchangeRates.USD[toCurrency];
        }
        
        $('#conversion-result').text(
            `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`
        );
    }
    
    // Event handlers for currency conversion
    $('#amount').on('keyup', convertCurrency);
    $('#from-currency, #to-currency').on('change', convertCurrency);
    
    // Initial conversion
    convertCurrency();
});