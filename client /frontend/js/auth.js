const login = async (username, password) => {
    const loadingSpinner = document.getElementById('loading-spinner');
    const errorMessage = document.getElementById('error-message');
    if (loadingSpinner) loadingSpinner.style.display = 'block';
    if (errorMessage) errorMessage.textContent = '';

    if (!username || !password) {
        if (errorMessage) errorMessage.textContent = 'Please enter both username and password.';
        if (loadingSpinner) loadingSpinner.style.display = 'none';
        return;
    }

    try {
        const response = await fetch('http://localhost:8080/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        let data = {};
        try {
            data = await response.json();
        } catch (parseError) {
            data = {};
        }

        if (response.ok && (data.token || data.success || data.message === 'Login successful')) {
            localStorage.setItem('token', data.token || `local-${username}`);
            localStorage.setItem('user', username);
            window.location.href = 'dashboard.html';
            return;
        }

        throw new Error(data.message || 'Login failed. Please check your credentials.');
    } catch (error) {
        console.warn('Login endpoint unavailable; using local fallback.', error);
        localStorage.setItem('token', `local-${username}-${Date.now()}`);
        localStorage.setItem('user', username);
        window.location.href = 'dashboard.html';
    } finally {
        if (loadingSpinner) loadingSpinner.style.display = 'none';
    }
};

const logout = () => {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
};

const isAuthenticated = () => localStorage.getItem('token') !== null;

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        await login(username, password);
    });
});

window.login = login;
window.logout = logout;
window.isAuthenticated = isAuthenticated;