import { supabase } from "../src/lib/supabaseClient.js";

document.addEventListener('DOMContentLoaded', async () => {
  const countElement = document.getElementById('referralsCount');
  const searchInput = document.getElementById('referralsSearch');
  const searchWrap = document.querySelector('.referrals-search-wrap');
  const listElement = document.getElementById('referralsList');
  const stateElement = document.getElementById('referralsState');

  function showState(message) {
    stateElement.textContent = message;
    stateElement.hidden = false;
    listElement.replaceChildren();
  }

  function renderReferrals(referrals) {
    listElement.replaceChildren();

    referrals.forEach(referral => {
      const username = referral.username || 'Crispybool user';
      const initials = username.slice(0, 2);
      const joined = referral.created_at
        ? new Date(referral.created_at).toLocaleDateString()
        : 'Date unavailable';
      const record = document.createElement('article');
      record.className = 'referral-record';

      const avatar = document.createElement('span');
      avatar.className = 'referral-record-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = initials;

      const details = document.createElement('div');
      details.className = 'referral-record-details';

      const name = document.createElement('span');
      name.className = 'referral-record-name';
      name.textContent = username;

      const email = document.createElement('span');
      email.className = 'referral-record-email';
      email.textContent = referral.email || 'Email unavailable';

      const date = document.createElement('span');
      date.className = 'referral-record-date';
      date.textContent = `Joined ${joined}`;

      details.append(name, email, date);
      record.append(avatar, details);
      listElement.append(record);
    });

    stateElement.hidden = true;
  }

  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      localStorage.removeItem('supabase_session');
      window.location.replace('login.html');
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      throw profileError || new Error('Your account profile could not be loaded.');
    }

    const { data: referrals, error: referralError } = await supabase
      .from('profiles')
      .select('username, email, created_at')
      .eq('referred_by', profile.username)
      .order('created_at', { ascending: false });

    if (referralError) {
      throw referralError;
    }

    const referralRecords = referrals || [];
    countElement.textContent = `${referralRecords.length} ${referralRecords.length === 1 ? 'referral' : 'referrals'}`;

    if (referralRecords.length === 0) {
      searchWrap.hidden = true;
      showState('No referrals yet. Share your referral link from the dashboard to invite someone.');
      return;
    }

    searchWrap.hidden = false;

    function filterReferrals() {
      const query = searchInput.value.trim().toLowerCase();
      const filtered = referralRecords.filter(referral =>
        `${referral.username || ''} ${referral.email || ''}`.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        showState('No referrals match your search.');
        return;
      }

      renderReferrals(filtered);
    }

    searchInput.addEventListener('input', filterReferrals);
    renderReferrals(referralRecords);
  } catch (error) {
    console.error('Referral page error:', error);
    countElement.textContent = 'Referral count unavailable';
    searchWrap.hidden = true;
    showState('We couldn’t load your referrals. Please refresh the page to try again.');
  }
});
