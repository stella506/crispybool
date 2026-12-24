// Import Supabase client at module level (not inside DOMContentLoaded)
import { supabase } from "../src/lib/supabaseClient.js";

document.addEventListener('DOMContentLoaded', function() {
  // --- FORM ELEMENTS ---
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const message = document.getElementById('message');
  const togglePassword = document.getElementById('togglePassword');
  const registerBtn = document.getElementById('registerBtn');


  if (!loginForm || !emailInput || !passwordInput || !message) {
    console.warn('Login script: missing required form elements.');
    return;
  }

  // --- HELPER FUNCTIONS ---
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function displayMessage(text, colorOrType) {
    if (!text) {
      message.innerHTML = '';
      message.hidden = true;
      message.className = 'auth-alert';
      return;
    }

    const isSuccess = colorOrType === 'green' || colorOrType === 'success';
    const variant = isSuccess ? 'success' : 'error';
    const title = isSuccess ? 'Authentication Successful' : 'Sign-In Notice';
    const iconSvg = isSuccess
      ? '<svg class="auth-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
      : '<svg class="auth-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';

    message.className = `auth-alert auth-alert--${variant}`;
    message.hidden = false;
    message.innerHTML = `
      ${iconSvg}
      <div class="auth-alert__body">
        <strong class="auth-alert__title">${title}</strong>
        <p class="auth-alert__text">${escapeHtml(text)}</p>
      </div>
      <button type="button" class="auth-alert__close" aria-label="Dismiss notification">&times;</button>
    `;

    message.querySelector('.auth-alert__close')?.addEventListener('click', () => {
      displayMessage('');
    });
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // --- PASSWORD TOGGLE ---
  togglePassword?.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePassword.textContent = isHidden ? 'Hide' : 'Show';
    togglePassword.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    togglePassword.setAttribute('aria-pressed', String(isHidden));
  });

  // --- REDIRECT TO SIGNUP ---
  registerBtn?.addEventListener('click', function() {
    window.location.href = 'signup.html';
  });

  // --- LOGIN FORM SUBMIT ---
  loginForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // --- VALIDATION ---
    if (!email) return displayMessage('Please enter your email address.', 'red');
    if (!isValidEmail(email)) return displayMessage('Please enter a valid email address.', 'red');
    if (!password) return displayMessage('Please enter your password.', 'red');

    // --- SUPABASE AUTHENTICATION ---
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (error) {
        displayMessage('Login failed: ' + error.message, 'red');
        return;
      }

      if (!data.session) {
        displayMessage('Login failed: No session returned.', 'red');
        return;
      }

      // Optionally save session to localStorage
      localStorage.setItem('supabase_session', JSON.stringify(data.session));

      displayMessage('Login successful! Redirecting...', 'green');

      // Fetch user profile to check role
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (profileError) {
        displayMessage('Failed to fetch user profile: ' + profileError.message, 'red');
        return;
      }

      if (profile.role === 'admin') {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'dashboard.html';
      }

    } catch (err) {
      console.error(err);
      displayMessage('An unexpected error occurred. Try again.', 'red');
    }
  });
});