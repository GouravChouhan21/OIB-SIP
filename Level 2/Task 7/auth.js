// User data storage
const users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const dashboard = document.getElementById('dashboard');
const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');

// Password validation patterns
const passwordPatterns = {
    length: /.{8,}/,
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /[0-9]/,
    special: /[!@#$%^&*(),.?":{}|<>]/
};

// Initialize the app
function init() {
    if (currentUser) {
        showDashboard();
    }
}

// Toggle between login and registration forms
function toggleForms() {
    loginForm.classList.toggle('hidden');
    registerForm.classList.toggle('hidden');
    loginError.textContent = '';
    registerError.textContent = '';
}

// Toggle password visibility
function togglePassword(icon) {
    const input = icon.previousElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Validate password and update requirements list
function validatePassword(password) {
    const requirements = {
        length: passwordPatterns.length.test(password),
        uppercase: passwordPatterns.uppercase.test(password),
        lowercase: passwordPatterns.lowercase.test(password),
        number: passwordPatterns.number.test(password),
        special: passwordPatterns.special.test(password)
    };

    // Update requirement list UI
    Object.keys(requirements).forEach(req => {
        const element = document.getElementById(req);
        if (requirements[req]) {
            element.classList.add('valid');
        } else {
            element.classList.remove('valid');
        }
    });

    return Object.values(requirements).every(Boolean);
}

// Handle registration
function handleRegistration(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    // Validate password
    if (!validatePassword(password)) {
        registerError.textContent = 'Please meet all password requirements';
        return false;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
        registerError.textContent = 'Passwords do not match';
        return false;
    }

    // Check if email already exists
    if (users.some(user => user.email === email)) {
        registerError.textContent = 'Email already registered';
        return false;
    }

    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password: hashPassword(password), // In a real app, use proper hashing
        createdAt: new Date().toISOString()
    };

    // Save user
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login
    currentUser = { ...newUser, password: undefined };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showDashboard();
    return false;
}

// Handle login
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user || user.password !== hashPassword(password)) {
        loginError.textContent = 'Invalid email or password';
        return false;
    }

    // Set current user
    currentUser = { ...user, password: undefined };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showDashboard();
    return false;
}

// Show dashboard
function showDashboard() {
    loginForm.classList.add('hidden');
    registerForm.classList.add('hidden');
    dashboard.classList.remove('hidden');

    // Update dashboard information
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('dashboard-name').textContent = currentUser.name;
    document.getElementById('dashboard-email').textContent = currentUser.email;
    document.getElementById('dashboard-created').textContent = new Date(currentUser.createdAt).toLocaleDateString();
}

// Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    dashboard.classList.add('hidden');
    loginForm.classList.remove('hidden');
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
}

// Simple password hashing (NOT for production use)
function hashPassword(password) {
    return btoa(password); // In a real app, use proper hashing
}

// Password validation on input
document.getElementById('register-password').addEventListener('input', function(e) {
    validatePassword(e.target.value);
});

// Initialize app
init();
