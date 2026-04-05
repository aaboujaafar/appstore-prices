<template>
  <div class="page">
    <div class="bg-grid"></div>
    <div class="bg-glow glow-1"></div>
    <div class="bg-glow glow-2"></div>

    <main class="container">
      <!-- Header -->
      <header class="header">
        <div class="badge">App Store Worldwide</div>
        <h1>
          Price
          <span class="gradient-text">Explorer</span>
        </h1>
        <p class="subtitle">
          Entre l'ID d'une app pour comparer ses prix dans tous les pays
        </p>
      </header>

      <!-- Search -->
      <div class="search-section">
        <div class="search-box">
          <div class="search-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </div>
          <input
            v-model="appId"
            @keyup.enter="search"
            placeholder="App ID  (ex: 389801252)"
            type="text"
            class="search-input"
          />
          <button @click="search" :disabled="loading || !appId.trim()" class="search-btn">
            <span v-if="!loading">Rechercher</span>
            <span v-else class="btn-loading">
              <svg class="spinner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
            </span>
          </button>
        </div>
        <p class="hint">
          Trouve l'ID dans l'URL App Store :
          apps.apple.com/app/<span class="hint-code">id389801252</span>
        </p>
      </div>

      <!-- Error -->
      <Transition name="fade">
        <div v-if="error" class="error-card">
          <span class="error-icon">✕</span>
          {{ error }}
        </div>
      </Transition>

      <!-- Loading -->
      <Transition name="fade">
        <div v-if="loading" class="loading-section">
          <div class="loading-spinner"></div>
          <p class="loading-text">{{ activeTab === 'prices' ? 'Interrogation de 155 pays...' : 'Récupération des achats intégrés...' }}</p>
          <p class="loading-sub">Cela peut prendre quelques secondes</p>
          <div class="shimmer-bar"><div class="shimmer-fill"></div></div>
        </div>
      </Transition>

      <!-- Results -->
      <Transition name="slide-up">
        <div v-if="(data || iapData) && !loading" class="results">
          <!-- App Info Card -->
          <div class="app-card">
            <img :src="currentAppInfo.icon" :alt="currentAppInfo.name" class="app-icon" />
            <div class="app-details">
              <h2 class="app-name">{{ currentAppInfo.name }}</h2>
              <p class="app-meta">{{ currentAppInfo.seller }} · {{ currentAppInfo.genre }}</p>
            </div>
            <a v-if="currentAppInfo.url" :href="currentAppInfo.url" target="_blank" class="app-link">
              Voir sur l'App Store →
            </a>
          </div>

          <!-- Tab Switcher -->
          <div class="tab-bar">
            <button
              @click="activeTab = 'prices'"
              :class="['tab-btn', { active: activeTab === 'prices' }]"
            >
              Prix de l'app
            </button>
            <button
              @click="switchToIap"
              :class="['tab-btn', { active: activeTab === 'iap' }]"
            >
              Achats intégrés
              <span v-if="iapLoading" class="tab-spinner"></span>
            </button>
          </div>

          <!-- === PRICES TAB === -->
          <template v-if="activeTab === 'prices' && data">
            <!-- Stats -->
            <div class="stats-row">
              <div class="stat">
                <span class="stat-label">Moins cher</span>
                <span class="stat-value green">{{ cheapestDisplay }}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Plus cher</span>
                <span class="stat-value red">{{ expensiveDisplay }}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Disponible dans</span>
                <span class="stat-value blue">{{ data.results.length }} pays</span>
              </div>
              <div class="stat">
                <span class="stat-label">Gratuit dans</span>
                <span class="stat-value orange">{{ freeCount }} pays</span>
              </div>
            </div>

            <!-- Toolbar -->
            <div class="toolbar">
              <div class="sort-buttons">
                <button
                  v-for="s in sorts"
                  :key="s.value"
                  @click="sortBy = s.value"
                  :class="['sort-btn', { active: sortBy === s.value }]"
                >
                  {{ s.label }}
                </button>
              </div>
              <input
                v-model="filterText"
                class="filter-input"
                placeholder="Filtrer un pays..."
              />
            </div>

            <!-- Price Grid -->
            <TransitionGroup name="list" tag="div" class="price-grid">
              <div
                v-for="(item, i) in sortedResults"
                :key="item.code"
                :class="['price-card', {
                  cheapest: item.isCheapest,
                  expensive: item.isMostExpensive
                }]"
                :style="{ '--delay': Math.min(i * 15, 500) + 'ms' }"
              >
                <div class="card-left">
                  <span class="card-flag">{{ item.flag }}</span>
                  <div>
                    <div class="card-country">{{ item.name }}</div>
                    <div class="card-code">{{ item.code }}</div>
                  </div>
                </div>
                <div class="card-right">
                  <template v-if="item.price === 0">
                    <span class="free-tag">GRATUIT</span>
                  </template>
                  <template v-else>
                    <div class="card-price">{{ item.formattedPrice }}</div>
                    <div class="card-currency">{{ item.currency }}</div>
                  </template>
                </div>
              </div>
            </TransitionGroup>
          </template>

          <!-- === IAP TAB === -->
          <template v-if="activeTab === 'iap'">
            <!-- IAP Loading -->
            <div v-if="iapLoading" class="loading-section">
              <div class="loading-spinner"></div>
              <p class="loading-text">Récupération des achats intégrés...</p>
              <p class="loading-sub">Scraping de l'App Store — cela peut être long</p>
              <div class="shimmer-bar"><div class="shimmer-fill"></div></div>
            </div>

            <!-- IAP Error -->
            <div v-else-if="iapError" class="error-card">
              <span class="error-icon">✕</span>
              {{ iapError }}
            </div>

            <!-- IAP Results -->
            <template v-else-if="iapData">
              <div class="stats-row">
                <div class="stat">
                  <span class="stat-label">Achats intégrés</span>
                  <span class="stat-value blue">{{ iapData.iapNames.length }}</span>
                </div>
                <div class="stat">
                  <span class="stat-label">Pays avec données</span>
                  <span class="stat-value green">{{ iapData.results.length }}</span>
                </div>
              </div>

              <!-- IAP Selector -->
              <div v-if="iapData.iapNames.length > 0" class="toolbar">
                <div class="sort-buttons iap-selector">
                  <button
                    v-for="name in iapData.iapNames"
                    :key="name"
                    @click="selectedIap = name"
                    :class="['sort-btn', { active: selectedIap === name }]"
                  >
                    {{ name }}
                  </button>
                </div>
                <input
                  v-model="iapFilterText"
                  class="filter-input"
                  placeholder="Filtrer un pays..."
                />
              </div>

              <!-- IAP Price Grid -->
              <TransitionGroup name="list" tag="div" class="price-grid">
                <div
                  v-for="(item, i) in filteredIapResults"
                  :key="item.code"
                  class="price-card"
                  :style="{ '--delay': Math.min(i * 15, 500) + 'ms' }"
                >
                  <div class="card-left">
                    <span class="card-flag">{{ item.flag }}</span>
                    <div>
                      <div class="card-country">{{ item.name }}</div>
                      <div class="card-code">{{ item.code }}</div>
                    </div>
                  </div>
                  <div class="card-right">
                    <div class="card-price">{{ item.formattedPrice }}</div>
                  </div>
                </div>
              </TransitionGroup>

              <!-- No IAP data -->
              <div v-if="iapData.iapNames.length === 0" class="empty-state">
                <p>Aucun achat intégré trouvé pour cette application.</p>
              </div>
            </template>
          </template>
        </div>
      </Transition>

      <!-- Empty State -->
      <div v-if="!loading && !data && !iapData && searched" class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>Aucun résultat. Vérifie l'ID de l'application.</p>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <p>Données fournies par l'API iTunes d'Apple · Prix en devises locales</p>
      </footer>
    </main>
  </div>
</template>

<script setup>
const appId = ref('')
const loading = ref(false)
const error = ref('')
const data = ref(null)
const searched = ref(false)
const sortBy = ref('price-asc')
const filterText = ref('')
const activeTab = ref('prices')

// IAP state
const iapData = ref(null)
const iapLoading = ref(false)
const iapError = ref('')
const iapFilterText = ref('')
const selectedIap = ref('')
const iapFetchedForId = ref('')
const route = useRoute()

const sorts = [
  { label: 'Prix ↑', value: 'price-asc' },
  { label: 'Prix ↓', value: 'price-desc' },
  { label: 'A → Z', value: 'name' }
]

const currentAppInfo = computed(() => {
  return data.value?.appInfo || iapData.value?.appInfo || {}
})

const paidResults = computed(() => data.value?.results.filter(r => r.price > 0) || [])
const freeCount = computed(() => data.value?.results.filter(r => r.price === 0).length || 0)

const cheapestDisplay = computed(() => {
  if (!paidResults.value.length) return '—'
  const c = [...paidResults.value].sort((a, b) => a.price - b.price)[0]
  return `${c.flag} ${c.formattedPrice}`
})

const expensiveDisplay = computed(() => {
  if (!paidResults.value.length) return '—'
  const c = [...paidResults.value].sort((a, b) => b.price - a.price)[0]
  return `${c.flag} ${c.formattedPrice}`
})

const sortedResults = computed(() => {
  if (!data.value) return []
  let items = [...data.value.results]

  if (filterText.value.trim()) {
    const q = filterText.value.toLowerCase()
    items = items.filter(r =>
      r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q)
    )
  }

  const minPrice = paidResults.value.length
    ? Math.min(...paidResults.value.map(r => r.price)) : 0
  const maxPrice = paidResults.value.length
    ? Math.max(...paidResults.value.map(r => r.price)) : 0

  items = items.map(r => ({
    ...r,
    isCheapest: r.price > 0 && r.price === minPrice,
    isMostExpensive: r.price > 0 && r.price === maxPrice
  }))

  if (sortBy.value === 'price-asc') items.sort((a, b) => a.price - b.price)
  else if (sortBy.value === 'price-desc') items.sort((a, b) => b.price - a.price)
  else items.sort((a, b) => a.name.localeCompare(b.name))

  return items
})

// IAP: filtered results for the selected IAP name
const filteredIapResults = computed(() => {
  if (!iapData.value || !selectedIap.value) return []
  let items = iapData.value.results
    .map(r => {
      const iap = r.iaps.find(i => i.name === selectedIap.value)
      if (!iap) return null
      return { code: r.code, name: r.name, flag: r.flag, formattedPrice: iap.formattedPrice }
    })
    .filter(Boolean)

  if (iapFilterText.value.trim()) {
    const q = iapFilterText.value.toLowerCase()
    items = items.filter(r =>
      r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q)
    )
  }

  return items
})

async function search() {
  const id = appId.value.trim().replace(/\D/g, '')
  if (!id) {
    error.value = 'Entre un ID valide (chiffres uniquement)'
    return
  }

  loading.value = true
  error.value = ''
  data.value = null
  iapData.value = null
  iapFetchedForId.value = ''
  searched.value = true
  activeTab.value = 'prices'

  try {
    const res = await $fetch('/api/prices', { params: { id } })
    data.value = res
  } catch (e) {
    error.value = e.statusCode === 404
      ? "Application introuvable. Vérifie l'ID."
      : "Erreur lors de la recherche. Réessaie."
  } finally {
    loading.value = false
  }
}

async function switchToIap() {
  activeTab.value = 'iap'
  const id = appId.value.trim().replace(/\D/g, '')

  // Don't re-fetch if already loaded for this ID
  if (iapFetchedForId.value === id) return
  if (!id) return

  iapLoading.value = true
  iapError.value = ''
  iapData.value = null

  try {
    const res = await $fetch('/api/iap', { params: { id } })
    iapData.value = res
    iapFetchedForId.value = id
    if (res.iapNames.length > 0) {
      selectedIap.value = res.iapNames[0]
    }
  } catch (e) {
    iapError.value = "Impossible de récupérer les achats intégrés. Réessaie."
  } finally {
    iapLoading.value = false
  }
}

const parseAppIdFromQuery = () => {
  const id = route.query.id || route.query.url
  if (typeof id === 'string') {
    const match = id.match(/id(\d+)/)
    return match ? match[1] : null
  }
  return null
}

onMounted(() => {
  // Check if there's an "id" query param to auto-search
  console.log('Route query:', route.query)
  const appIdFromQuery = parseAppIdFromQuery(route.query.url)
  console.log('Parsed app ID from query:', appIdFromQuery)
  if (appIdFromQuery) {
    appId.value = String(appIdFromQuery)
    search()
  }
})
</script>

<style scoped>
.page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

.bg-grid {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
}

.bg-glow {
  position: fixed;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: 0;
  animation: pulse-glow 6s ease-in-out infinite;
}

.glow-1 {
  background: rgba(34, 216, 158, 0.08);
  top: -150px;
  right: -100px;
}

.glow-2 {
  background: rgba(80, 136, 255, 0.06);
  bottom: -200px;
  left: -150px;
  animation-delay: 3s;
}

.container {
  position: relative;
  z-index: 1;
  max-width: 1060px;
  margin: 0 auto;
  padding: 48px 20px 60px;
}

/* Header */
.header {
  text-align: center;
  margin-bottom: 44px;
  animation: fadeUp 0.6s ease;
}

.badge {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 3.5px;
  text-transform: uppercase;
  color: var(--accent);
  background: var(--accent-dim);
  border: 1px solid var(--accent-glow);
  padding: 7px 18px;
  border-radius: 100px;
  margin-bottom: 24px;
}

.header h1 {
  font-size: clamp(32px, 6vw, 56px);
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1;
  margin-bottom: 14px;
}

.gradient-text {
  background: linear-gradient(135deg, var(--accent) 0%, #44ddcc 40%, var(--blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 16px;
  font-weight: 400;
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.5;
}

/* Search */
.search-section {
  margin-bottom: 36px;
  animation: fadeUp 0.6s ease 0.1s both;
}

.search-box {
  display: flex;
  align-items: center;
  max-width: 580px;
  margin: 0 auto 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 6px 6px 6px 18px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-box:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-dim), 0 8px 32px rgba(0,0,0,0.3);
}

.search-icon { color: var(--text-muted); flex-shrink: 0; display: flex; }

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 14px 14px;
  color: var(--text);
  font-family: 'JetBrains Mono', monospace;
  font-size: 15px;
  outline: none;
}

.search-input::placeholder { color: var(--text-muted); }

.search-btn {
  background: var(--accent);
  color: var(--bg);
  border: none;
  border-radius: var(--radius-sm);
  padding: 12px 24px;
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.15s, opacity 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
}

.search-btn:hover:not(:disabled) { transform: translateY(-1px); opacity: 0.9; }
.search-btn:active:not(:disabled) { transform: scale(0.97); }
.search-btn:disabled { opacity: 0.3; cursor: not-allowed; }

.btn-loading { display: flex; align-items: center; }
.spinner-icon { animation: spin 1s linear infinite; }

.hint {
  text-align: center;
  font-size: 13px;
  color: var(--text-muted);
}

.hint-code {
  font-family: 'JetBrains Mono', monospace;
  background: var(--surface-2);
  padding: 2px 8px;
  border-radius: 5px;
  font-size: 12px;
  color: var(--text-secondary);
}

/* Error */
.error-card {
  max-width: 580px;
  margin: 0 auto 28px;
  background: rgba(240, 96, 112, 0.06);
  border: 1px solid rgba(240, 96, 112, 0.2);
  border-radius: var(--radius-sm);
  padding: 14px 20px;
  color: var(--red);
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 10px;
}

.error-icon {
  width: 22px;
  height: 22px;
  background: var(--red);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
}

/* Loading */
.loading-section {
  text-align: center;
  padding: 60px 20px;
}

.loading-spinner {
  width: 44px;
  height: 44px;
  border: 3px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  margin: 0 auto 20px;
}

.loading-text {
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 6px;
}

.loading-sub {
  color: var(--text-muted);
  font-size: 13px;
}

.shimmer-bar {
  max-width: 340px;
  margin: 20px auto 0;
  height: 4px;
  background: var(--surface-2);
  border-radius: 2px;
  overflow: hidden;
}

.shimmer-fill {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent 0%, var(--accent) 50%, transparent 100%);
  background-size: 200% 100%;
  animation: shimmer 1.8s ease-in-out infinite;
}

/* App Card */
.app-card {
  display: flex;
  align-items: center;
  gap: 18px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px 26px;
  margin-bottom: 20px;
  animation: fadeUp 0.5s ease;
  flex-wrap: wrap;
}

.app-icon {
  width: 68px;
  height: 68px;
  border-radius: 16px;
  flex-shrink: 0;
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
}

.app-details { flex: 1; min-width: 200px; }
.app-name { font-size: 22px; font-weight: 700; letter-spacing: -0.5px; margin-bottom: 3px; }
.app-meta { color: var(--text-secondary); font-size: 13px; }

.app-link {
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  padding: 8px 16px;
  border: 1px solid var(--accent-glow);
  border-radius: 8px;
  transition: background 0.2s;
  white-space: nowrap;
}

.app-link:hover { background: var(--accent-dim); }

/* Tab Bar */
.tab-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 5px;
  animation: fadeUp 0.5s ease 0.05s both;
}

.tab-btn {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-muted);
  border-radius: 8px;
  padding: 10px 18px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.tab-btn:hover { color: var(--text); }

.tab-btn.active {
  background: var(--accent-dim);
  color: var(--accent);
  border: 1px solid var(--accent-glow);
}

.tab-spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* IAP Selector */
.iap-selector {
  flex-wrap: wrap;
}

/* Stats */
.stats-row {
  display: flex;
  gap: 10px;
  margin-bottom: 22px;
  flex-wrap: wrap;
  animation: fadeUp 0.5s ease 0.1s both;
}

.stat {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 130px;
}

.stat-label { font-size: 11px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; font-weight: 500; }
.stat-value { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 15px; }
.stat-value.green { color: var(--accent); }
.stat-value.red { color: var(--red); }
.stat-value.blue { color: var(--blue); }
.stat-value.orange { color: var(--orange); }

/* Toolbar */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  gap: 12px;
  flex-wrap: wrap;
  animation: fadeUp 0.5s ease 0.15s both;
}

.sort-buttons { display: flex; gap: 6px; }

.sort-btn {
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 12px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.sort-btn:hover { border-color: var(--border-hover); color: var(--text); }

.sort-btn.active {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-dim);
}

.filter-input {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 16px;
  color: var(--text);
  font-size: 13px;
  font-family: 'Outfit', sans-serif;
  outline: none;
  width: 200px;
  transition: border-color 0.2s;
}

.filter-input:focus { border-color: var(--accent); }
.filter-input::placeholder { color: var(--text-muted); }

/* Price Grid */
.price-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 8px;
}

.price-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
  animation: fadeUp 0.35s ease var(--delay, 0ms) both;
}

.price-card:hover {
  border-color: var(--border-hover);
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.price-card.cheapest {
  border-color: var(--accent);
  background: linear-gradient(135deg, var(--accent-dim), var(--surface));
  box-shadow: 0 0 20px var(--accent-dim);
}

.price-card.expensive {
  border-color: rgba(240, 96, 112, 0.25);
}

.card-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-flag { font-size: 28px; line-height: 1; }
.card-country { font-weight: 600; font-size: 14px; }
.card-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); }

.card-right { text-align: right; }

.card-price {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 700;
  font-size: 16px;
}

.card-currency {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: var(--text-muted);
}

.free-tag {
  background: var(--accent);
  color: var(--bg);
  font-weight: 700;
  font-size: 11px;
  padding: 4px 12px;
  border-radius: 6px;
  letter-spacing: 0.5px;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-muted);
  animation: fadeIn 0.4s ease;
}

.empty-icon { font-size: 48px; margin-bottom: 16px; }

/* Footer */
.footer {
  text-align: center;
  padding: 48px 0 0;
  color: var(--text-muted);
  font-size: 12px;
}

/* Transitions */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-up-enter-active { transition: all 0.5s ease; }
.slide-up-enter-from { opacity: 0; transform: translateY(20px); }

.list-enter-active { transition: all 0.3s ease; }
.list-enter-from { opacity: 0; transform: translateY(10px); }
.list-move { transition: transform 0.3s ease; }

@media (max-width: 640px) {
  .container { padding: 32px 14px 40px; }
  .search-box { flex-direction: column; padding: 10px; gap: 8px; }
  .search-input { padding: 12px; }
  .search-btn { width: 100%; padding: 14px; }
  .search-icon { display: none; }
  .app-card { flex-direction: column; text-align: center; }
  .price-grid { grid-template-columns: 1fr; }
  .stats-row { flex-direction: column; }
  .toolbar { flex-direction: column; align-items: stretch; }
  .filter-input { width: 100%; }
}
</style>
