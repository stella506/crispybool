import { supabase } from "../src/lib/supabaseClient.js";

document.addEventListener('DOMContentLoaded', () => {
  const getStartedLinks = Array.from(document.querySelectorAll('.get-started-cta'));
  if (!getStartedLinks.length) return;

  let authStatus = 'checking';
  let currentSession = null;

  function setLinkVisibility(link, visible) {
    link.hidden = !visible;
  }

  function updateAuthenticationState(session) {
    currentSession = session;
    authStatus = 'ready';
    getStartedLinks.forEach(link => setLinkVisibility(link, !session));
  }

  supabase.auth.onAuthStateChange((_event, session) => {
    updateAuthenticationState(session);
  });

  const sessionCheck = supabase.auth.getSession()
    .then(({ data, error }) => {
      if (error) throw error;
      if (authStatus === 'checking') updateAuthenticationState(data.session);
    })
    .catch(error => {
      console.error('Failed to check authentication for Get Started links:', error);
      if (authStatus === 'checking') {
        authStatus = 'error';
        getStartedLinks.forEach(link => setLinkVisibility(link, false));
      }
    });

  getStartedLinks.forEach(link => {
    link.addEventListener('click', async event => {
      if (authStatus === 'ready' && !currentSession) return;

      event.preventDefault();
      if (authStatus === 'checking') await sessionCheck;
      if (authStatus === 'ready' && !currentSession) {
        window.location.assign('signup.html');
      }
    });
  });
});

// Initialize Automated Image Slider (Carousel)
document.addEventListener('DOMContentLoaded', function() {
  const slidingContainer = document.querySelector('.sliding');
  const slidingPhotos = document.querySelector('.sliding-photos');
  
  if (slidingContainer && slidingPhotos) {
    const images = slidingPhotos.querySelectorAll('img');
    const totalImages = images.length;
    
    if (totalImages > 1) {
      let currentIndex = 0;
      
      // Override existing CSS animation for precise JS control
      slidingPhotos.style.animation = 'none';
      slidingPhotos.style.width = `${totalImages * 100}%`;
      slidingPhotos.style.transition = 'transform 2s cubic-bezier(0.25, 1, 0.5, 1)';
      slidingPhotos.style.willChange = 'transform';
      
      images.forEach(img => {
        img.style.flex = `0 0 ${100 / totalImages}%`;
        img.style.width = `${100 / totalImages}%`;
      });
      
      // Automate the swipe every 2 seconds
      setInterval(() => {
        currentIndex++;
        if (currentIndex >= totalImages) {
          currentIndex = 0; // Rewind smoothly back to the first image
        }
        slidingPhotos.style.transform = `translateX(-${currentIndex * (100 / totalImages)}%)`;
      }, 2000);
    }
  }
});

// Initialize Lenis for smooth scrolling
document.addEventListener('DOMContentLoaded', function() {
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/lenis@1.1.20/dist/lenis.min.js';
  script.onload = () => {
        const lenis = new Lenis();
        
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        
        requestAnimationFrame(raf);
  };
  document.head.appendChild(script);
});

// Scroll-triggered reveals for the investment plan cards
document.addEventListener('DOMContentLoaded', function() {
  const cards = Array.from(document.querySelectorAll('.investment-plans-cards .investment-plan-card'));
  if (!cards.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    cards.forEach(card => card.classList.add('is-visible'));
    return;
  }

  cards.forEach((card, index) => {
    card.style.setProperty('--plan-reveal-delay', `${index * 90}ms`);
    card.classList.add('is-reveal-ready');
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const card = entry.target;
      observer.unobserve(card);

      requestAnimationFrame(() => {
        card.classList.add('is-visible');
      });
    });
  }, {
    threshold: 0.18,
    rootMargin: '0px 0px -40px 0px'
  });

  cards.forEach(card => observer.observe(card));
});

// Scroll-triggered animations for What We Do section
document.addEventListener('DOMContentLoaded', function() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    let staggerDelay = 0; // Track delay for batch intersections

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);

        // Delegate staggering to CSS using inline transition delay (GPU handled)
        entry.target.style.transitionDelay = `${staggerDelay}ms`;

        // Sync DOM class changes with the browser's render cycle
        requestAnimationFrame(() => {
          entry.target.classList.add('animate');
        });

        // Clean up the delay so hover effects aren't delayed afterward
        setTimeout(() => {
          entry.target.style.transitionDelay = '';
        }, staggerDelay + 600); // 600ms is the CSS transition duration

        staggerDelay += 100;
      }
    });
  }, observerOptions);

  // Observe all feature cards
  const features = document.querySelectorAll('.what-we-do .feature');
  features.forEach((feature) => {
    // Inform browser GPU to pre-allocate layers for smooth animations
    feature.style.willChange = 'opacity, transform';
    observer.observe(feature);
  });
});

// ==================================================
// DYNAMIC TESTIMONIALS ENGINE + SUBMISSION HANDLER
// ==================================================
document.addEventListener('DOMContentLoaded', function() {
  const grid = document.getElementById('testimonialsGrid');
  const filterBtns = document.querySelectorAll('[data-testimonial-filter]');
  const prevBtn = document.getElementById('testimonialsPrev');
  const nextBtn = document.getElementById('testimonialsNext');
  const pageLabel = document.getElementById('testimonialsPageLabel');

  const STORAGE_KEY = 'crispybool_user_testimonials';

  const baseTestimonials = [
    {
      name: 'Peter Thomas',
      role: 'Managing Director',
      location: 'London, UK',
      category: 'institutional',
      tier: 'Institutional',
      rating: 5,
      meta: 'Investor since 2022 · Nov 2026',
      avatar: 'images/business%20man.webp',
      quote: 'Crispybool completely transformed how our treasury manages digital asset yield. Their transparent reporting and scheduled settlement cycles provide reliable security.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Wealth Advisor',
      location: 'New York, USA',
      category: 'advisory',
      tier: 'Wealth & Advisory',
      rating: 5,
      meta: 'Investor since 2023 · Oct 2026',
      avatar: 'images/testimonial%20photo%20-%20Copy.jpg',
      quote: 'As an independent financial advisor, I audit liquidity and custody controls carefully before recommending a platform. Crispybool\'s risk management stands out.'
    },
    {
      name: 'Michael Brown',
      role: 'Tech Founder',
      location: 'Toronto, Canada',
      category: 'crypto',
      tier: 'Crypto Assets',
      rating: 4.5,
      meta: 'Investor since 2024 · Nov 2026',
      avatar: 'images/testimony-1.jpg',
      quote: 'Starting with the Standard Plan, I scaled my BTC and USDT allocations smoothly. Withdrawals settle on time and live desk support responds within minutes.'
    },
    {
      name: 'Emily Davis',
      role: 'Portfolio Strategist',
      location: 'Sydney, Australia',
      category: 'crypto',
      tier: 'Crypto Assets',
      rating: 5,
      meta: 'Investor since 2023 · Dec 2026',
      avatar: 'images/testimony-3.jpg',
      quote: 'The stability, multi-chain funding options, and clear dashboard tracking make Crispybool effortless for long-term portfolio compounding.'
    },
    {
      name: 'Marcus Weber',
      role: 'Private Equity Partner',
      location: 'Zurich, Switzerland',
      category: 'institutional',
      tier: 'Institutional',
      rating: 5,
      meta: 'Investor since 2021 · Nov 2026',
      avatar: 'images/testimony-2.jpg',
      quote: 'Having multi-currency settlements across BTC, ETH, and USDC alongside structured 24-hour liquidity windows aligns well with our family office allocation.'
    },
    {
      name: 'Amara Okafor',
      role: 'Real Estate Developer',
      location: 'Lagos & London',
      category: 'advisory',
      tier: 'Real Estate Fund',
      rating: 5,
      meta: 'Investor since 2023 · Dec 2026',
      avatar: '',
      quote: 'Diversifying project reserves between property-backed allocations and USDT liquidity pools gave our firm predictable quarterly returns without lock-in friction.'
    },
    {
      name: 'Kenji Takahashi',
      role: 'Quantitative Trader',
      location: 'Tokyo, Japan',
      category: 'crypto',
      tier: 'Crypto Assets',
      rating: 5,
      meta: 'Investor since 2024 · Nov 2026',
      avatar: '',
      quote: 'Execution consistency and real-time market updates on the dashboard help me rebalance positions quickly. Verified payouts have never missed a window.'
    },
    {
      name: 'Elena Rostova',
      role: 'Treasury Director',
      location: 'Frankfurt, Germany',
      category: 'institutional',
      tier: 'Institutional',
      rating: 4.5,
      meta: 'Investor since 2022 · Oct 2026',
      avatar: '',
      quote: 'Their UK registration, responsive compliance desk, and clear transaction audit trail made onboarding straightforward for our European corporate account.'
    }
  ];

  function loadSavedReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUserReview(review) {
    try {
      const existing = loadSavedReviews();
      existing.unshift(review);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 6)));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < full; i++) html += '<i class="fas fa-star"></i>';
    if (hasHalf) html += '<i class="fas fa-star-half-alt"></i>';
    return html;
  }

  let allTestimonials = [...loadSavedReviews(), ...baseTestimonials];
  let activeCategory = 'all';
  let currentPage = 0;
  let isPaused = false;

  function getPageSize() {
    if (window.innerWidth < 768) return 2;
    if (window.innerWidth < 1100) return 2;
    return 4;
  }

  function getFiltered() {
    if (activeCategory === 'all') return allTestimonials;
    return allTestimonials.filter(item => item.category === activeCategory);
  }

  function renderTestimonials() {
    if (!grid) return;
    const filtered = getFiltered();
    const pageSize = getPageSize();
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (currentPage >= totalPages) currentPage = 0;

    const slice = filtered.slice(currentPage * pageSize, currentPage * pageSize + pageSize);

    grid.innerHTML = slice.map(item => {
      const safeName = escapeHtml(item.name);
      const safeRole = escapeHtml(item.role || 'Verified Investor');
      const safeLocation = escapeHtml(item.location || 'Global');
      const safeTier = escapeHtml(item.tier || 'Crypto Assets');
      const safeMeta = escapeHtml(item.meta || 'Verified Member');
      const safeQuote = escapeHtml(item.quote);
      const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=0f172a&color=f8fafc&rounded=true&size=96`;
      const imgSrc = item.avatar && item.avatar.trim() !== '' ? item.avatar : fallbackAvatar;

      return `
        <div class="testimonial-card">
          <div class="testimonial-card-top">
            <div class="stars" aria-label="${item.rating} out of 5 stars">
              ${renderStars(item.rating)}
            </div>
            <span class="testimonial-tier-badge">${safeTier}</span>
          </div>
          <div class="quote-icon" aria-hidden="true"><i class="fas fa-quote-right"></i></div>
          <div class="testimonial-content">
            <p>"${safeQuote}"</p>
          </div>
          <div class="testimonial-author">
            <div class="testimonial-photo">
              <img src="${imgSrc}" alt="${safeName}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackAvatar}';">
            </div>
            <div class="author-info">
              <h4>${safeName} <i class="fas fa-check-circle verified-badge" title="Verified Investor"></i></h4>
              <span>${safeRole} &bull; <i class="fas fa-map-marker-alt"></i> ${safeLocation}</span>
              <div class="meta-date">${safeMeta}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (pageLabel) {
      pageLabel.textContent = `${currentPage + 1} / ${totalPages}`;
    }
    if (prevBtn) prevBtn.disabled = totalPages <= 1;
    if (nextBtn) nextBtn.disabled = totalPages <= 1;
  }

  if (grid) {
    renderTestimonials();

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.testimonialFilter || 'all';
        currentPage = 0;
        filterBtns.forEach(b => {
          const isCurrent = b === btn;
          b.classList.toggle('is-active', isCurrent);
          b.setAttribute('aria-pressed', String(isCurrent));
        });
        renderTestimonials();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const totalPages = Math.max(1, Math.ceil(getFiltered().length / getPageSize()));
        currentPage = (currentPage - 1 + totalPages) % totalPages;
        renderTestimonials();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const totalPages = Math.max(1, Math.ceil(getFiltered().length / getPageSize()));
        currentPage = (currentPage + 1) % totalPages;
        renderTestimonials();
      });
    }

    grid.addEventListener('mouseenter', () => { isPaused = true; });
    grid.addEventListener('mouseleave', () => { isPaused = false; });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderTestimonials, 200);
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      setInterval(() => {
        if (document.hidden || isPaused) return;
        const totalPages = Math.ceil(getFiltered().length / getPageSize());
        if (totalPages > 1) {
          currentPage = (currentPage + 1) % totalPages;
          renderTestimonials();
        }
      }, 7500);
    }
  }

  // Handle testimonial form submission
  const testimonialForm = document.getElementById('testimonialForm');
  if (testimonialForm) {
    testimonialForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const testimony = document.getElementById('testimony').value.trim();

      if (!fullName || !email || !testimony) {
        alert('Please fill in all fields.');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      const newReview = {
        name: fullName,
        role: 'Verified Client',
        location: 'Global',
        category: 'crypto',
        tier: 'New Review',
        rating: 5,
        meta: 'Submitted Just Now',
        avatar: '',
        quote: testimony
      };

      allTestimonials.unshift(newReview);
      saveUserReview(newReview);
      activeCategory = 'all';
      currentPage = 0;
      filterBtns.forEach(b => {
        const isAll = b.dataset.testimonialFilter === 'all';
        b.classList.toggle('is-active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      renderTestimonials();

      const submitBtn = testimonialForm.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '✓ Testimony Sent!';
      submitBtn.style.background = '#4CAF50';

      setTimeout(() => {
        testimonialForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = '#000';
      }, 2000);
    });
  }
});

// Handle referral tracking from URL
document.addEventListener('DOMContentLoaded', function() {
  const urlParams = new URLSearchParams(window.location.search);
  const ref = urlParams.get('ref');
  
  if (ref) {
    localStorage.setItem('referralUser', ref);
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});

// ==================================================
// INSTITUTIONAL SETTLEMENT & INVESTOR ACTIVITY STREAM
// ==================================================
document.addEventListener('DOMContentLoaded', function() {
  const feedContainer = document.getElementById('activity-feed');
  if (!feedContainer) return;

  const volumeEl = document.getElementById('activity-total-volume');
  const filterButtons = document.querySelectorAll('[data-activity-filter]');

  const VISIBLE_ROWS = 8;
  const MAX_HISTORY = 32;
  let activeFilter = 'all';
  let rollingVolume = 18426950.0;
  let activities = [];

  const accountPool = [
    'Inst. Desk #4092 · UK', 'Prime Vault #8814 · US', 'Custody #2731 · SG',
    'Treasury #5519 · CH', 'Capital Desk #1904 · AE', 'Hedge Node #7340 · DE',
    'J***n M. · UK', 'D***d W. · US', 'S***h K. · DE', 'C***n W. · SG',
    'A***a R. · AE', 'L***s M. · CH', 'E***a P. · CA', 'K***e M. · GH',
    'Y***i S. · JP', 'T***q A. · QA', 'O***r F. · GB', 'M***a N. · NL',
    'H***o T. · JP', 'F***a N. · AE', 'C***s M. · BR', 'R***n R. · AU',
    'P***a S. · IN', 'I***m M. · NG', 'E***n T. · UK', 'G***i B. · IT',
    'Syndicate #6410 · HK', 'Liquidity #3185 · LU'
  ];

  const assets = [
    { symbol: 'USDT', network: 'TRC-20', rate: 1, prefix: 'T', style: 'base58', decimals: 2 },
    { symbol: 'USDT', network: 'ERC-20', rate: 1, prefix: '0x', style: 'hex', decimals: 2 },
    { symbol: 'USDC', network: 'Solana', rate: 1, prefix: '', style: 'base58', decimals: 2 },
    { symbol: 'BTC', network: 'Bitcoin', rate: 96400, prefix: 'bc1q', style: 'bech32', decimals: 4 },
    { symbol: 'ETH', network: 'ERC-20', rate: 3420, prefix: '0x', style: 'hex', decimals: 4 },
    { symbol: 'SOL', network: 'Solana', rate: 192, prefix: '', style: 'base58', decimals: 2 },
    { symbol: 'BNB', network: 'BEP-20', rate: 645, prefix: '0x', style: 'hex', decimals: 3 }
  ];

  function randomFrom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function randomChars(length, charset) {
    let out = '';
    for (let i = 0; i < length; i++) {
      out += charset[Math.floor(Math.random() * charset.length)];
    }
    return out;
  }

  function generateTxHash(asset) {
    const hex = '0123456789abcdef';
    const base58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    const bech32 = '023456789acdefghjklmnpqrstuvwxyz';

    if (asset.style === 'hex') {
      return `0x${randomChars(4, hex)}...${randomChars(4, hex)}`;
    }
    if (asset.style === 'bech32') {
      return `bc1q${randomChars(3, bech32)}...${randomChars(4, bech32)}`;
    }
    return `${asset.prefix}${randomChars(4, base58)}...${randomChars(4, base58)}`;
  }

  function generateRealisticAmount(type) {
    const centsPool = [0, 0, 0, 0.25, 0.5, 0.75, 0.4, 0.8];
    const cents = randomFrom(centsPool);
    const tierRoll = Math.random();
    let whole;

    if (type === 'deposit') {
      if (tierRoll < 0.35) {
        whole = Math.floor(Math.random() * (4800 - 450 + 1)) + 450;
      } else if (tierRoll < 0.82) {
        whole = Math.floor(Math.random() * (34000 - 5000 + 1)) + 5000;
      } else {
        whole = Math.floor(Math.random() * (98500 - 38000 + 1)) + 38000;
      }
    } else {
      if (tierRoll < 0.55) {
        whole = Math.floor(Math.random() * (4600 - 320 + 1)) + 320;
      } else {
        whole = Math.floor(Math.random() * (28500 - 5200 + 1)) + 5200;
      }
    }

    // Round larger institutional tickets cleanly to nearest $10 for realism
    if (whole >= 10000) {
      whole = Math.round(whole / 10) * 10;
      return whole;
    }
    return Number((whole + cents).toFixed(2));
  }

  function formatRelativeTime(timestampMs) {
    const elapsedSec = Math.max(0, Math.floor((Date.now() - timestampMs) / 1000));
    if (elapsedSec < 5) return 'Just now';
    if (elapsedSec < 60) return `${elapsedSec}s ago`;
    const mins = Math.floor(elapsedSec / 60);
    return `${mins}m ago`;
  }

  function createActivityRecord(offsetSeconds = 0, initialStatus = 'confirming') {
    const type = Math.random() > 0.38 ? 'deposit' : 'withdrawal';
    const asset = randomFrom(assets);
    const usdAmount = generateRealisticAmount(type);
    const tokenQty = (usdAmount / asset.rate).toFixed(asset.decimals);

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      account: randomFrom(accountPool),
      asset,
      txHash: generateTxHash(asset),
      usdAmount,
      tokenQty,
      status: initialStatus,
      createdAt: Date.now() - offsetSeconds * 1000
    };
  }

  function buildRowElement(record, animate = true) {
    const row = document.createElement('div');
    row.className = 'activity-item';
    row.dataset.id = record.id;

    if (!animate) {
      row.style.animation = 'none';
      row.style.opacity = '1';
      row.style.transform = 'translateY(0)';
    }

    const isDeposit = record.type === 'deposit';
    const iconClass = isDeposit ? 'fas fa-arrow-down' : 'fas fa-arrow-up';
    const sign = isDeposit ? '+' : '-';
    const formattedUsd = record.usdAmount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    const statusClass = record.status === 'confirmed' ? 'is-confirmed' : 'is-confirming';
    const statusLabel = record.status === 'confirmed' ? 'Confirmed' : 'Confirming';

    row.innerHTML = `
      <div class="activity-info">
        <div class="activity-icon ${record.type}" aria-hidden="true">
          <i class="${iconClass}"></i>
        </div>
        <div class="activity-account">
          <span class="activity-name">${record.account}</span>
          <span class="activity-time" data-ts="${record.createdAt}">${formatRelativeTime(record.createdAt)}</span>
        </div>
      </div>
      <div class="activity-asset">
        <span class="activity-asset-badge">${record.asset.symbol}</span>
        <span class="activity-network">${record.asset.network}</span>
      </div>
      <div class="activity-tx">${record.txHash}</div>
      <div class="activity-status-cell">
        <span class="activity-status-badge ${statusClass}">
          <span class="activity-status-dot" aria-hidden="true"></span>
          <span class="activity-status-text">${statusLabel}</span>
        </span>
      </div>
      <div class="activity-amount-wrap">
        <span class="activity-amount ${record.type}">${sign}$${formattedUsd}</span>
        <span class="activity-token-qty">${Number(record.tokenQty).toLocaleString('en-US', { minimumFractionDigits: record.asset.decimals, maximumFractionDigits: record.asset.decimals })} ${record.asset.symbol}</span>
      </div>
    `;

    return row;
  }

  function renderFilteredFeed(animateTop = false) {
    const filtered = activeFilter === 'all'
      ? activities
      : activities.filter(item => item.type === activeFilter);

    const visible = filtered.slice(0, VISIBLE_ROWS);
    feedContainer.innerHTML = '';

    visible.forEach((record, index) => {
      const shouldAnimate = animateTop && index === 0;
      feedContainer.appendChild(buildRowElement(record, shouldAnimate));
    });
  }

  function updateVolumeMetric(amount) {
    rollingVolume += amount;
    if (volumeEl) {
      volumeEl.textContent = `$${rollingVolume.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`;
    }
  }

  function pushLiveActivity() {
    if (!document.hidden) {
      const record = createActivityRecord(0, 'confirming');
      activities.unshift(record);
      if (activities.length > MAX_HISTORY) {
        activities.pop();
      }

      updateVolumeMetric(record.usdAmount);
      renderFilteredFeed(activeFilter === 'all' || activeFilter === record.type);

      // Transition from Confirming -> Confirmed on-chain after ~1.6s
      setTimeout(() => {
        record.status = 'confirmed';
        const row = feedContainer.querySelector(`[data-id="${record.id}"]`);
        if (row) {
          const badge = row.querySelector('.activity-status-badge');
          const textEl = row.querySelector('.activity-status-text');
          if (badge && textEl) {
            badge.classList.remove('is-confirming');
            badge.classList.add('is-confirmed');
            textEl.textContent = 'Confirmed';
          }
        }
      }, 1600);
    }

    const nextInterval = Math.random() * (4200 - 2200) + 2200;
    setTimeout(pushLiveActivity, nextInterval);
  }

  // Bind filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.activityFilter || 'all';
      filterButtons.forEach(b => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      renderFilteredFeed(false);
    });
  });

  // Update relative timestamps naturally every 5 seconds
  setInterval(() => {
    if (document.hidden) return;
    feedContainer.querySelectorAll('.activity-time[data-ts]').forEach(el => {
      const ts = Number(el.dataset.ts);
      if (ts) el.textContent = formatRelativeTime(ts);
    });
  }, 5000);

  // Seed initial institutional history with staggered realistic timestamps
  for (let i = 0; i < 16; i++) {
    activities.push(createActivityRecord((i + 1) * 14, 'confirmed'));
  }
  renderFilteredFeed(false);
  setTimeout(pushLiveActivity, 2200);
});
