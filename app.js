// ── State ──
let activeTab = 'news';
let selectedLayer = null;
let currentCountry = null;
let allFeatures = [];
let labels = [];
let geojson = null;
let newsInterval = null;
// ── Mock news data per region ──

async function fetchNews(countryName) {
  const apiKey = "d9d202b1884c4424bd640646576f4f21";

  const url = `https://newsapi.org/v2/everything?q=${countryName}&pageSize=6&sortBy=publishedAt&language=en&apiKey=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "ok") {
      console.error("API Error:", data);
      return [];
    }

    return data.articles.map(a => ({
      headline: a.title,
      source: a.source.name,
      time: new Date(a.publishedAt).toLocaleTimeString(),
      url: a.url
    }));

  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

const statsDb = {
  default: { pop: '—', gdp: '—', area: '—', hdi: '—' },
  US: { pop: '331M', gdp: '$25.5T', area: '9.8M km²', hdi: '0.926' },
  Russia: { pop: '144M', gdp: '$2.2T', area: '17.1M km²', hdi: '0.822' },
  China: { pop: '1.41B', gdp: '$17.9T', area: '9.6M km²', hdi: '0.768' },
  India: { pop: '1.44B', gdp: '$3.7T', area: '3.3M km²', hdi: '0.644' },
  Germany: { pop: '84M', gdp: '$4.1T', area: '357K km²', hdi: '0.942' },
  Brazil: { pop: '215M', gdp: '$1.9T', area: '8.5M km²', hdi: '0.754' },
};

// ── Toast ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── Panel render ──
function renderPanel(name) {
  currentCountry = name;

  document.getElementById('panelCountry').textContent = name;
  document.getElementById('panelMeta').textContent = '↳ live news updating...';
  document.getElementById('panelTabs').style.display = 'flex';
  document.getElementById('selectedChip').style.display = 'flex';
  document.getElementById('selectedName').textContent = name;

  renderTab(activeTab, name);

  if (newsInterval) clearInterval(newsInterval);

  newsInterval = setInterval(() => {
    if (activeTab === 'news' && currentCountry) {
      renderTab('news', currentCountry);
    }
  }, 30000);
}

function renderTab(tab, name) {
  activeTab = tab;

  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });

  const body = document.getElementById('panelBody');

  // ✅ NEWS TAB (REAL API)
  if (tab === 'news') {
    body.innerHTML =
      '<div class="news-loading">' +
      '<div class="skeleton" style="height:80px;border-radius:10px;"></div>' +
      '<div class="skeleton" style="height:80px;border-radius:10px;"></div>' +
      '<div class="skeleton" style="height:80px;border-radius:10px;"></div>' +
      '</div>';

    fetchNews(name).then(news => {
      if (!news.length) {
        body.innerHTML = "<p style='color:gray;'>No news found</p>";
        return;
      }

      body.innerHTML = news.map(n => `
        <div class="news-card" onclick="window.open('${n.url}', '_blank')">
          <div class="news-tag tag-science">LIVE</div>
          <div class="news-headline">${n.headline}</div>
          <div class="news-meta">
            <span>${n.source}</span>
            <span>🕒 ${n.time}</span>
          </div>
        </div>
      `).join('');
    });

  }

  // ✅ STATS TAB
  else if (tab === 'stats') {
    const s = statsDb[name] || statsDb.default;

    body.innerHTML = `
      <div class="stat-row">
        <div class="stat-item">
          <div class="stat-label">POPULATION</div>
          <div class="stat-value">${s.pop}</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">GDP</div>
          <div class="stat-value">${s.gdp}</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">AREA</div>
          <div class="stat-value">${s.area}</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">HDI</div>
          <div class="stat-value">${s.hdi}</div>
        </div>
      </div>
    `;
  }

  // ✅ INFO TAB
  else if (tab === 'info') {
    body.innerHTML = `
      <div>
        <h3>${name}</h3>
        <p style="font-size:12px;color:gray;">
          Data for ${name} loaded successfully.
        </p>
      </div>
    `;
  }
}
function renderLeftNews(name) {
  const body = document.getElementById('panelBody');
  body.innerHTML = 'Loading news...';

  fetch(`http://localhost:3000/news?country=${name}`)
    .then(res => res.json())
    .then(data => {
      if (!data.news || data.news.length === 0) {
        body.innerHTML = 'No news found';
        return;
      }
      body.innerHTML = data.news.map(n => `
        <div class="news-card">
          <div class="news-headline">• ${n}</div>
        </div>
      `).join('');
    })
    .catch(err => {
      body.innerHTML = 'Error loading news';
      console.error(err);
    });
}

// ── Tab click ──
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentCountry) renderTab(btn.dataset.tab, currentCountry);
  });
});

// ── Globe setup ──
const globe = Globe()(document.getElementById('globe'))
  .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-day.jpg')
  .atmosphereColor('#ffffff')
  .atmosphereAltitude(0.01);

globe.pointOfView({ lat: 15, lng: 0, altitude: 2 });

function resizeGlobe() {
  const container = document.getElementById('globe-container');
  const size = Math.min(container.clientWidth, container.clientHeight);
  globe.width(size);
  globe.height(size);
}

resizeGlobe();
window.addEventListener('resize', resizeGlobe);
globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.4;

// ── Load Countries onto Globe ──
fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json')
  .then(res => res.json())
  .then(data => {
    allFeatures = data.features;
    document.getElementById('countryCount').textContent = allFeatures.length;

    globe
      .polygonsData(data.features)
      .polygonCapColor(() => 'rgba(0,0,0,0)')
      .polygonSideColor(() => 'rgba(0,0,0,0)')
      .polygonStrokeColor(() => 'rgba(255,255,255,0.15)')
      .onPolygonHover(country => {
        document.body.style.cursor = country ? 'pointer' : null;
      })
      .onPolygonClick(country => {
        const name = country.properties.name;
        const nameLower = name.toLowerCase();
        if (['bermuda'].includes(nameLower)) return;
        currentCountry = name;
        renderPanel(name);

        showToast(`→ ${name} loaded`);
      });

    // ── Load country coordinates for labels + search ──
    fetch('countries-coordinates.json')
      .then(res => res.json())
      .then(coordData => {
        labels = coordData.map(c => ({
          name: (c.name || c.country).toLowerCase().trim(),
          lat: c.lat || c.latitude,
          lng: c.lng || c.longitude
        }));

        console.log('Labels loaded:', labels.length);

        globe
          .labelsData(labels)
          .labelText(d => d.name)
          .labelSize(0.5)
          .labelColor(() => '#1f2937')
          .labelAltitude(0.01);

        // ── Search ──
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.getElementById('searchResults');

        searchInput.addEventListener('input', () => {
          const q = searchInput.value.trim().toLowerCase();

          if (!q) {
            searchResults.style.display = 'none';
            return;
          }

          const matches = labels.filter(c => c.name.includes(q)).slice(0, 7);

          if (!matches.length) {
            searchResults.style.display = 'none';
            return;
          }

          searchResults.innerHTML = matches.map(c =>
            `<div class="search-result-item" data-name="${c.name}">${c.name}</div>`
          ).join('');

          searchResults.style.display = 'block';
        });

        searchResults.addEventListener('click', e => {
          const item = e.target.closest('.search-result-item');
          if (!item) return;

          const name = item.dataset.name;
          searchInput.value = '';
          searchResults.style.display = 'none';

          const match = labels.find(c => c.name === name);
          if (!match) return;

          renderPanel(name);


          globe.pointOfView({ lat: match.lat, lng: match.lng, altitude: 1.5 }, 1200);
          showToast(`→ ${name} loaded`);
        });

        // Close dropdown on outside click
        document.addEventListener('click', e => {
          if (!document.getElementById('searchWrap').contains(e.target)) {
            searchResults.style.display = 'none';
          }
        });
      })
      .catch(() => showToast('⚠ Could not load countries-coordinates.json'));
  })
  .catch(() => showToast('⚠ Could not load country data'));

// ── Tooltip ──
const tooltip = document.getElementById('mapTooltip');
