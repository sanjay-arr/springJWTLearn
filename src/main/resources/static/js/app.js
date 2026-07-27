// DOM Elements
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const authUsername = document.getElementById('authUsername');
const toastContainer = document.getElementById('toastContainer');

// On Page Load: Check if user is already authenticated
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
});

// Toggle password visibility (Show/Hide)
function togglePasswordVisibility(inputId, icon) {
    const input = document.getElementById(inputId);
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

// Switch between Login and Register forms
function switchForm(formType) {
    if (formType === 'register') {
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
        registerForm.reset();
    } else {
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
        loginForm.reset();
    }
}

// Show Custom Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-xmark';
    
    toast.innerHTML = `
        <i class="fa-regular ${iconClass} toast-icon"></i>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    // Slide in
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// Check if user is authenticated from backend session using JWT
async function checkAuthentication() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const response = await fetch('/api/auth/user', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.ok) {
            const data = await response.json();
            if (data && data.name) {
                showDashboard(data.name);
            }
        } else {
            // Token expired or invalid
            localStorage.removeItem('token');
        }
    } catch (error) {
        console.log("No active JWT session found or backend offline.");
    }
}

// Show Dashboard View
function showDashboard(username) {
    loginSection.classList.add('hidden');
    registerSection.classList.add('hidden');
    dashboardSection.style.display = 'block';
    authUsername.textContent = username;
}

// Hide Dashboard and show Login
function showLogin() {
    dashboardSection.style.display = 'none';
    loginSection.classList.remove('hidden');
    registerSection.classList.add('hidden');
}

// Registration Form Submission Hander
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    
    // Basic Client side validation
    if (!username || !email || !password) {
        showToast('Please fill out all fields.', 'error');
        return;
    }
    
    if (username.length < 3) {
        showToast('Username must be at least 3 characters.', 'error');
        return;
    }
    
    if (password.length < 6) {
        showToast('Password must be at least 6 characters.', 'error');
        return;
    }
    
    // Set loading state
    registerBtn.classList.add('loading');
    registerBtn.disabled = true;
    
    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            showToast('Registration successful! Please Sign In.', 'success');
            // Transition back to login form
            switchForm('login');
        } else {
            showToast(data.message || 'Registration failed.', 'error');
        }
    } catch (error) {
        showToast('Network error. Is the backend server running?', 'error');
    } finally {
        registerBtn.classList.remove('loading');
        registerBtn.disabled = false;
    }
});

// Login Form Submission Handler
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!username || !password) {
        showToast('Please enter both username and password.', 'error');
        return;
    }
    
    // Set loading state
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            showToast('Login successful!', 'success');
            // Save JWT Token to local storage
            localStorage.setItem('token', data.token);
            showDashboard(data.username);
        } else {
            showToast(data.message || 'Invalid username or password.', 'error');
        }
    } catch (error) {
        showToast('Network error. Is the backend server running?', 'error');
    } finally {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
    }
});

// Logout Session handler
function logout() {
    showToast('Logged out successfully.', 'success');
    setTimeout(() => {
        // Clear local storage JWT token
        localStorage.removeItem('token');
        showLogin();
    }, 800);
}
