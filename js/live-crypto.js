const COINS = [
  'bitcoin',
  'ethereum',
  'tether',
  'binancecoin',
  'solana',
  'ripple',
  'usd-coin',
  'cardano',
  'dogecoin',
  'tron',
  'the-open-network',
  'avalanche-2',
  'chainlink',
  'sui',
  'polkadot',
  'litecoin'
];

// Realistic institutional fallback snapshot in case CoinGecko rate-limits or is unreachable
const FALLBACK_SNAPSHOT = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', market_cap_rank: 1, current_price: 96420.5, price_change_percentage_24h: 2.48, market_cap: 1908400000000, total_volume: 44210000000, image: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png', sparkline_in_7d: { price: [91200, 92400, 91800, 93500, 94100, 95200, 96420] } },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', market_cap_rank: 2, current_price: 3428.75, price_change_percentage_24h: 1.92, market_cap: 412800000000, total_volume: 21850000000, image: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png', sparkline_in_7d: { price: [3240, 3290, 3260, 3340, 3380, 3395, 3428] } },
  { id: 'tether', symbol: 'usdt', name: 'Tether', market_cap_rank: 3, current_price: 1.0, price_change_percentage_24h: 0.02, market_cap: 138500000000, total_volume: 68400000000, image: 'https://assets.coingecko.com/coins/images/325/small/Tether.png', sparkline_in_7d: { price: [0.9998, 1.0001, 0.9999, 1.0, 1.0002, 0.9999, 1.0] } },
  { id: 'ripple', symbol: 'xrp', name: 'XRP', market_cap_rank: 4, current_price: 2.38, price_change_percentage_24h: 4.15, market_cap: 136200000000, total_volume: 8920000000, image: 'https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png', sparkline_in_7d: { price: [2.12, 2.18, 2.15, 2.24, 2.29, 2.34, 2.38] } },
  { id: 'binancecoin', symbol: 'bnb', name: 'BNB', market_cap_rank: 5, current_price: 684.3, price_change_percentage_24h: -0.74, market_cap: 98400000000, total_volume: 2140000000, image: 'https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png', sparkline_in_7d: { price: [695, 692, 698, 690, 688, 686, 684] } },
  { id: 'solana', symbol: 'sol', name: 'Solana', market_cap_rank: 6, current_price: 214.6, price_change_percentage_24h: 3.64, market_cap: 102900000000, total_volume: 5840000000, image: 'https://assets.coingecko.com/coins/images/4128/small/solana.png', sparkline_in_7d: { price: [198, 201, 204, 202, 208, 211, 214.6] } },
  { id: 'usd-coin', symbol: 'usdc', name: 'USDC', market_cap_rank: 7, current_price: 1.0, price_change_percentage_24h: 0.01, market_cap: 42100000000, total_volume: 7420000000, image: 'https://assets.coingecko.com/coins/images/6319/small/usdc.png', sparkline_in_7d: { price: [1.0, 0.9999, 1.0001, 1.0, 1.0, 0.9999, 1.0] } },
  { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', market_cap_rank: 8, current_price: 0.3842, price_change_percentage_24h: -1.35, market_cap: 56400000000, total_volume: 3920000000, image: 'https://assets.coingecko.com/coins/images/5/small/dogecoin.png', sparkline_in_7d: { price: [0.402, 0.398, 0.395, 0.391, 0.389, 0.387, 0.384] } },
  { id: 'cardano', symbol: 'ada', name: 'Cardano', market_cap_rank: 9, current_price: 1.04, price_change_percentage_24h: 2.18, market_cap: 36800000000, total_volume: 1640000000, image: 'https://assets.coingecko.com/coins/images/975/small/cardano.png', sparkline_in_7d: { price: [0.97, 0.98, 1.0, 0.99, 1.01, 1.03, 1.04] } },
  { id: 'tron', symbol: 'trx', name: 'TRON', market_cap_rank: 10, current_price: 0.2584, price_change_percentage_24h: 1.12, market_cap: 22300000000, total_volume: 1120000000, image: 'https://assets.coingecko.com/coins/images/1094/small/tron-logo.png', sparkline_in_7d: { price: [0.249, 0.251, 0.252, 0.254, 0.255, 0.257, 0.258] } },
  { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', market_cap_rank: 11, current_price: 42.18, price_change_percentage_24h: -0.92, market_cap: 17200000000, total_volume: 740000000, image: 'https://assets.coingecko.com/coins/images/12559/small/Avalanche_Circle_RedWhite_Trans.png', sparkline_in_7d: { price: [43.5, 43.1, 42.9, 42.7, 42.5, 42.3, 42.18] } },
  { id: 'chainlink', symbol: 'link', name: 'Chainlink', market_cap_rank: 12, current_price: 24.65, price_change_percentage_24h: 5.24, market_cap: 15500000000, total_volume: 980000000, image: 'https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png', sparkline_in_7d: { price: [22.1, 22.6, 23.0, 23.4, 23.9, 24.2, 24.65] } },
  { id: 'the-open-network', symbol: 'ton', name: 'Toncoin', market_cap_rank: 13, current_price: 6.14, price_change_percentage_24h: 1.46, market_cap: 15600000000, total_volume: 410000000, image: 'https://assets.coingecko.com/coins/images/17980/small/ton_symbol.png', sparkline_in_7d: { price: [5.85, 5.92, 5.96, 6.01, 6.05, 6.1, 6.14] } },
  { id: 'sui', symbol: 'sui', name: 'Sui', market_cap_rank: 14, current_price: 4.32, price_change_percentage_24h: 6.08, market_cap: 12600000000, total_volume: 1450000000, image: 'https://assets.coingecko.com/coins/images/26375/small/sui-ocean-square.png', sparkline_in_7d: { price: [3.84, 3.92, 4.01, 4.08, 4.16, 4.24, 4.32] } },
  { id: 'polkadot', symbol: 'dot', name: 'Polkadot', market_cap_rank: 16, current_price: 8.42, price_change_percentage_24h: -0.45, market_cap: 12100000000, total_volume: 390000000, image: 'https://assets.coingecko.com/coins/images/12171/small/polkadot.png', sparkline_in_7d: { price: [8.6, 8.55, 8.52, 8.48, 8.46, 8.44, 8.42] } },
  { id: 'litecoin', symbol: 'ltc', name: 'Litecoin', market_cap_rank: 19, current_price: 112.4, price_change_percentage_24h: 1.75, market_cap: 8450000000, total_volume: 720000000, image: 'https://assets.coingecko.com/coins/images/2/small/litecoin.png', sparkline_in_7d: { price: [106.8, 108.2, 109.1, 110.0, 110.8, 111.7, 112.4] } }
];

let globalCryptoData = [];
let currentFilter = 'all';
let searchQuery = '';
let showAll = false;
const INITIAL_LIMIT = 8;
let searchTimeout;

function formatCompactCurrency(value) {
  if (!Number.isFinite(value) || value <= 0) return 'N/A';
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  return `$${value.toLocaleString('en-US')}`;
}

function formatPrice(price) {
  if (!Number.isFinite(price)) return '$0.00';
  if (price >= 100) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  if (price >= 1) {
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}`;
  }
  return `$${price.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 6 })}`;
}

function buildSparklineSvg(prices, isPositive) {
  const strokeColor = isPositive ? '#22c55e' : '#ef4444';
  const fillColor = isPositive ? 'rgba(34, 197, 94, 0.14)' : 'rgba(239, 68, 68, 0.14)';
  const series = Array.isArray(prices) && prices.length >= 2 ? prices : [1, 1.01, 1.0, 1.02];

  // Downsample to max 24 points for crisp rendering
  const step = Math.max(1, Math.floor(series.length / 24));
  const points = series.filter((_, idx) => idx % step === 0 || idx === series.length - 1);

  const width = 120;
  const height = 34;
  const pad = 2;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - pad - ((val - min) / range) * (height - pad * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const linePath = coords.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  return `
    <svg class="crypto-sparkline-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <path d="${areaPath}" fill="${fillColor}" />
      <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
}

function injectControls() {
  const section = document.querySelector('.crypto-section');
  if (!section || document.getElementById('crypto-controls')) return;

  const controlsHtml = `
    <div id="crypto-controls" class="crypto-controls">
      <div class="crypto-filters" role="group" aria-label="Filter tokens">
        <button type="button" class="filter-btn active" data-filter="all">All Assets</button>
        <button type="button" class="filter-btn" data-filter="gainers">Top Gainers</button>
        <button type="button" class="filter-btn" data-filter="losers">Losers</button>
      </div>
      <div class="crypto-search-wrap">
        <i class="fas fa-search crypto-search-icon" aria-hidden="true"></i>
        <input type="text" id="cryptoSearch" class="crypto-search" placeholder="Search BTC, ETH, SOL..." aria-label="Search cryptocurrency tokens" />
      </div>
    </div>
  `;

  const lastUpdated = document.getElementById('crypto-last-updated');
  if (lastUpdated) {
    lastUpdated.insertAdjacentHTML('beforebegin', controlsHtml);
  }

  const container = document.getElementById('crypto-container');
  if (container) {
    const actionsHtml = `
      <div class="crypto-actions">
        <button type="button" id="cryptoShowMore" class="crypto-show-more-btn" style="display: none;">View All Tokens</button>
      </div>
    `;
    container.insertAdjacentHTML('afterend', actionsHtml);
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentFilter = e.currentTarget.dataset.filter || 'all';
      showAll = false;
      renderCryptoCards();
    });
  });

  const searchInput = document.getElementById('cryptoSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        searchQuery = e.target.value.trim();
        renderCryptoCards();
      }, 220);
    });
  }

  const showMoreBtn = document.getElementById('cryptoShowMore');
  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderCryptoCards();
    });
  }
}

function renderCryptoCards() {
  const container = document.getElementById('crypto-container');
  const showMoreBtn = document.getElementById('cryptoShowMore');
  if (!container) return;

  const filtered = globalCryptoData.filter(coin => {
    const query = searchQuery.toLowerCase();
    if (query && !coin.name.toLowerCase().includes(query) && !coin.symbol.toLowerCase().includes(query)) {
      return false;
    }
    const change = Number(coin.price_change_percentage_24h || 0);
    if (currentFilter === 'gainers' && change < 0) return false;
    if (currentFilter === 'losers' && change >= 0) return false;
    return true;
  });

  if (showMoreBtn) {
    if (filtered.length <= INITIAL_LIMIT) {
      showMoreBtn.style.display = 'none';
    } else {
      showMoreBtn.style.display = 'inline-flex';
      showMoreBtn.textContent = showAll ? 'Show Less' : `View All ${filtered.length} Tokens`;
    }
  }

  const displayData = showAll ? filtered : filtered.slice(0, INITIAL_LIMIT);
  container.innerHTML = '';

  if (displayData.length === 0) {
    container.innerHTML = `<div class="crypto-empty-state">No digital assets matched your filter.</div>`;
    return;
  }

  const cardsHtml = displayData.map(coin => {
    const change24h = Number(coin.price_change_percentage_24h || 0);
    const isPositive = change24h >= 0;
    const changeClass = isPositive ? 'green' : 'red';
    const changeIcon = isPositive ? '↗' : '↘';
    const symbolUpper = (coin.symbol || '').toUpperCase();
    const marketCap = formatCompactCurrency(coin.market_cap);
    const volume24h = formatCompactCurrency(coin.total_volume);
    const sparkline = buildSparklineSvg(coin.sparkline_in_7d?.price, isPositive);
    const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(symbolUpper || coin.name)}&background=1e293b&color=f8fafc&rounded=true&size=72`;

    return `
      <article class="crypto-card">
        <div class="crypto-card-head">
          <div class="crypto-top">
            <img src="${coin.image}" alt="${coin.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackAvatar}';" />
            <div class="crypto-identity">
              <span class="crypto-name">${coin.name}</span>
              <span class="crypto-symbol">${symbolUpper}</span>
            </div>
          </div>
          <span class="crypto-rank">#${coin.market_cap_rank || '—'}</span>
        </div>

        <div class="crypto-price-row">
          <div class="crypto-price">${formatPrice(coin.current_price)}</div>
          <div class="crypto-change ${changeClass}">
            ${changeIcon} ${Math.abs(change24h).toFixed(2)}%
          </div>
        </div>

        <div class="crypto-sparkline" title="7-day price trend">
          ${sparkline}
        </div>

        <div class="crypto-stats-row">
          <div class="crypto-stat">
            <span class="crypto-stat-label">Market Cap</span>
            <span class="crypto-stat-value">${marketCap}</span>
          </div>
          <div class="crypto-stat crypto-stat--right">
            <span class="crypto-stat-label">24h Vol</span>
            <span class="crypto-stat-value">${volume24h}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.innerHTML = cardsHtml;
}

async function loadCrypto() {
  const container = document.getElementById('crypto-container');
  const lastUpdated = document.getElementById('crypto-last-updated');
  if (!container) return;

  injectControls();

  if (globalCryptoData.length === 0) {
    lastUpdated.textContent = 'Syncing live market feeds...';
    container.innerHTML = Array(INITIAL_LIMIT).fill(`
      <div class="crypto-card loading" aria-hidden="true">
        <div class="crypto-top">
          <div style="width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.08);"></div>
          <div style="height: 16px; width: 96px; background: rgba(255,255,255,0.08); border-radius: 4px;"></div>
        </div>
        <div style="height: 26px; width: 130px; background: rgba(255,255,255,0.08); border-radius: 6px; margin: 6px 0;"></div>
        <div style="height: 34px; width: 100%; background: rgba(255,255,255,0.05); border-radius: 6px;"></div>
      </div>
    `).join('');
  }

  try {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${COINS.join(',')}&order=market_cap_desc&per_page=25&page=1&sparkline=true&price_change_percentage=24h`
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Empty market response');
    }

    globalCryptoData = data;
    renderCryptoCards();

    if (lastUpdated) {
      lastUpdated.innerHTML = `<span class="crypto-live-dot" aria-hidden="true"></span> Live CoinGecko Feed &middot; Updated ${new Date().toLocaleTimeString()}`;
    }
  } catch (error) {
    console.warn('Market feed fallback active:', error?.message || error);

    if (globalCryptoData.length === 0) {
      globalCryptoData = FALLBACK_SNAPSHOT;
      renderCryptoCards();
    }

    if (lastUpdated) {
      lastUpdated.textContent = `Reference Snapshot · Reconnecting (${new Date().toLocaleTimeString()})`;
    }
  }
}

loadCrypto();
setInterval(() => {
  if (!document.hidden) loadCrypto();
}, 30000);
