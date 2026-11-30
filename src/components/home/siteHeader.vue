<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
defineOptions({ name: 'IpsovaNavbar' })
/**
 * Saptivo header — navigation follows the sitemap in "Saptivo Website Content & SEO Copy" (v1.0):
 *   Features (hub + 16 feature pages) · Industries (hub + 5 industry pages) · Integrations · Security · Pricing
 *   Reseller (program, signup) · About · Blog · Contact (separate links)
 *   CTAs: Book a Demo (/demo/) and Get Started (/free-trial/); Reseller Signup in top bar
 *   Layout: full-width white header with an ash top row (dummy phone numbers) and full-width white mega menus
 */
/* logo embedded so it always shows, no file upload needed */
const logoSrc = 'data:image/png;base64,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'
/* Regional contact numbers in international format */
const phones = [
  { label: 'Sri Lanka', flag: 'https://flagcdn.com/w40/lk.png', number: '+94 11 200 0569', href: 'tel:+94112000569' },
  { label: 'Australia', flag: 'https://flagcdn.com/w40/au.png', number: '+61 2 8880 0333', href: 'tel:+61288800333' },
  { label: 'Canada', flag: 'https://flagcdn.com/w40/ca.png', number: '+1 403 800 0111', href: 'tel:+14038000111' }
]
const menuOpen = ref(false)
const openMenu = ref(null) // 'features' | 'industries' | 'reseller' | null (desktop dropdowns)
const mobileSection = ref(null) // open accordion in the mobile menu
const activeGroup = ref(0) // active tab in the Features mega menu
const scrolled = ref(false)
const menuX = ref(0) // left edge of the trigger that opened a compact menu (Industries / Reseller)
/* ---------------- ICONS (24px outline set, drawn inline so no icon package is needed) ---------------- */
const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const ICONS = {
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', c(9, 7, 4), 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  userPlus: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', c(9, 7, 4), 'M19 8v6', 'M22 11h-6'],
  pipeline: ['M3 3v18h18', 'm19 9-5 5-4-4-3 3'],
  file: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
  chat: ['M7.9 20A9 9 0 1 0 4 16.1L2 22z'],
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
  sparkles: ['M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z', 'M19 17v4', 'M17 19h4'],
  zap: ['M13 2 3 14h9l-1 8 10-12h-9z'],
  store: ['M3 9l1-5h16l1 5', 'M4 9v11h16V9', 'M9 20v-6h6v6', 'M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0'],
  box: ['M21 8l-9-5-9 5v8l9 5 9-5z', 'M3.3 7 12 12l8.7-5', 'M12 22V12'],
  wrench: ['M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'],
  lifebuoy: [c(12, 12, 10), c(12, 12, 4), 'm4.93 4.93 4.24 4.24', 'm14.83 9.17 4.24-4.24', 'm14.83 14.83 4.24 4.24', 'm9.17 14.83-4.24 4.24'],
  megaphone: ['m3 11 18-5v12L3 14v-3z', 'M11.6 16.8a3 3 0 1 1-5.8-1.6'],
  chart: ['M12 20V10', 'M18 20V4', 'M6 20v-4'],
  globe: [c(12, 12, 10), 'M2 12h20', 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
  mobile: ['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M12 18h.01'],
  cart: ['M3 3h2l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H6', c(10, 20.5, 1), c(18, 20.5, 1)],
  truck: ['M1 3h15v13H1z', 'M16 8h4l3 3v5h-7z', c(5.5, 18.5, 2.5), c(18.5, 18.5, 2.5)],
  clipboard: ['M9 2h6v4H9z', 'M7 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2', 'm9 14 2 2 4-4'],
  rocket: ['M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z', 'M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z'],
  arrow: ['M5 12h14', 'm13 6 6 6-6 6']
}
/* ---------------- FEATURES (all 16 pages, grouped like the /features/ hub) ---------------- */
const featureGroups = [
  {
    title: 'Sales & CRM',
    description: 'Manage customers and close deals.',
    items: [
      { title: 'Lead & Contact Management', href: '/features/lead-management/', icon: 'users' },
      { title: 'Sales Pipeline & Deals', href: '/features/sales-pipeline/', icon: 'pipeline' },
      { title: 'Quotations & Invoicing', href: '/features/quotations-invoicing/', icon: 'file' },
      { title: 'Customer Portal', href: '/features/customer-portal/', icon: 'globe' }
    ]
  },
  {
    title: 'Communication & Marketing',
    description: 'Connect and engage with customers.',
    items: [
      { title: 'WhatsApp CRM', href: '/features/whatsapp-crm/', icon: 'chat' },
      { title: '3CX Call Integration', href: '/features/3cx-crm-integration/', icon: 'phone' },
      { title: 'Vodia Integration & AI Calls', href: '/features/vodia-integration/', icon: 'sparkles' },
      { title: 'Marketing Campaigns', href: '/features/marketing-campaigns/', icon: 'megaphone' }
    ]
  },
  {
    title: 'Operations & Service',
    description: 'Streamline everyday business operations.',
    items: [
      { title: 'Multi-Branch Management', href: '/features/multi-branch-management/', icon: 'store' },
      { title: 'Inventory & Multi-Warehouse', href: '/features/inventory-management/', icon: 'box' },
      { title: 'Service & AMC Management', href: '/features/service-maintenance-management/', icon: 'wrench' },
      { title: 'Help Desk & Ticketing', href: '/features/help-desk/', icon: 'lifebuoy' }
    ]
  },
  {
    title: 'Automation & Intelligence',
    description: 'Work smarter with data and automation.',
    items: [
      { title: 'Workflow Automation', href: '/features/workflow-automation/', icon: 'zap' },
      { title: 'Reports & Analytics', href: '/features/reports-analytics/', icon: 'chart' },
      { title: 'AI CRM', href: '/features/ai-crm/', icon: 'sparkles' },
      { title: 'Mobile CRM', href: '/features/mobile-crm/', icon: 'mobile' }
    ]
  }
]
/* flat list for the mobile menu */
const features = featureGroups.flatMap((g) => g.items)
const featureColumns = featureGroups
/* ---------------- INDUSTRIES (names, URLs and copy from the /industries/ hub) ---------------- */
const industries = [
  {
    title: 'Retail & Supermarkets',
    description: 'Multi-counter checkouts, instant inventory audits, VIP loyalty tiers and WhatsApp receipts',
    blurb: 'Checkouts, stock and loyalty',
    href: '/industries/retail/',
    icon: 'cart'
  },
  {
    title: 'Wholesale & Distribution',
    description: 'Bulk tier pricing, dealer credit limits and repayment tracking',
    blurb: 'Tier pricing and dealer credit',
    href: '/industries/wholesale-distribution/',
    icon: 'truck'
  },
  {
    title: 'Contractors & Services',
    description: 'Job tracking from enquiry to final payment, milestone deposits and mobile receipts',
    blurb: 'Jobs, deposits and receipts',
    href: '/industries/contractors-services/',
    icon: 'clipboard'
  },
  {
    title: 'Field Service & Maintenance',
    description: 'Installed asset registers, annual maintenance contracts and technician apps',
    blurb: 'Assets, contracts and technicians',
    href: '/industries/field-service/',
    icon: 'wrench'
  },
  {
    title: 'Startups & SMEs',
    description: 'Zero-friction quotations and a clear client pipeline, with no setup fee',
    blurb: 'Quotes and pipeline, no setup fee',
    href: '/industries/startups/',
    icon: 'rocket'
  },
]
const industryColumns = [industries.slice(0, 3), industries.slice(3, 5)]
/* photos on the right-hand card of each mega menu (swap freely) */
const menuPhotos = {
  features: 'https://images.unsplash.com/photo-1742836531271-98fd8151d257?w=900&q=80&auto=format&fit=crop',
  industries: 'https://images.unsplash.com/photo-1753354868616-544973e405c9?w=900&q=80&auto=format&fit=crop',
  industriesSecond: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80&auto=format&fit=crop'
}
/* ---------------- SIMPLE DROPDOWNS ---------------- */
const simpleMenus = [
  {
    key: 'reseller',
    label: 'Reseller',
    items: [
      { title: 'Reseller Program', description: 'Partner with Saptivo and grow with us', href: '/reseller/', icon: 'users' },
      { title: 'Become a Reseller', description: 'Apply to join the program', href: '/reseller/signup/', icon: 'userPlus' }
    ]
  }
]
const plainLinks = [
  { label: 'Integrations', href: '/integrations/' },
  { label: 'Security', href: '/security/' },
  { label: 'Pricing', href: '/pricing/' }
]
/* shown after the Reseller dropdown — names and URLs as in the doc's sitemap */
const trailingLinks = [
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' }
]
/* ---------------- behaviour ---------------- */
let closeTimer = 0
function handleScroll() {
  scrolled.value = window.scrollY > 24
}
/* compact menus open right under the link that triggered them */
function anchor(event) {
  const el = event && event.currentTarget && event.currentTarget.closest ? event.currentTarget.closest('.nav-dd') : null
  if (el) menuX.value = Math.round(el.getBoundingClientRect().left)
}
function openOn(key, event) {
  if (event && event.pointerType && event.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  anchor(event)
  openMenu.value = key
}
function closeSoon(event) {
  if (event && event.pointerType && event.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    openMenu.value = null
  }, 140)
}
function toggleMenu(key, event) {
  clearTimeout(closeTimer)
  anchor(event)
  openMenu.value = openMenu.value === key ? null : key
}
/* Features / Industries are links to their hub pages; on touch screens the first tap opens the menu instead */
function onHubClick(key, event) {
  if (event.pointerType && event.pointerType !== 'mouse') {
    event.preventDefault()
    toggleMenu(key, event)
    return
  }
  closeAll()
}
function toggleMobile(key) {
  mobileSection.value = mobileSection.value === key ? null : key
}
function closeAll() {
  clearTimeout(closeTimer)
  activeGroup.value = 0
  openMenu.value = null
  menuOpen.value = false
  mobileSection.value = null
}
function handleDocumentClick(event) {
  if (!event.target.closest('.nav-dd')) openMenu.value = null
}
function handleKeydown(event) {
  if (event.key === 'Escape') closeAll()
}
onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('keydown', handleKeydown)
})
onBeforeUnmount(() => {
  clearTimeout(closeTimer)
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>
<template>
  <header class="nav-shell" :class="{ scrolled, expanded: menuOpen }" :style="{ '--x': menuX + 'px' }">
    <!-- ASH TOP ROW: regional contact numbers and reseller signup -->
    <div class="topbar">
      <div class="topbar-in">
        <a v-for="ph in phones" :key="ph.href" :href="ph.href" class="tb-phone" :aria-label="ph.label + ': ' + ph.number">
          <img :src="ph.flag" class="tb-flag" alt="" width="22" height="15" draggable="false" />
          <span class="tb-number">{{ ph.number }}</span>
        </a>
        <div class="topbar-actions">
          <router-link to="/reseller/login/" class="topbar-reseller topbar-login" @click="closeAll">Reseller Login</router-link>
          <router-link to="/reseller/signup/" class="topbar-reseller" @click="closeAll">Reseller Signup</router-link>
        </div>
      </div>
    </div>
    <nav class="main-bar" aria-label="Main navigation">
     <div class="bar-in">
      <!-- BRAND (original full-colour logo) -->
      <router-link to="/" class="brand" aria-label="Saptivo CRM home" @click="closeAll">
        <span class="brand-logo" role="img" aria-label="Saptivo CRM" :style="{ '--logo': `url(${logoSrc})` }"></span>
      </router-link>
      <!-- =================================================== DESKTOP LINKS -->
      <div class="desktop-links">
        <!-- FEATURES (mega) -->
        <div class="nav-dd" @pointerenter="openOn('features', $event)" @pointerleave="closeSoon($event)">
          <router-link
            to="/features/"
            class="nav-link"
            :class="{ active: openMenu === 'features' }"
            :aria-expanded="openMenu === 'features'"
            aria-haspopup="true"
            @focus="openMenu = 'features'"
            @click="onHubClick('features', $event)"
          >
            Features
            <svg viewBox="0 0 16 16" class="chevron" fill="none" aria-hidden="true" :class="{ rotate: openMenu === 'features' }"><path d="m4 6 4 4 4-4" /></svg>
          </router-link>
          <Transition name="mega">
                          <div v-if="openMenu === 'features'" class="mega-menu mm mm-features">
                <div class="mm-grid mm-features-grid">
                  <div class="mm-tabs mm-hub-only">
                    <router-link to="/features/" class="mm-hub-link" @click="closeAll">All CRM Features</router-link>
                  </div>
                  <div class="mm-feature-columns">
                    <div v-for="(column, ci) in featureColumns" :key="ci" class="mm-feature-column">
                        <p class="mm-h mm-feature-group-heading">{{ column.title }}</p>
                        <router-link v-for="item in column.items" :key="item.href" :to="item.href" class="mm-it" @click="closeAll">
                        <svg class="ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path v-for="(d, i) in ICONS[item.icon]" :key="i" :d="d" /></svg>
                        <span class="mm-it-t"><strong>{{ item.title }}</strong></span>
                      </router-link>
                    </div>
                  </div>
                  <div class="mm-card mm-feature-card">
                    <img :src="menuPhotos.features" alt="Saptivo CRM features" loading="lazy" decoding="async" @error="$event.target.style.display = 'none'" />
                    <div class="mm-card-ov">
                      <strong>Can't find the feature you need?</strong>
                      <router-link to="/demo/" class="mm-go" aria-label="Book a Demo" @click="closeAll"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></router-link>
                    </div>
                  </div>
                </div>
              </div>
</Transition>
        </div>
        <!-- INDUSTRIES (mega) -->
        <div class="nav-dd dd-industries" @pointerenter="openOn('industries', $event)" @pointerleave="closeSoon($event)">
          <router-link
            to="/industries/"
            class="nav-link"
            :class="{ active: openMenu === 'industries' }"
            :aria-expanded="openMenu === 'industries'"
            aria-haspopup="true"
            @focus="openOn('industries', $event)"
            @click="onHubClick('industries', $event)"
          >
            Industries
            <svg viewBox="0 0 16 16" class="chevron" fill="none" aria-hidden="true" :class="{ rotate: openMenu === 'industries' }"><path d="m4 6 4 4 4-4" /></svg>
          </router-link>
          <Transition name="mega">
                          <div v-if="openMenu === 'industries'" class="mega-menu mm mm-industries">
                <div class="mm-grid mm-industries-grid">
                  <div class="mm-tabs mm-hub-only">
                    <router-link to="/industries/" class="mm-hub-link" @click="closeAll">All Industries</router-link>
                  </div>
                  <div class="mm-industry-columns">
                    <div v-for="(column, ci) in industryColumns" :key="ci" class="mm-industry-column">
                      <router-link v-for="industry in column" :key="industry.href" :to="industry.href" class="mm-it" @click="closeAll">
                        <svg class="ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path v-for="(d, i) in ICONS[industry.icon]" :key="i" :d="d" /></svg>
                        <span class="mm-it-t"><strong>{{ industry.title }}</strong><small>{{ industry.blurb }}</small></span>
                      </router-link>
                    </div>
                  </div>
                  <div class="mm-industry-cards">
                    <div class="mm-card">
                      <img :src="menuPhotos.industries" alt="Retail business owners" loading="lazy" decoding="async" @error="$event.target.style.display = 'none'" />
                      <div class="mm-card-ov mm-industry-feature-copy">
                        <strong>Built for<br />your industry</strong>
                        <span class="mm-industry-feature-subtitle">One powerful CRM, tailored to the way you work.</span>
                      </div>
                    </div>
                    <div class="mm-card">
                      <img :src="menuPhotos.industriesSecond" alt="Business team working together" loading="lazy" decoding="async" @error="$event.target.style.display = 'none'" />
                      <div class="mm-card-ov"><strong>Don't see your industry?</strong><router-link to="/contact/" class="mm-go" aria-label="Contact us" @click="closeAll"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></router-link></div>
                    </div>
                  </div>
                </div>
              </div>
</Transition>
        </div>
        <!-- PLAIN LINKS -->
        <router-link v-for="item in plainLinks" :key="item.href" :to="item.href" class="nav-link" @click="closeAll">
          {{ item.label }}
        </router-link>
        <!-- RESELLER (mega) -->
        <div
          v-for="menu in simpleMenus"
          :key="menu.key"
          class="nav-dd"
          :class="'dd-' + menu.key"
          @pointerenter="openOn(menu.key, $event)"
          @pointerleave="closeSoon($event)"
        >
          <button
            type="button"
            class="nav-link"
            :class="{ active: openMenu === menu.key }"
            :aria-expanded="openMenu === menu.key"
            aria-haspopup="true"
            @click.stop="toggleMenu(menu.key, $event)"
          >
            {{ menu.label }}
            <svg viewBox="0 0 16 16" class="chevron" fill="none" aria-hidden="true" :class="{ rotate: openMenu === menu.key }"><path d="m4 6 4 4 4-4" /></svg>
          </button>
          <Transition name="mega">
            <div v-if="openMenu === menu.key" class="mega-menu mm mm-mid mm-reseller">
              <div class="mm-grid mm-grid-3 mm-grid-sm">
                <div class="mm-tabs">
                  <span class="mm-tab on">{{ menu.label }}</span>
                </div>
                <div class="mm-body">
                  <p class="mm-h">Earn recurring income reselling Saptivo CRM</p>
                  <div class="mm-items">
                    <router-link v-for="item in menu.items" :key="item.href" :to="item.href" class="mm-it" @click="closeAll">
                      <svg class="ic" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path v-for="(d, i) in ICONS[item.icon]" :key="i" :d="d" /></svg>
                      <span class="mm-it-t">
                        <strong>{{ item.title }}</strong>
                        <small>{{ item.description }}</small>
                      </span>
                    </router-link>
                  </div>
                </div>
                <div class="mm-card">
                  <img :src="menuPhotos.features" alt="Saptivo CRM reseller partner program" loading="lazy" decoding="async" @error="$event.target.style.display = 'none'" />
                  <div class="mm-card-ov">
                    <strong>Ready to grow with Saptivo?</strong>
                    <router-link to="/reseller/signup/" class="mm-go" aria-label="Become a Reseller" @click="closeAll"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg></router-link>
                  </div>
                </div>
              </div>
            </div>
          </Transition>
        </div>
        <!-- ABOUT · BLOG · CONTACT -->
        <router-link v-for="item in trailingLinks" :key="item.href" :to="item.href" class="nav-link" @click="closeAll">
          {{ item.label }}
        </router-link>
      </div>
      <!-- =================================================== DESKTOP ACTIONS -->
      <div class="desktop-actions">
        <router-link to="/demo/" class="demo-btn" @click="closeAll">Book a Demo</router-link>
        <router-link to="/free-trial/" class="start-btn" @click="closeAll">Get Started</router-link>
      </div>
      <!-- =================================================== MOBILE TOGGLE -->
      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
        @click="menuOpen = !menuOpen"
      >
        <span :class="{ first: menuOpen }"></span>
        <span :class="{ second: menuOpen }"></span>
        <span :class="{ third: menuOpen }"></span>
      </button>
     </div>
      <!-- =================================================== MOBILE MENU -->
      <Transition name="dropdown">
        <div v-if="menuOpen" class="mobile-menu">
          <!-- Features -->
          <div class="mobile-group">
            <button type="button" class="mobile-trigger" :aria-expanded="mobileSection === 'features'" @click="toggleMobile('features')">
              <span>Features</span>
              <svg viewBox="0 0 16 16" fill="none" :class="{ rotate: mobileSection === 'features' }"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <Transition name="mobile-industry">
              <div v-if="mobileSection === 'features'" class="mobile-sub">
                <router-link to="/features/" class="mobile-all" @click="closeAll">All CRM features</router-link>
                <router-link v-for="item in features" :key="item.href" :to="item.href" @click="closeAll">
                  <span><strong>{{ item.title }}</strong></span>
                  <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
                </router-link>
              </div>
            </Transition>
          </div>
          <!-- Industries -->
          <div class="mobile-group">
            <button type="button" class="mobile-trigger" :aria-expanded="mobileSection === 'industries'" @click="toggleMobile('industries')">
              <span>Industries</span>
              <svg viewBox="0 0 16 16" fill="none" :class="{ rotate: mobileSection === 'industries' }"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <Transition name="mobile-industry">
              <div v-if="mobileSection === 'industries'" class="mobile-sub">
                <router-link to="/industries/" class="mobile-all" @click="closeAll">All industries</router-link>
                <router-link v-for="industry in industries" :key="industry.href" :to="industry.href" @click="closeAll">
                  <span>
                    <strong>{{ industry.title }}</strong>
                    <small>{{ industry.description }}</small>
                  </span>
                  <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
                </router-link>
              </div>
            </Transition>
          </div>
          <!-- Plain links -->
          <router-link v-for="item in plainLinks" :key="item.href" :to="item.href" class="mobile-link" @click="closeAll">
            <span>{{ item.label }}</span>
            <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
          </router-link>
          <!-- Reseller -->
          <div v-for="menu in simpleMenus" :key="menu.key" class="mobile-group">
            <button type="button" class="mobile-trigger" :aria-expanded="mobileSection === menu.key" @click="toggleMobile(menu.key)">
              <span>{{ menu.label }}</span>
              <svg viewBox="0 0 16 16" fill="none" :class="{ rotate: mobileSection === menu.key }"><path d="m4 6 4 4 4-4" /></svg>
            </button>
            <Transition name="mobile-industry">
              <div v-if="mobileSection === menu.key" class="mobile-sub">
                <router-link v-for="item in menu.items" :key="item.href" :to="item.href" @click="closeAll">
                  <span>
                    <strong>{{ item.title }}</strong>
                    <small>{{ item.description }}</small>
                  </span>
                  <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
                </router-link>
              </div>
            </Transition>
          </div>
          <!-- About · Blog · Contact -->
          <router-link v-for="item in trailingLinks" :key="item.href" :to="item.href" class="mobile-link" @click="closeAll">
            <span>{{ item.label }}</span>
            <svg viewBox="0 0 20 20" fill="none"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
          </router-link>
          <!-- Actions -->
          <div class="mobile-actions">
            <router-link to="/reseller/login/" class="reseller-btn" @click="closeAll">Reseller Login</router-link>
            <router-link to="/reseller/signup/" class="reseller-btn" @click="closeAll">Reseller Signup</router-link>
            <router-link to="/demo/" class="demo-btn" @click="closeAll">Book a Demo</router-link>
            <router-link to="/free-trial/" class="start-btn" @click="closeAll">Get Started</router-link>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Urbanist:wght@500;600&display=swap');
/* =========================================================
   ROOT
========================================================= */
* {
  box-sizing: border-box;
}
.nav-shell {
  --orange: #ff6818;
  --orange-dark: #ed570b;
  --ink: #0b0c0e;
  --navy: #0b0c0e;
  --accent: #ed570b; /* orange used for hovers and highlights */
  --ash: #fff4ea; /* light orange top row */
  --muted: #5d6b82;
  --beige: #d4c4a8;
  --beige-soft: #f4efe4;
  --white: #ffffff;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 99999;
  padding: 0;
  font-family: 'Outfit', system-ui, sans-serif;
}
/* =========================================================
   TOP ROW (ash) + MAIN BAR (white, full width)
========================================================= */
.topbar {
  background: var(--ash);
  max-height: 120px;
  overflow: hidden;
  transition: max-height 0.3s ease, opacity 0.25s ease;
}
.topbar-in {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(18px, 3vw, 44px);
  min-height: 38px;
  padding: 0 16px;
}
.tb-phone {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--navy);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.01em;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s ease;
}
.tb-phone svg {
  width: 14px;
  height: 14px;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.tb-label {
  color: var(--muted);
}
.tb-phone:hover {
  color: var(--navy);
}
/* the ash row folds away once the page scrolls, the white bar stays */
.scrolled .topbar {
  max-height: 0;
  opacity: 0;
}
.main-bar {
  position: relative;
  background: #fff;
  border-bottom: 0; /* no line under the header */
  transition: box-shadow 0.3s ease;
}
.scrolled .main-bar {
  box-shadow: 0 10px 28px -14px rgba(15, 23, 42, 0.2);
}
.bar-in {
  display: flex;
  align-items: center;
  justify-content: flex-start; /* logo, then the menus right after it; buttons are pushed to the far right */
  gap: clamp(20px, 2vw, 32px);
  width: 100%;
  max-width: none;
  min-height: 72px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 96px); /* breathing room left and right */
}
/* =========================================================
   BRAND
========================================================= */
.brand {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: 8px 3px;
  text-decoration: none;
}
.brand-logo {
  display: block;
  width: 132px;
  height: 32px;
  background: var(--logo) left center / contain no-repeat; /* original Saptivo logo colours */
}
/* =========================================================
   DESKTOP LINKS
========================================================= */
.desktop-links {
  display: flex;
  align-self: stretch;
  align-items: center;
  justify-content: center;
  gap: 2px;
  flex: 0 1 auto;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 9px clamp(7px, 0.75vw, 16px); /* space between Features, Industries and the other links grows with the screen */
  border: 0;
  border-radius: 10px;
  color: var(--navy);
  background: transparent;
  text-decoration: none;
  white-space: nowrap;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
}
.nav-link:hover,
.nav-link.active,
.nav-link.router-link-active {
  color: var(--accent);
  background: transparent;
}
.nav-link:focus-visible {
  outline: none;
  color: var(--accent);
}
.chevron {
  width: 13px;
  height: 13px;
  stroke: currentColor;
  stroke-width: 1.5;
  transition: transform 0.25s ease;
}
.chevron.rotate {
  transform: rotate(180deg);
}
/* =========================================================
   DROPDOWN WRAPPERS
========================================================= */
.nav-dd {
  position: static; /* mega menus are positioned against the white bar, full width */
  display: flex;
  align-items: center;
  align-self: stretch;
}
/* =========================================================
   MEGA MENU  (groups | links with icons)
========================================================= */
.mega-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: clamp(24px, 9vw, 180px);
  right: clamp(24px, 9vw, 180px);
  padding: 24px;
  border: 1px solid #e4e4e9;
  border-radius: 18px;
  background: #fff;
  font-family: 'Urbanist', system-ui, sans-serif;
  box-shadow: 0 30px 60px -24px rgba(15, 23, 42, 0.28), 0 2px 6px rgba(15, 23, 42, 0.04);
}
.mm-grid {
  display: grid;
  gap: 24px;
  min-height: 0;
  max-width: none;
  margin: 0;
}
.mm-grid-3 {
  grid-template-columns: 240px minmax(0, 1fr) 300px;
}
.mm-grid-sm {
  grid-template-columns: 240px minmax(0, 1fr) 300px;
  min-height: 0;
}
/* ---------- 1 · groups ---------- */
.mm-tabs {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 0 24px 0 0;
  border-right: 1px solid #ececef;
}
.mm-tab {
  position: relative;
  width: 100%;
  padding: 11px 14px;
  border: 0;
  border-radius: 10px;
  background: none;
  color: #7b879b;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
}
.mm-tab:hover {
  color: var(--navy);
  background: #fff1e6;
}
.mm-tab.on {
  color: var(--navy);
  background: #f1f1f4;
}
.mm-all {
  margin-top: auto;
  padding: 10px 14px 4px;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}
.mm-all:hover {
  text-decoration: underline;
}
/* ---------- 2 · links ---------- */
.mm-body {
  padding: 0;
}
.mm-h {
  margin: 0 0 10px;
  padding: 0 14px;
  color: #98a2b3;
  font-size: 12.5px;
  font-weight: 500;
}
.mm-items {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2px;
}
.mm-items-2 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 10px;
}
.mm-it {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  color: var(--navy);
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}
.mm-it .ic {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  stroke: #7b879b;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.2s ease, transform 0.2s ease;
}
.mm-it-t strong {
  display: block;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.mm-it-t small {
  display: block;
  margin-top: 3px;
  color: #8a96a8;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.45;
}
.mm-it:hover {
  background: #fff1e6;
}
.mm-it:hover .ic {
  stroke: var(--accent);
  transform: scale(1.1);
}
.mm-tab:focus-visible,
.mm-it:focus-visible,
.mm-go:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
/* ---------- 3 · photo card ---------- */
.mm-card { position: relative; min-height: 280px; overflow: hidden; border-radius: 16px; background: linear-gradient(160deg, #3a3a40, #0b0c0e); }
.mm-card img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.mm-card::after { position: absolute; inset: 0; content: ''; background: linear-gradient(to top, rgba(11, 12, 14, 0.88) 8%, rgba(11, 12, 14, 0.1) 62%); }
.mm-card-ov { position: absolute; z-index: 1; left: 16px; right: 14px; bottom: 16px; display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.mm-card-ov strong { color: #fff; font-size: 17px; font-weight: 500; line-height: 1.25; }
.mm-go { display: grid; flex: none; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #fff; color: var(--navy); transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease; }
.mm-go svg { width: 16px; height: 16px; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.mm-go:hover { background: var(--accent); color: #fff; transform: translateX(2px); }
/* =========================================================
   MENU ANIMATION
========================================================= */
.mega-enter-active,
.mega-leave-active,
.drop-enter-active,
.drop-leave-active {
  transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.mega-enter-from,
.mega-leave-to,
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
/* =========================================================
   DESKTOP ACTIONS
========================================================= */
.desktop-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  margin-left: auto;
}
.demo-btn,
.start-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 43px;
  padding: 0 19px;
  border-radius: 999px;
  text-decoration: none;
  white-space: nowrap;
  font-family: 'Urbanist', system-ui, sans-serif; /* same font as the hero buttons */
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: transform 0.2s ease, background 0.2s ease;
}
/* Reseller Signup: outlined, so Book a Demo and Free Trial stay the main actions */
.reseller-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 43px;
  padding: 0 19px;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  background: #fff;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
  font-family: 'Urbanist', system-ui, sans-serif;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: transform 0.2s ease, background 0.2s ease;
}
.reseller-btn:hover {
  background: #f3f3f5;
  transform: translateY(-2px);
}
/* Refined header CTAs: glass-effect demo and solid black Get Started. */
.demo-btn {
  color: #fff !important;
  background: #000 !important;
  border: 1px solid #000 !important;
  box-shadow: none !important;
}
.start-btn {
  color: #fff !important;
  background: linear-gradient(135deg, #ff8126 0%, #ff6b00 55%, #d94d00 100%) !important;
  border: 1px solid #f66a0a !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
}
.demo-btn:hover, .start-btn:hover {
  transform: translateY(-2px);
}
.demo-btn:hover {
  color: #fff !important;
  background: #1c1c1c !important;
  border-color: #1c1c1c !important;
}
.start-btn:hover {
  color: #fff !important;
  background: linear-gradient(135deg, #ff8c36 0%, #f76500 50%, #c94500 100%) !important;
  border-color: #f66a0a !important;
}
/* =========================================================
   MOBILE BUTTON
========================================================= */
.menu-toggle {
  display: none;
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  border: 1px solid rgba(23, 36, 58, 0.08);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.8);
  cursor: pointer;
}
.menu-toggle span {
  width: 18px;
  height: 2px;
  border-radius: 5px;
  background: var(--ink);
  transition: transform 0.25s ease, opacity 0.2s ease;
}
.menu-toggle .first {
  transform: translateY(7px) rotate(45deg);
}
.menu-toggle .second {
  opacity: 0;
}
.menu-toggle .third {
  transform: translateY(-7px) rotate(-45deg);
}
/* =========================================================
   MOBILE MENU
========================================================= */
.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 10px clamp(20px, 4vw, 32px) 22px;
  border: 0;
  border-top: 1px solid #ececef;
  border-radius: 0;
  background: #fff;
  box-shadow: 0 30px 50px -24px rgba(11, 12, 14, 0.25);
}
.mobile-link,
.mobile-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 3px;
  border: 0;
  border-bottom: 1px solid rgba(11, 12, 14, 0.07);
  background: transparent;
  color: var(--ink);
  text-decoration: none;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 500;
  cursor: pointer;
}
.mobile-link:hover,
.mobile-trigger:hover {
  color: var(--accent);
}
.mobile-link svg {
  width: 17px;
  height: 17px;
  stroke: currentColor;
  stroke-width: 1.6;
}
.mobile-trigger svg {
  width: 15px;
  height: 15px;
  stroke: currentColor;
  stroke-width: 1.6;
  transition: transform 0.25s ease;
}
.mobile-trigger svg.rotate {
  transform: rotate(180deg);
}
.mobile-sub {
  padding: 5px 0 8px;
}
.mobile-sub a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 5px 12px 13px;
  border-bottom: 1px solid #f0f1f3;
  color: var(--ink);
  text-decoration: none;
}
.mobile-sub a.mobile-all {
  color: var(--accent);
  font-size: 11.5px;
  font-weight: 700;
}
.mobile-sub strong {
  display: block;
  font-size: 11.5px;
}
.mobile-sub small {
  display: block;
  max-width: 260px;
  margin-top: 3px;
  color: #7d899b;
  font-size: 9.5px;
  line-height: 1.4;
}
.mobile-sub svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  stroke: currentColor;
  stroke-width: 1.5;
}
.mobile-industry-enter-active,
.mobile-industry-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.mobile-industry-enter-from,
.mobile-industry-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
.mobile-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
  padding-top: 17px;
}
.mobile-actions .demo-btn,
.mobile-actions .start-btn {
  min-width: 0;
  padding: 0 10px;
  font-size: 11px;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-7px);
}
/* =========================================================
   RESPONSIVE
========================================================= */
@media (max-width: 1480px) {
  .nav-link {
    font-size: 13.5px;
  }
  .desktop-actions {
    gap: 7px;
  }
  .reseller-btn,
  .demo-btn,
  .start-btn {
    min-height: 41px;
    padding-inline: 15px;
    font-size: 13.5px;
  }
}
@media (max-width: 1300px) {
  .nav-link {
    font-size: 13px;
  }
  .brand-logo {
    width: 120px;
    height: 29px;
  }
  .mm-grid-3,
  .mm-grid-sm {
    grid-template-columns: 210px minmax(0, 1fr) 270px;
  }
  .mm-items-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 1340px) {
  .bar-in {
    justify-content: space-between;
    min-height: 64px;
  }
  .desktop-links,
  .desktop-actions {
    display: none;
  }
  .menu-toggle {
    display: flex;
  }
}
@media (max-width: 480px) {
  .topbar-in {
    gap: 14px;
    padding: 0 10px;
  }
  .tb-phone {
    gap: 5px;
    font-size: 12px;
  }
  .tb-label {
    display: none;
  }
  .brand-logo {
    width: 112px;
    height: 27px;
  }
  .mobile-actions {
    grid-template-columns: 1fr;
  }
  .mobile-actions .reseller-btn,
  .mobile-actions .demo-btn,
  .mobile-actions .start-btn {
    min-height: 43px;
    font-size: 12px;
  }
}
.mobile-actions .reseller-btn {
  grid-column: 1 / -1;
  min-width: 0;
  padding: 0 10px;
  font-size: 11px;
}
@media (prefers-reduced-motion: reduce) {
  .nav-shell *,
  .nav-shell *::before,
  .nav-shell *::after {
    transition: none !important;
    animation: none !important;
  }
}
/* Targeted desktop mega-menu layout updates */
.mm-features,
.mm-industries,
.mm-reseller {
  height: 330px;
  min-height: 330px;
}
.mm-features {
  left: 50%;
  right: auto;
  width: min(1320px, calc(100vw - 112px));
  max-width: calc(100vw - 112px);
  transform: translateX(-50%);
}
.mm-features.mega-enter-from,
.mm-features.mega-leave-to,
.mm-industries.mega-enter-from,
.mm-industries.mega-leave-to {
  transform: translate(-50%, -8px);
}
.mm-features-grid {
  grid-template-columns: 175px minmax(0, 1fr) 180px;
  height: 100%;
  gap: 12px;
}
.mm-hub-only { height: 100%; padding-right: 18px; min-width: 0; }
.mm-hub-link {
  display: block;
  width: 100%;
  padding: 11px 10px;
  border-radius: 10px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: background .2s ease, color .2s ease;
}
.mm-hub-link:hover,
.mm-hub-link:focus-visible { background: #fff1e6; color: var(--ink); }
.mm-feature-columns { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 8px; align-content: start; }
.mm-feature-column { display: flex; flex-direction: column; gap: 19px; min-width: 0; }
.mm-feature-column .mm-it { padding: 12px 4px; gap: 10px; }
.mm-feature-column .mm-it-t strong { font-size: 14px; }
.mm-feature-card { min-width: 0; min-height: 280px; }
.mm-feature-card .mm-card-ov strong { font-size: 15px; }
.mm-feature-column .mm-it-t strong { white-space: nowrap; }
.mm-industries {
  left: 50%;
  right: auto;
  width: min(1320px, calc(100vw - 112px));
  max-width: calc(100vw - 112px);
  transform: translateX(-50%);
}
.mm-industries-grid { grid-template-columns: 145px minmax(0, 450px) minmax(0, 1fr); height: 100%; gap: 14px; }
.mm-industry-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 14px; align-content: start; }
.mm-industry-column { display: flex; flex-direction: column; gap: 19px; min-width: 0; }
.mm-industry-column .mm-it { padding: 12px 5px; gap: 11px; }
.mm-industry-column .mm-it-t strong { white-space: nowrap; }
.mm-industry-cards { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; min-width: 0; }
.mm-industry-cards .mm-card { min-height: 280px; }
.mm-industry-cards .mm-card-ov { left: 12px; right: 10px; bottom: 13px; gap: 6px; }
.mm-industry-cards .mm-card-ov strong { font-size: 14px; }
.mm-industry-cards .mm-go { width: 32px; height: 32px; }
/* Industry hero image: richer editorial caption, without an action button. */
.mm-industry-cards .mm-industry-feature-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  gap: 7px;
  left: 22px;
  right: 20px;
  bottom: 22px;
}
.mm-industry-cards .mm-industry-feature-copy strong {
  color: #fff;
  font-size: clamp(27px, 2vw, 36px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.6px;
}
.mm-industry-feature-subtitle {
  max-width: 240px;
  color: rgba(255,255,255,.87);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
}
.mm-reseller { left: auto; right: clamp(24px, 9vw, 180px); width: min(1000px, calc(100% - 48px)); }
.mm-reseller .mm-grid-sm { height: 100%; }
@media (max-width: 1530px) and (min-width: 1341px) {
  .mm-features, .mm-industries { left: 50%; right: auto; width: calc(100vw - 112px); max-width: calc(100vw - 112px); }
  .mm-features-grid { grid-template-columns: 170px minmax(0, 1fr) 160px; gap: 8px; }
  .mm-feature-columns { column-gap: 8px; }
  .mm-feature-column .mm-it { padding-inline: 2px; gap: 8px; }
  .mm-feature-column .mm-it-t strong { font-size: 14px; }
  .mm-feature-column .ic { width: 18px; height: 18px; }
  .mm-industries-grid { grid-template-columns: 170px minmax(0, 410px) minmax(0, 1fr); gap: 10px; }
  .mm-industry-column .mm-it { padding-inline: 4px; gap: 7px; }
  .mm-industry-cards { gap: 8px; }
  .mm-reseller { right: 24px; }
}
/* Large desktop refinement: laptop sizing above remains unchanged. */
@media (min-width: 1700px) {
  .mm-features,
  .mm-industries {
    width: min(1540px, calc(100vw - 160px));
    max-width: calc(100vw - 160px);
  }
  .mm-features-grid {
    grid-template-columns: 185px minmax(0, 1fr) 230px;
    gap: 20px;
  }
  .mm-feature-columns { column-gap: 18px; }
  .mm-feature-column .mm-it { padding-inline: 5px; gap: 11px; }
  .mm-industries-grid {
    grid-template-columns: 175px minmax(0, 500px) minmax(0, 1fr);
    gap: 20px;
  }
  .mm-industry-columns { column-gap: 20px; }
  .mm-industry-cards { gap: 14px; }
  /* Keep Reseller aligned to the right, but balanced on wide monitors. */
  .mm-reseller {
    width: min(1100px, calc(100vw - 160px));
    right: max(80px, calc((100vw - 1540px) / 2));
  }
}
/* Group labels for the four Features mega-menu columns. */
.mm-feature-group-heading {
  /* Same typography and muted tone as the Reseller .mm-h caption. */
  margin: 0 0 10px;
  padding: 0 4px;
  color: #98a2b3;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  line-height: 1.4;
  min-height: 36px;
  display: flex;
  align-items: flex-start;
}
/* Remove flex gap around the caption; apply spacing only to feature links. */
.mm-feature-column { gap: 0; }
.mm-feature-column .mm-it { padding-block: 11px; margin-bottom: 12px; }
.mm-feature-column .mm-it:last-child { margin-bottom: 0; }
/* Top strip uses the same horizontal gutters as the main navigation. */
.topbar-in {
  width: 100%;
  max-width: none;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 96px);
  justify-content: flex-start;
}
.tb-flag { font-size: 16px; line-height: 1; }
/* Phone numbers underline on hover without changing color. */
.tb-phone, .tb-phone:hover { color: var(--navy); }
.tb-number { text-decoration: none; text-underline-offset: 3px; }
.tb-phone:hover .tb-number, .tb-phone:focus-visible .tb-number {
  text-decoration: underline;
}
/* Plain underlined text link rather than a pill-shaped button. */
.topbar-reseller {
  display: inline-flex;
  align-items: center;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--navy);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: underline;
  text-underline-offset: 3px;
  white-space: nowrap;
}
.topbar-reseller:hover { color: var(--navy); background: transparent; }
.topbar-reseller:focus-visible { outline: 2px solid var(--navy); outline-offset: 3px; }
@media (max-width: 760px) {
  .topbar-in {
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 8px 16px;
    padding-block: 9px;
  }
  .topbar-reseller { margin-left: auto; }
  .tb-phone { font-size: 11px; }
  .topbar { max-height: 180px; }
}
/* Keep all top-row items on a shared baseline with consistent spacing. */
.topbar-in { gap: clamp(18px, 2.2vw, 36px); min-height: 42px; }
.tb-phone { display: inline-flex; align-items: center; gap: 6px; line-height: 1.4; }
.tb-phone svg { flex: 0 0 14px; display: block; }
.tb-flag { display: inline-flex; align-items: center; justify-content: center; width: 20px; flex: 0 0 20px; }
.tb-label, .tb-number { display: inline-block; line-height: 1.4; }
.topbar-reseller { align-self: center; font-size: 14px; line-height: 1.4; }
@media (max-width: 760px) {
  .topbar-in { gap: 10px 18px; }
  .topbar-reseller { font-size: 13px; }
}
/* Header CTAs — hero orange gradient and solid black demo button */
.nav-shell .desktop-actions a.start-btn,
.nav-shell .mobile-actions a.start-btn {
  color: #fff !important;
  background: linear-gradient(135deg, #ff8126 0%, #ff6b00 55%, #d94d00 100%) !important;
  border: 1px solid #f66a0a !important;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
}
.nav-shell .desktop-actions a.start-btn:hover,
.nav-shell .mobile-actions a.start-btn:hover {
  color: #fff !important;
  background: linear-gradient(135deg, #ff8c36 0%, #f76500 50%, #c94500 100%) !important;
  border-color: #f66a0a !important;
}
.nav-shell .desktop-actions a.demo-btn,
.nav-shell .mobile-actions a.demo-btn {
  color: #fff !important;
  background: #000 !important;
  border: 1px solid #000 !important;
  box-shadow: none !important;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.nav-shell .desktop-actions a.demo-btn:hover,
.nav-shell .mobile-actions a.demo-btn:hover {
  color: #fff !important;
  background: #1c1c1c !important;
  border-color: #1c1c1c !important;
  transform: translateY(-2px);
}
/* =========================================================
   RESPONSIVE LAYOUT FOR ALL SCREEN SIZES (incl. large monitors)
   One shared gutter (--gut) is used by the top row, the main bar AND the mega
   menus, so the menus always line up with the logo on the left and the buttons
   on the right. Above 1760px of content width the header stays centred instead
   of stretching edge to edge (mega menus used to be centred on the window
   while the logo and links sat further left).
========================================================= */
.nav-shell {
  --gut: max(clamp(20px, 4vw, 96px), calc((100% - 1760px) / 2));
}
.topbar-in,
.bar-in {
  max-width: none;
  padding-inline: var(--gut);
}
/* mega menus: same left and right edges as the header content */
.mm-features,
.mm-industries {
  left: var(--gut);
  right: var(--gut);
  width: auto;
  max-width: none;
  transform: none;
}
.mm-features.mega-enter-from,
.mm-features.mega-leave-to,
.mm-industries.mega-enter-from,
.mm-industries.mega-leave-to {
  transform: translateY(-8px);
}
/* Reseller menu hugs the right edge of the content */
.mm-reseller {
  left: auto;
  right: var(--gut);
  width: min(1100px, calc(100% - 2 * var(--gut)));
  max-width: none;
}
/* the Features / Industries grids keep their proportions as the menu widens */
@media (min-width: 1700px) {
  .mm-features,
  .mm-industries {
    width: auto;
    max-width: none;
  }
}
/* very large monitors: slightly bigger type and logo so the header does not look tiny */
@media (min-width: 2200px) {
  .bar-in { min-height: 80px; }
  .brand-logo { width: 150px; height: 36px; }
  .nav-link { font-size: 15.5px; padding-inline: 16px; }
  .tb-phone, .topbar-reseller { font-size: 14.5px; }
  .demo-btn, .start-btn { min-height: 47px; padding: 0 24px; font-size: 16px; }
  .mm-features, .mm-industries, .mm-reseller { height: 360px; min-height: 360px; }
  .mm-hub-link, .mm-feature-column .mm-it-t strong, .mm-industry-column .mm-it-t strong { font-size: 15.5px; }
  .mm-feature-group-heading, .mm-h { font-size: 13.5px; }
  .mm-it-t small { font-size: 13px; }
  .mm-feature-card .mm-card-ov strong, .mm-industry-cards .mm-card-ov strong { font-size: 17px; }
}
@media (min-width: 3000px) {
  .nav-shell { --gut: max(clamp(20px, 4vw, 96px), calc((100% - 2000px) / 2)); }
  .nav-link { font-size: 17px; }
  .brand-logo { width: 170px; height: 41px; }
}
/* Country flag images */
.tb-phone .tb-flag {
  display: block;
  width: 22px;
  height: 15px;
  flex: 0 0 22px;
  object-fit: contain;
  border-radius: 2px;
}
.tb-phone { gap: 8px; }
/* Reseller Signup: a pill button like Book a Demo / Get Started, with a grey background. */
.nav-shell .topbar-reseller {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  margin-block: 5px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font-family: 'Urbanist', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1;
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease;
}
.nav-shell .topbar-reseller:hover { color: var(--ink); background: transparent; text-decoration: underline; text-underline-offset: 3px; }
.nav-shell .topbar-reseller:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
/* the same grey button inside the mobile menu */
.nav-shell .mobile-actions .reseller-btn {
  border: 0;
  background: transparent;
  color: var(--ink);
}
.nav-shell .mobile-actions .reseller-btn:hover { background: transparent; text-decoration: underline; text-underline-offset: 3px; transform: none; }
/* =========================================================
   MEGA MENUS (final, consistent rules)
   Features: full content width. Industries and Reseller: compact panels that open
   right under their own link (--x is set from the link position) and never leave the page gutters.
========================================================= */
.nav-shell .mm-industries,
.nav-shell .mm-reseller {
  --w: 1100px;
  left: clamp(var(--gut), calc(var(--x, 0px) - 16px), calc(100% - var(--gut) - var(--w)));
  right: auto;
  width: var(--w);
  max-width: calc(100% - 2 * var(--gut));
  transform: none;
  top: calc(100% + 8px);
}
.nav-shell .mm-reseller { --w: 700px; }
.nav-shell .mm-industries .mm-industries-grid { grid-template-columns: 150px 480px minmax(0, 1fr); gap: 16px; }
.nav-shell .mm-reseller .mm-grid-sm { grid-template-columns: 130px 250px minmax(0, 1fr); gap: 16px; }
.nav-shell .mm-reseller .mm-tabs { padding-right: 16px; }
.nav-shell .mm-reseller .mm-tab.on,
.nav-shell .mm-reseller .mm-tab:hover { background: transparent; }
.nav-shell .mm-industries .mm-industry-feature-copy strong { font-size: clamp(24px, 1.8vw, 30px); }
.nav-shell .mm-industries.mega-enter-from,
.nav-shell .mm-industries.mega-leave-to,
.nav-shell .mm-reseller.mega-enter-from,
.nav-shell .mm-reseller.mega-leave-to { transform: translateY(-8px); }
/* invisible bridge so the pointer can travel from the link into the panel */
.nav-shell .mm-features::before,
.nav-shell .mm-industries::before,
.nav-shell .mm-reseller::before { content: ''; position: absolute; left: 0; right: 0; top: -12px; height: 12px; }
@media (max-width: 1560px) {
  .nav-shell .mm-industries { --w: 1010px; }
  .nav-shell .mm-reseller { --w: 640px; }
  .nav-shell .mm-industries .mm-industries-grid { grid-template-columns: 130px 440px minmax(0, 1fr); gap: 12px; }
  .nav-shell .mm-reseller .mm-grid-sm { grid-template-columns: 120px 230px minmax(0, 1fr); gap: 14px; }
  .nav-shell .mm-industries .mm-industry-feature-copy strong { font-size: 22px; }
}
/* Reseller Login + Reseller Signup sit together on the right of the top row */
.nav-shell .topbar-actions { display: flex; align-items: center; gap: 0; margin-left: auto; }
.nav-shell .topbar-actions .topbar-reseller { margin-left: 0; }
.nav-shell .topbar-login { position: relative; }
.nav-shell .topbar-login::after { content: ''; position: absolute; top: 50%; right: 0; width: 1px; height: 14px; background: rgba(11, 12, 14, 0.22); transform: translateY(-50%); }
.nav-shell .mobile-actions .reseller-btn { grid-column: auto; }

/* Gap between the three phone numbers (as before) and more spacing between the characters of each number. */
@media (min-width: 761px) {
  .nav-shell .topbar-in { column-gap: clamp(36px, 4vw, 72px); }
}
@media (max-width: 760px) {
  .nav-shell .topbar-in { column-gap: 22px; }
}
.nav-shell .tb-number { letter-spacing: 0.06em; word-spacing: 0.2em; }
@media (max-width: 760px) { .nav-shell .topbar-reseller { font-size: 14px; } }
@media (min-width: 2200px) { .nav-shell .topbar-reseller { font-size: 16.5px; } }

/* Header phone numbers: comfortable letter and word spacing */
.nav-shell .tb-phone { gap: 8px; letter-spacing: 0.035em; }
.nav-shell .tb-number {
  letter-spacing: 0.04em;
  word-spacing: 0.16em;
  font-variant-numeric: tabular-nums;
}
</style>