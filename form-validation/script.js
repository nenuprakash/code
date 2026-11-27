// DOM Elements
const form = document.getElementById('registrationForm');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('terms');
const togglePasswordBtn = document.getElementById('togglePassword');
const strengthMeter = document.getElementById('strengthMeter');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const successMessage = document.getElementById('successMessage');
const resetBtn = document.getElementById('resetBtn');

// Helper: Show Error
function setError(input, message) {
  const formGroup = input.closest('.form-group') || input.closest('.form-group-checkbox');
  const errorMsg = formGroup.querySelector('.error-msg');
  formGroup.classList.add('error');
  formGroup.classList.remove('success');
  if (errorMsg) {
    errorMsg.textContent = message;
  }
}

// Helper: Show Success
function setSuccess(input) {
  const formGroup = input.closest('.form-group') || input.closest('.form-group-checkbox');
  formGroup.classList.remove('error');
  formGroup.classList.add('success');
}

// 1. Validate Full Name
function validateFullName() {
  const value = fullnameInput.value.trim();
  if (!value) {
    setError(fullnameInput, 'Full name is required.');
    return false;
  }
  if (value.length < 3) {
    setError(fullnameInput, 'Name must be at least 3 characters.');
    return false;
  }
  if (!/^[a-zA-Z\s]+$/.test(value)) {
    setError(fullnameInput, 'Name should only contain letters and spaces.');
    return false;
  }
  setSuccess(fullnameInput);
  return true;
}

// 2. Validate Email
function validateEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    setError(emailInput, 'Email address is required.');
    return false;
  }
  if (!emailRegex.test(value)) {
    setError(emailInput, 'Please enter a valid email (e.g. name@example.com).');
    return false;
  }
  setSuccess(emailInput);
  return true;
}

// 3. Validate Phone Number (10 digits)
function validatePhone() {
  const value = phoneInput.value.trim();
  const phoneRegex = /^[6-9]\d{9}$/; // Standard 10-digit format
  if (!value) {
    setError(phoneInput, 'Phone number is required.');
    return false;
  }
  if (!phoneRegex.test(value)) {
    setError(phoneInput, 'Enter a valid 10-digit mobile number starting with 6-9.');
    return false;
  }
  setSuccess(phoneInput);
  return true;
}

// 4. Validate Password & Calculate Strength
function calculatePasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

function updatePasswordStrengthMeter(password) {
  if (!password) {
    strengthMeter.style.display = 'none';
    strengthText.style.display = 'none';
    return;
  }

  strengthMeter.style.display = 'block';
  strengthText.style.display = 'block';

  const score = calculatePasswordStrength(password);
  let width = '20%';
  let color = '#e53e3e'; // Red
  let label = 'Weak';

  if (score >= 4) {
    width = '100%';
    color = '#38a169'; // Green
    label = 'Strong';
  } else if (score >= 3) {
    width = '60%';
    color = '#dd6b20'; // Orange
    label = 'Medium';
  }

  strengthBar.style.width = width;
  strengthBar.style.backgroundColor = color;
  strengthText.textContent = `Strength: ${label}`;
  strengthText.style.color = color;
}

function validatePassword() {
  const value = passwordInput.value;
  updatePasswordStrengthMeter(value);

  if (!value) {
    setError(passwordInput, 'Password is required.');
    return false;
  }
  if (value.length < 8) {
    setError(passwordInput, 'Password must be at least 8 characters long.');
    return false;
  }
  if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
    setError(passwordInput, 'Password must have uppercase, lowercase, and a number.');
    return false;
  }

  setSuccess(passwordInput);

  // Re-validate confirm password if it already has value
  if (confirmPasswordInput.value) {
    validateConfirmPassword();
  }
  return true;
}

// 5. Validate Confirm Password
function validateConfirmPassword() {
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (!confirmPassword) {
    setError(confirmPasswordInput, 'Please confirm your password.');
    return false;
  }
  if (password !== confirmPassword) {
    setError(confirmPasswordInput, 'Passwords do not match.');
    return false;
  }
  setSuccess(confirmPasswordInput);
  return true;
}

// 6. Validate Terms and Conditions
function validateTerms() {
  if (!termsCheckbox.checked) {
    setError(termsCheckbox, 'You must accept the terms and conditions.');
    return false;
  }
  setSuccess(termsCheckbox);
  return true;
}

// Toggle Password Visibility
togglePasswordBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePasswordBtn.textContent = isPassword ? '🙈' : '👁️';
});

// Real-time Event Listeners (on input / change)
fullnameInput.addEventListener('input', validateFullName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', () => {
  // Allow only numbers
  phoneInput.value = phoneInput.value.replace(/\D/g, '');
  validatePhone();
});
passwordInput.addEventListener('input', validatePassword);
confirmPasswordInput.addEventListener('input', validateConfirmPassword);
termsCheckbox.addEventListener('change', validateTerms);

// Form Submission Handler
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isTermsValid = validateTerms();

  const isFormValid = isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmValid && isTermsValid;

  if (isFormValid) {
    form.style.display = 'none';
    successMessage.style.display = 'block';
    document.getElementById('successDetails').textContent = 
      `Welcome, ${fullnameInput.value.trim()}! A confirmation email has been sent to ${emailInput.value.trim()}.`;
  }
});

// Reset / Register Another Button
resetBtn.addEventListener('click', () => {
  form.reset();
  document.querySelectorAll('.form-group, .form-group-checkbox').forEach(el => {
    el.classList.remove('success', 'error');
  });
  strengthMeter.style.display = 'none';
  strengthText.style.display = 'none';
  passwordInput.type = 'password';
  togglePasswordBtn.textContent = '👁️';
  successMessage.style.display = 'none';
  form.style.display = 'block';
});
