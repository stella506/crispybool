import { supabase } from "../src/lib/supabaseClient.js";

document.addEventListener('DOMContentLoaded', function () {
 

  // --- CAPTURE REFERRAL FROM URL ---
  const urlParams = new URLSearchParams(window.location.search);
  const refFromUrl = urlParams.get('ref');

  if (refFromUrl) {
    localStorage.setItem('referral', refFromUrl);
  }

  // --- AUTO-FILL & VALIDATE REFERRAL ---
async function handleReferral() {
  const urlParams = new URLSearchParams(window.location.search);
  const refFromUrl = urlParams.get('ref');

  if (!refFromUrl) return;

  try {
    // Check if username exists in database
    const { data, error } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', refFromUrl)
      .single();

    if (error || !data) {
      console.warn('Invalid referral link');
      return;
    }

    // Save valid referral
    localStorage.setItem('referral', refFromUrl);

    // Auto-fill input field (if it exists)
    if (referralInput) {
      referralInput.value = refFromUrl;
      referralInput.readOnly = true; // optional (locks it)
    }

  } catch (err) {
    console.error('Referral check failed:', err);
  }
}

// Run it
handleReferral();

  // --- FORM ELEMENTS ---
  const form = document.querySelector('.registration-form form');
  if (!form) {
    console.warn('Signup form not found.');
    return;
  }

  const emailInput = document.getElementById('email');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const referralInput = document.getElementById('referral');
  const acceptInput = document.getElementById('accept');
  const togglePassword = document.getElementById('togglePassword');

  // --- AUTO-FILL FROM HOMEPAGE REFERRAL FLOW ---
  const storedReferralUser = localStorage.getItem('referralUser');
  if (storedReferralUser && referralInput && !referralInput.value) {
    referralInput.value = storedReferralUser;
    referralInput.readOnly = true;
  }

  // --- PASSWORD TOGGLE ---
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function (e) {
      e.preventDefault();

      const isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
      this.textContent = isHidden ? 'Hide' : 'Show';
    });
  }

  // --- EMAIL VALIDATION ---
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // --- MESSAGE ELEMENT ---
  let messageEl = document.getElementById('signup-message');
  if (!messageEl) {
    messageEl = document.createElement('div');
    messageEl.id = 'signup-message';
    messageEl.className = 'auth-alert';
    messageEl.setAttribute('role', 'alert');
    messageEl.setAttribute('aria-live', 'polite');
    messageEl.hidden = true;
    form.before(messageEl);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function displayMessage(text, isError) {
    if (!text) {
      messageEl.innerHTML = '';
      messageEl.hidden = true;
      messageEl.className = 'auth-alert';
      return;
    }

    const variant = isError ? 'error' : 'success';
    const iconSvg = isError
      ? '<svg class="auth-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
      : '<svg class="auth-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';

    const lines = String(text).split(/\n+/).map(l => l.trim()).filter(Boolean);
    let title = isError ? 'Registration Notice' : 'Account Created';
    let bodyHtml = '';

    if (lines.length > 1 && lines[0].endsWith(':')) {
      title = escapeHtml(lines[0].replace(/:$/, ''));
      const listItems = lines.slice(1).map(item => `<li>${escapeHtml(item)}</li>`).join('');
      bodyHtml = `<ul class="auth-alert__list">${listItems}</ul>`;
    } else {
      bodyHtml = `<p class="auth-alert__text">${escapeHtml(lines.join(' '))}</p>`;
    }

    messageEl.className = `auth-alert auth-alert--${variant}`;
    messageEl.hidden = false;
    messageEl.innerHTML = `
      ${iconSvg}
      <div class="auth-alert__body">
        <strong class="auth-alert__title">${title}</strong>
        ${bodyHtml}
      </div>
      <button type="button" class="auth-alert__close" aria-label="Dismiss notification">&times;</button>
    `;

    messageEl.querySelector('.auth-alert__close')?.addEventListener('click', () => {
      displayMessage('');
    });
  }

  // --- FORM SUBMISSION ---
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    displayMessage(''); // Clear previous messages

    const errors = [];
    const emailValue = emailInput.value.trim();
    const usernameValue = usernameInput.value.trim();
    const passwordValue = passwordInput.value;

    // Get referral from BOTH sources:
    const referralFromStorage = localStorage.getItem('referral');
    const referralFromInput = referralInput ? referralInput.value.trim() : '';

    // Priority: URL/localStorage > manual input
    const finalReferral = referralFromStorage || localStorage.getItem('referralUser') || referralFromInput || null;

    // --- VALIDATION ---
    if (!usernameValue) errors.push('Username is required.');
    else if (usernameValue.length < 3) errors.push('Username must be at least 3 characters.');

    if (!emailValue) errors.push('Email is required.');
    else if (!isValidEmail(emailValue)) errors.push('Please enter a valid email.');

    if (!passwordValue) errors.push('Password is required.');
    else if (passwordValue.length < 6) errors.push('Password must be at least 6 characters.');

    if (!acceptInput.checked) errors.push('You must agree to the terms and conditions.');

    if (errors.length > 0) {
      displayMessage('Please fix the following errors:\n\n' + errors.join('\n'), true);
      return;
    }

    try {
      // --- SIGN UP USER ---
      const { data, error } = await supabase.auth.signUp({
        email: emailValue,
        password: passwordValue
      });

      if (error) throw error;

      const user = data.user;

      if (!user) {
        displayMessage('Signup successful! Please check your email to confirm your account.', false);
        return;
      }

      // --- INSERT INTO PROFILES ---
      const profilePayload = {
        id: user.id,
        // user_id: user.id, // keep consistency with your schema
        email: emailValue,
        username: usernameValue,
        referred_by: finalReferral // ✅ CORRECT COLUMN
      };

      const { error: profileError } = await supabase
        .from('profiles')
        .insert([profilePayload]);

      if (profileError) {
        console.error(profileError);
        displayMessage('Account created but profile failed. Contact support.', true);
        return;
      }

      // --- CLEAR REFERRAL AFTER USE ---
      localStorage.removeItem('referral');
      localStorage.removeItem('referralUser');

      // --- FORCE LOGOUT ---
      await supabase.auth.signOut();

      displayMessage('Registration successful! Redirecting to login...', false);
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);

    } catch (err) {
      console.error(err);
      displayMessage('Signup failed: ' + err.message, true);
    }
  });
});