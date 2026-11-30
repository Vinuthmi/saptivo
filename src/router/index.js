import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import { patchProp } from 'vue'

const routes = [
  {
    path: '/',
    component: MainLayout,

    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../views/homeView.vue'),
        meta: {
          title: 'Saptivo CRM Software for Sri Lankan Businesses',
          description:
            'Saptivo CRM for Sri Lankan businesses: manage leads, send proposals, turn them into invoices with payment links and track customers. Book a free demo.',
        },
      },
      {
        path: 'features/',
        name: 'features',
        component: () => import('../views/featuresView.vue'),
        meta: {
          title: 'All-in-One CRM Features | Sales, WhatsApp, 3CX & Invoicing | Saptivo',
          description:
            'Explore all 16 Saptivo CRM modules: lead management, sales pipeline, proposals to invoices, WhatsApp Business API, 3CX calls, multi-branch and AMC service.',
        },
      },
      {
        path: 'features/lead-management/',
        name: 'lead-management',
        component: () => import('../views/LeadManagementView.vue'),
        meta: {
          title: 'Lead & Contact Management CRM Software | Saptivo',
          description:
            'Capture enquiries from your website, Facebook Lead Ads and WhatsApp automatically, merge duplicates, score leads and assign them in seconds.',
        },
      },
      {
        path: 'features/multi-branch-management/',
        name: 'multi-branch-management',
        component: () => import('../views/Multi-Branch Management.vue'),
        meta: {
          title: 'Multi-Branch Management CRM | Saptivo',
          description:
            'Manage sales, staff and stock across every location from one central Saptivo dashboard.',
        },
      },
      {
        path: 'features/inventory-management/',
        name: 'inventory-management',
        component: () => import('../views/Inventory&Multi-Warehouse.vue'),
        meta: {
          title: 'Inventory & Multi-Warehouse Management | Saptivo',
          description:
            'Keep inventory accurate across branches and warehouses, with stock visibility in one Saptivo system.',
        },
      },
      {
        path: 'features/service-maintenance-management/',
        name: 'service-maintenance-management',
        component: () => import('../views/service-maintenance-management.vue'),
        meta: {
          title: 'Service & AMC Management Software | Saptivo',
          description:
            'Manage service contracts, scheduled visits and after-sales work with Saptivo service and AMC management software.',
        },
      },
      {
        path: 'features/help-desk/',
        name: 'help-desk',
        component: () => import('../views/HelpDesk&Ticketing.vue'),
        meta: {
          title: 'Help Desk & Ticketing Software | Saptivo',
          description:
            'Resolve customer issues faster with Saptivo help desk ticketing, complete customer context and support history.'
        }
      },
      {
        path: 'features/sales-pipeline/',
        name: 'sales-pipeline',
        component: () => import('../views/SalesPipelineView.vue'),
        meta: {
          title: 'Sales Pipeline & Deal Tracking CRM | Saptivo',
          description:
            'Track every deal across custom stages, automate follow-up reminders and see real-time weighted revenue forecasts with Saptivo CRM.',
        },
      },
      {
        path: 'features/quotations-invoicing/',
        name: 'quotations-invoicing',
        component: () => import('../views/Quotations&Invoicing.vue'),
        meta: {
          title: 'Quotations, Proposals & Invoicing CRM Software | Saptivo',
          description:
            'Create branded proposals and quotations, send them via WhatsApp or email, and convert approved quotes into tax invoices with payment links in one click.',
        },
      },
      {
        path: 'features/whatsapp-crm/',
        name: 'whatsapp-crm',
        component: () => import('../views/WhatsAppCRM.vue'),
        meta: {
          title: 'WhatsApp Business API CRM Software | Shared Team Inbox | Saptivo',
          description:
            'Give your sales and support teams one shared WhatsApp Business API inbox. Assign chats, send approved templates and log every conversation to the customer timeline.',
        },
      },
      {
        path: 'features/3cx-crm-integration/',
        name: '3CX Call Integration',
        component: () => import('../views/3CX_Call.vue'),
        meta: {
          title: '3CX CRM Integration | Caller Pop-Up & Automatic Call Logging | Saptivo',
          description:
            'Connect your 3CX phone system to Saptivo CRM for instant caller ID pop-ups, click-to-call and automatic inbound, outbound and missed call logging.',
        },
      },
      {
        path: 'features/3CX/',
        name: '3CX Call Integration Legacy',
        component: () => import('../views/3CX_Call.vue'),
        meta: {
          title: '3CX CRM Integration | Caller Pop-Up & Automatic Call Logging | Saptivo',
          description:
            'Connect your 3CX phone system to Saptivo CRM for instant caller ID pop-ups, click-to-call and automatic inbound, outbound and missed call logging.',
        },
      },
      {
        path: 'features/vodia-integration/',
        name: 'Vodia Integration & AI Calls',
        component: () => import('../views/VodiaIntegration&AiCalls.vue'),
        meta: {
          title: 'Vodia PBX CRM Integration & AI Voice Agents | Saptivo',
          description:
            'Integrate Vodia PBX with Saptivo CRM to match callers, log call activity automatically and automate reminder and follow-up calls with AI voice agents.',
        },
      },
      {
        path: 'features/workflow-automation/',
        name: 'Workflow Automation',
        component: () => import('../views/WorkflowAutomationView.vue'),
        meta: {
          title: 'CRM Workflow Automation Software | Saptivo',
          description:
            'Automate lead assignment, follow-up tasks, WhatsApp notifications and status updates across your sales and service workflows.',
        },
      },
      {
        path: 'features/marketing-campaigns/',
        name: 'Marketing Campaigns',
        component: () => import('../views/marketing-campaigns.vue'),
        meta: {
          title: 'CRM Marketing Campaigns | Email, SMS & WhatsApp | Saptivo',
          description:
            'Segment your customer database and run targeted WhatsApp, SMS and email marketing campaigns with measurable conversion tracking.',
        },
      },
      {
        path: 'features/ai-crm/',
        name: 'AI CRM',
        component: () => import('../views/AICRM.vue'),
        meta: {
          title: 'AI CRM Software | Lead Scoring, Reply Drafts & Insights | Saptivo',
          description:
            'Use built-in AI across Saptivo CRM to score leads, summarize customer conversations, draft replies and surface revenue insights.',
        },
      },
      {
        path: 'features/customer-portal/',
        name: 'Customer Portal',
        component: () => import('../views/customer-portal.vue'),
        meta: {
          title: 'Self-Service Customer Portal CRM | Quotes, Invoices & Tickets | Saptivo',
          description:
            'Give customers a branded self-service portal to review proposals, pay invoices online and track support tickets.',
        },
      },
      {
        path: 'features/mobile-crm/',
        name: 'Mobile CRM',
        component: () => import('../views/MobileCRM.vue'),
        meta: {
          title: 'Mobile CRM App for Field Sales & Service Teams | Saptivo',
          description:
            'Access customer records, update deals, send quotations and log field service visits from anywhere with Saptivo Mobile CRM.',
        },
      },
      {
        path: 'features/reports-analytics/',
        name: 'reports-analytics',
        component: () => import('../views/reports-analytics.vue'),
        meta: {
          title: 'Reports & Analytics | Saptivo',
          description:
            'Turn sales, marketing and service data into clear reports that help your team make better decisions.'
        }
      },
      {
        path: 'integrations/',
        name: 'integrations',
        component: () => import('../views/IntegrationsView.vue'),
        meta: {
          title: 'CRM Integrations | WhatsApp, 3CX, Vodia & More | Saptivo',
          description:
            'Connect Saptivo with WhatsApp Business, 3CX, Vodia, WordPress forms, Facebook Lead Ads, Google Calendar and your own tools.',
        },
      },
      {
        path: '/industries/',
        name: 'industries',
        component: () => import('../views/IndustriesView.vue'),
        meta: {
          title: 'CRM Software by Industry | Retail, Distribution, Service',
          description:
            'Saptivo adapts to your industry: retail chains, wholesale distributors, contractors, field service companies and fast-growing startups.',
        },
      },
      {
        path: '/security/',
        name: 'security',
        component: () => import('../views/securityView.vue'),
        meta: {
          title: 'CRM Security | Data Protection | Saptivo',
          description:
            'Your customer data is protected. Saptivo is secure CRM software hardened at every layer, from login to export, so your business data is never left unguarded.',
        },
      },
      {
        path: '/pricing/',
        name: 'pricing',
        component: () => import('../views/pricingView.vue'),
        meta: {
          title: 'CRM Pricing | Saptivo',
          description:
            'Saptivo is affordable CRM software with no setup fees. Start your 14-day free trial today and see how Saptivo can help your business grow.',
        },
      },
      {
        path: '/reseller-program/',
        alias: '/reseller/',
        name: 'reseller-program',
        component: () => import('../views/ResellerProgramView.vue'),
        meta: {
          title: 'Reseller Program | Saptivo',
          description:
            'Join the Saptivo reseller program and grow your business by offering a complete, proven CRM under your own brand.',
        },
      },
      {
        path: '/reseller/signup/',
        alias: '/reseller-signup/',
        name: 'reseller-signup',
        component: () => import('../views/resellersignupView.vue'),
        meta: {
          title: 'Become a Saptivo Reseller | Saptivo',
          description:
            'Apply to become a Saptivo reseller. Tell us about your business and our partner team will contact you about the next steps.',
        },
      },
      {
        path: '/contact/',
        name: 'contact',
        component: () => import('../views/contactView.vue'),
        meta: {
          title: 'Contact Saptivo | Talk to Our Team',
          description:
            'Questions about Saptivo features, pricing or partnerships? Contact our team in Colombo, Sri Lanka.',
        },
      },
      {
        path: '/about/',
        name: 'about',
        component: () => import('../views/About.vue'),
        meta: {
          title: 'About Saptivo | Weblook International',
          description:
            'Meet Saptivo, the CRM platform built by Weblook International, a Colombo software company serving businesses since 1997.',
        },
      },
      {
        path: '/industries/retail/',
        alias: '/retail/',
        name: 'retail',
        component: () => import('../views/retailView.vue'),
        meta: {
          title: 'Retail CRM Software | Saptivo',
          description:
            'Saptivo is the best CRM software for retail chains and supermarkets. Manage sales, stock, staff and customers in one cloud CRM.',
        },
      },
      {
        path: '/industries/wholesale-distribution/',
        name: 'industry-wholesale-distribution',
        component: () => import('../views/wholesaleDistributionView.vue'),
        meta: {
          title: 'Wholesale & Distribution CRM | Saptivo',
          description:
            'Manage dealer pricing, credit, outstanding balances and stock across warehouses with Saptivo CRM.',
        },
      },
      {
        path: '/industries/contractors-services/',
        name: 'industry-contractors-services',
        component: () => import('../views/contractorsServicesView.vue'),
        meta: {
          title: 'CRM for Contractors & Services | Saptivo',
          description:
            'Track contractor enquiries, site visits, estimates, job documents and payments in one Saptivo CRM.',
        },
      },
      {
        path: '/industries/field-service/',
        name: 'industry-field-service',
        component: () => import('../views/fieldServiceView.vue'),
        meta: {
          title: 'Field Service & Maintenance CRM | Saptivo',
          description:
            'Schedule service visits, dispatch technicians, manage assets and track maintenance contracts with Saptivo.',
        },
      },
      {
        path: '/industries/startups/',
        name: 'industry-startups',
        component: () => import('../views/startupsView.vue'),
        meta: {
          title: 'CRM for Startups & SMEs | Saptivo',
          description:
            'Manage leads, sales pipelines and customer follow-ups with a CRM that can grow with your business.',
        },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

const siteOrigin = 'https://saptivo.com'
const defaultTitle = 'Saptivo CRM Software for Sri Lankan Businesses | Best Cloud CRM System'
const defaultDescription =
  'Saptivo CRM for Sri Lankan businesses: manage leads, send proposals, turn them into invoices with payment links, connect WhatsApp & 3CX, and track customers. Start a 14-day free trial.'
const defaultKeywords =
  'CRM software Sri Lanka, best CRM software in Sri Lanka, CRM system Sri Lanka, cloud CRM Sri Lanka, proposal to invoice CRM, WhatsApp CRM Sri Lanka, 3CX CRM integration, Vodia PBX CRM, multi-branch CRM, inventory & AMC software, Saptivo CRM'

const canonicalOverrides = {
  '/features/3CX/': '/features/3cx-crm-integration/',
  '/reseller/': '/reseller-program/',
  '/reseller-signup/': '/reseller/signup/',
  '/retail/': '/industries/retail/',
}

const sectionLabels = {
  features: 'Features',
  industries: 'Industries',
  integrations: 'Integrations',
  security: 'Security',
  pricing: 'Pricing',
  'reseller-program': 'Reseller Program',
  reseller: 'Reseller Program',
  about: 'About Us',
  contact: 'Contact',
}

function buildBreadcrumbs(cleanPath, pageTitle) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteOrigin}/`,
    },
  ]

  if (cleanPath === '/') {
    return items
  }

  const segments = cleanPath.replace(/^\/+|\/+$/g, '').split('/')
  if (segments.length === 1) {
    const label = sectionLabels[segments[0]] || pageTitle.split('|')[0].trim()
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: label,
      item: `${siteOrigin}/${segments[0]}/`,
    })
  } else if (segments.length >= 2) {
    const parentSlug = segments[0]
    const parentUrl =
      parentSlug === 'reseller' ? `${siteOrigin}/reseller-program/` : `${siteOrigin}/${parentSlug}/`
    const parentLabel = sectionLabels[parentSlug] || parentSlug
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: parentLabel,
      item: parentUrl,
    })
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: pageTitle.split('|')[0].trim(),
      item: `${siteOrigin}${cleanPath}`,
    })
  }

  return items
}

router.afterEach((to) => {
  const title = to.meta.title ?? defaultTitle
  const desc = to.meta.description ?? defaultDescription
  const rawPath = to.path === '/' ? '/' : `${to.path.replace(/\/+$/, '')}/`
  const cleanPath = canonicalOverrides[rawPath] ?? rawPath
  const canonicalUrl = `${siteOrigin}${cleanPath}`

  document.title = title

  const description = document.querySelector('meta[name="description"]')
  if (description) {
    description.setAttribute('content', desc)
  }

  const keywords = document.querySelector('meta[name="keywords"]')
  if (keywords) {
    const pageKeywordPrefix = title.split('|')[0].trim()
    keywords.setAttribute(
      'content',
      to.meta.keywords ?? `${pageKeywordPrefix}, ${defaultKeywords}`,
    )
  }

  const canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) {
    canonical.setAttribute('href', canonicalUrl)
  }

  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
    link.setAttribute('href', canonicalUrl)
  })

  const ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) {
    ogTitle.setAttribute('content', title)
  }

  const ogDescription = document.querySelector('meta[property="og:description"]')
  if (ogDescription) {
    ogDescription.setAttribute('content', desc)
  }

  const ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl) {
    ogUrl.setAttribute('content', canonicalUrl)
  }

  const twitterTitle = document.querySelector('meta[name="twitter:title"]')
  if (twitterTitle) {
    twitterTitle.setAttribute('content', title)
  }

  const twitterDescription = document.querySelector('meta[name="twitter:description"]')
  if (twitterDescription) {
    twitterDescription.setAttribute('content', desc)
  }

  const webpageSchemaEl = document.getElementById('schema-webpage')
  if (webpageSchemaEl) {
    webpageSchemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description: desc,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${siteOrigin}/#website` },
      about: { '@id': `${siteOrigin}/#software` },
      publisher: { '@id': `${siteOrigin}/#organization` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
    })
  }

  const breadcrumbSchemaEl = document.getElementById('schema-breadcrumb')
  if (breadcrumbSchemaEl) {
    breadcrumbSchemaEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: buildBreadcrumbs(cleanPath, title),
    })
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_title: title,
      page_location: canonicalUrl,
      page_path: cleanPath,
    })
  }
})

export default router
