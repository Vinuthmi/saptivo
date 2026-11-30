import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const baseHtmlPath = path.join(distDir, 'index.html')

const siteOrigin = 'https://saptivo.com'
const defaultKeywords =
  'CRM software Sri Lanka, best CRM software in Sri Lanka, CRM system Sri Lanka, cloud CRM Sri Lanka, proposal to invoice CRM, WhatsApp CRM Sri Lanka, 3CX CRM integration, Vodia PBX CRM, multi-branch CRM, inventory & AMC software, Saptivo CRM'

const pages = [
  {
    path: '/',
    title: 'Saptivo CRM Software for Sri Lankan Businesses | Best Cloud CRM System',
    h1: 'Saptivo Cloud CRM Software for Sri Lankan Businesses',
    description:
      'Saptivo CRM for Sri Lankan businesses: manage leads, send proposals, turn them into invoices with payment links, connect WhatsApp & 3CX, and track customers. Start a 14-day free trial.',
    keywords: defaultKeywords,
  },
  {
    path: '/features/',
    title: 'All-in-One CRM Features | Sales, WhatsApp, 3CX & Invoicing | Saptivo',
    h1: 'All-in-One Cloud CRM Features — 16 Connected Modules',
    description:
      'Explore all 16 Saptivo CRM modules: lead management, sales pipeline, proposals to invoices, WhatsApp Business API, 3CX calls, multi-branch and AMC service.',
  },
  {
    path: '/features/lead-management/',
    title: 'Lead & Contact Management CRM Software Sri Lanka | Saptivo',
    h1: 'Lead & Contact Management CRM Software',
    description:
      'Capture enquiries from your website, Facebook Lead Ads and WhatsApp automatically, merge duplicates, score leads and assign them in seconds.',
  },
  {
    path: '/features/multi-branch-management/',
    title: 'Multi-Branch Management CRM Software Sri Lanka | Saptivo',
    h1: 'Multi-Branch Management CRM Software',
    description:
      'Manage sales, staff and stock across every location from one central Saptivo dashboard.',
  },
  {
    path: '/features/inventory-management/',
    title: 'Inventory & Multi-Warehouse Management CRM | Saptivo',
    h1: 'Inventory & Multi-Warehouse Management Software',
    description:
      'Keep inventory accurate across branches and warehouses, with stock visibility in one Saptivo system.',
  },
  {
    path: '/features/service-maintenance-management/',
    title: 'Service & AMC Management Software Sri Lanka | Saptivo',
    h1: 'Service & AMC Maintenance Management Software',
    description:
      'Manage service contracts, scheduled visits and after-sales work with Saptivo service and AMC management software.',
  },
  {
    path: '/features/help-desk/',
    title: 'Help Desk & Ticketing CRM Software | Saptivo',
    h1: 'Help Desk & Customer Support Ticketing Software',
    description:
      'Resolve customer issues faster with Saptivo help desk ticketing, complete customer context and support history.',
  },
  {
    path: '/features/sales-pipeline/',
    title: 'Sales Pipeline & Deal Tracking CRM Software | Saptivo',
    h1: 'Sales Pipeline & Deal Tracking CRM',
    description:
      'Track every deal across custom stages, automate follow-up reminders and see real-time weighted revenue forecasts with Saptivo CRM.',
  },
  {
    path: '/features/quotations-invoicing/',
    title: 'Quotations, Proposals & Tax Invoicing CRM Software | Saptivo',
    h1: 'Quotations, Proposals & Tax Invoicing CRM with Payment Links',
    description:
      'Create branded proposals and quotations, send them via WhatsApp or email, and convert approved quotes into tax invoices with payment links in one click.',
  },
  {
    path: '/features/whatsapp-crm/',
    title: 'WhatsApp Business API CRM Software Sri Lanka | Shared Team Inbox | Saptivo',
    h1: 'Official WhatsApp Business API CRM & Shared Team Inbox',
    description:
      'Give your sales and support teams one shared WhatsApp Business API inbox. Assign chats, send approved templates and log every conversation to the customer timeline.',
  },
  {
    path: '/features/3cx-crm-integration/',
    title: '3CX CRM Integration Sri Lanka | Caller Pop-Up & Automatic Call Logging | Saptivo',
    h1: '3CX Phone System CRM Integration',
    description:
      'Connect your 3CX phone system to Saptivo CRM for instant caller ID pop-ups, click-to-call and automatic inbound, outbound and missed call logging.',
  },
  {
    path: '/features/vodia-integration/',
    title: 'Vodia PBX CRM Integration & AI Voice Agents | Saptivo',
    h1: 'Vodia PBX CRM Integration & AI Voice Calls',
    description:
      'Integrate Vodia PBX with Saptivo CRM to match callers, log call activity automatically and automate reminder and follow-up calls with AI voice agents.',
  },
  {
    path: '/features/workflow-automation/',
    title: 'CRM Workflow Automation Software | Saptivo',
    h1: 'CRM Workflow Automation Software',
    description:
      'Automate lead assignment, follow-up tasks, WhatsApp notifications and status updates across your sales and service workflows.',
  },
  {
    path: '/features/marketing-campaigns/',
    title: 'CRM Marketing Campaigns | Email, SMS & WhatsApp | Saptivo',
    h1: 'CRM Marketing Campaigns Across WhatsApp, SMS & Email',
    description:
      'Segment your customer database and run targeted WhatsApp, SMS and email marketing campaigns with measurable conversion tracking.',
  },
  {
    path: '/features/ai-crm/',
    title: 'AI CRM Software | Lead Scoring, Reply Drafts & Insights | Saptivo',
    h1: 'AI-Powered Cloud CRM Software',
    description:
      'Use built-in AI across Saptivo CRM to score leads, summarize customer conversations, draft replies and surface revenue insights.',
  },
  {
    path: '/features/customer-portal/',
    title: 'Self-Service Customer Portal CRM | Quotes, Invoices & Tickets | Saptivo',
    h1: 'Self-Service Customer Portal for Proposals, Invoices & Support',
    description:
      'Give customers a branded self-service portal to review proposals, pay invoices online and track support tickets.',
  },
  {
    path: '/features/mobile-crm/',
    title: 'Mobile CRM App for Field Sales & Service Teams | Saptivo',
    h1: 'Mobile CRM App for Field Sales & Technicians',
    description:
      'Access customer records, update deals, send quotations and log field service visits from anywhere with Saptivo Mobile CRM.',
  },
  {
    path: '/features/reports-analytics/',
    title: 'CRM Reports & Revenue Analytics Dashboards | Saptivo',
    h1: 'CRM Reports & Real-Time Sales Analytics',
    description:
      'Turn sales, marketing and service data into clear reports that help your team make better decisions.',
  },
  {
    path: '/integrations/',
    title: 'CRM Integrations | WhatsApp, 3CX, Vodia, Facebook & WordPress | Saptivo',
    h1: 'Saptivo CRM Integrations',
    description:
      'Connect Saptivo with WhatsApp Business, 3CX, Vodia, WordPress forms, Facebook Lead Ads, Google Calendar and your own tools.',
  },
  {
    path: '/industries/',
    title: 'CRM Software by Industry Sri Lanka | Retail, Distribution & Service | Saptivo',
    h1: 'Cloud CRM Solutions Tailored to Your Industry',
    description:
      'Saptivo adapts to your industry: retail chains, wholesale distributors, contractors, field service companies and fast-growing startups.',
  },
  {
    path: '/industries/retail/',
    title: 'Retail CRM Software Sri Lanka | Multi-Outlet & Showroom CRM | Saptivo',
    h1: 'Retail & Multi-Outlet CRM Software',
    description:
      'Saptivo is the best CRM software for retail chains and supermarkets. Manage sales, stock, staff and customers in one cloud CRM.',
  },
  {
    path: '/industries/wholesale-distribution/',
    title: 'Wholesale & Distribution CRM Software Sri Lanka | Saptivo',
    h1: 'Wholesale & Distribution CRM Software',
    description:
      'Manage dealer pricing, credit, outstanding balances and stock across warehouses with Saptivo CRM.',
  },
  {
    path: '/industries/contractors-services/',
    title: 'CRM Software for Contractors & Project Services | Saptivo',
    h1: 'CRM for Contractors, Engineering & Project Services',
    description:
      'Track contractor enquiries, site visits, estimates, job documents and payments in one Saptivo CRM.',
  },
  {
    path: '/industries/field-service/',
    title: 'Field Service & Maintenance CRM Software Sri Lanka | Saptivo',
    h1: 'Field Service, Technician Dispatch & AMC CRM Software',
    description:
      'Schedule service visits, dispatch technicians, manage assets and track maintenance contracts with Saptivo.',
  },
  {
    path: '/industries/startups/',
    title: 'CRM Software for Startups & SMEs in Sri Lanka | Saptivo',
    h1: 'Cloud CRM for Startups & Growing SMEs',
    description:
      'Manage leads, sales pipelines and customer follow-ups with a CRM that can grow with your business.',
  },
  {
    path: '/security/',
    title: 'CRM Security & Enterprise Data Protection | Saptivo',
    h1: 'Enterprise Cloud CRM Security & Data Protection',
    description:
      'Your customer data is protected. Saptivo is secure CRM software hardened at every layer, from login to export, so your business data is never left unguarded.',
  },
  {
    path: '/pricing/',
    title: 'CRM Pricing Sri Lanka | 14-Day Free Trial & Zero Setup Fee | Saptivo',
    h1: 'Transparent Cloud CRM Pricing — Start Free for 14 Days',
    description:
      'Saptivo is affordable CRM software with no setup fees. Start your 14-day free trial today and see how Saptivo can help your business grow.',
  },
  {
    path: '/reseller-program/',
    title: 'CRM Reseller & Partner Program | Saptivo',
    h1: 'Saptivo CRM Reseller & Partner Program',
    description:
      'Join the Saptivo reseller program and grow your business by offering a complete, proven CRM under your own brand.',
  },
  {
    path: '/reseller/signup/',
    title: 'Become a Saptivo CRM Reseller Partner | Apply Now | Saptivo',
    h1: 'Apply to Become a Saptivo Reseller Partner',
    description:
      'Apply to become a Saptivo reseller. Tell us about your business and our partner team will contact you about the next steps.',
  },
  {
    path: '/about/',
    title: 'About Saptivo CRM | Built by Weblook International (Since 1997)',
    h1: 'About Saptivo CRM & Weblook International',
    description:
      'Meet Saptivo, the CRM platform built by Weblook International, a Colombo software company serving businesses since 1997.',
  },
  {
    path: '/contact/',
    title: 'Contact Saptivo CRM | Colombo, Australia & Canada Sales & Support',
    h1: 'Contact Saptivo CRM — Book a Free Demo',
    description:
      'Questions about Saptivo features, pricing or partnerships? Contact our team in Colombo, Sri Lanka.',
  },
]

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

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8')

for (const page of pages) {
  const canonicalUrl = `${siteOrigin}${page.path}`
  const pageKeywords = page.keywords || `${page.title.split('|')[0].trim()}, ${defaultKeywords}`

  let html = baseHtml

  // Title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)

  // Meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
  )

  // Meta keywords
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
    `<meta name="keywords" content="${escapeHtml(pageKeywords)}" />`,
  )

  // Canonical & hreflang
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="en-lk" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en-lk" href="${canonicalUrl}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en" href="${canonicalUrl}" />`,
  )
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`,
  )

  // Open Graph
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
  )
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  )

  // Twitter
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
  )

  // WebPage JSON-LD
  const webpageJson = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${siteOrigin}/#website` },
      about: { '@id': `${siteOrigin}/#software` },
      publisher: { '@id': `${siteOrigin}/#organization` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
    },
    null,
    2,
  )
  html = html.replace(
    /<script id="schema-webpage" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="schema-webpage" type="application/ld+json">\n${webpageJson}\n    </script>`,
  )

  // BreadcrumbList JSON-LD
  const breadcrumbJson = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: buildBreadcrumbs(page.path, page.title),
    },
    null,
    2,
  )
  html = html.replace(
    /<script id="schema-breadcrumb" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="schema-breadcrumb" type="application/ld+json">\n${breadcrumbJson}\n    </script>`,
  )

  // Noscript heading & description for non-JS crawlers
  html = html.replace(
    /<h1 id="seo-noscript-h1">[\s\S]*?<\/h1>/,
    `<h1 id="seo-noscript-h1">${escapeHtml(page.h1)}</h1>`,
  )
  html = html.replace(
    /<p id="seo-noscript-desc">[\s\S]*?<\/p>/,
    `<p id="seo-noscript-desc">${escapeHtml(page.description)}</p>`,
  )

  if (page.path === '/') {
    fs.writeFileSync(baseHtmlPath, html, 'utf-8')
  } else {
    const routeDir = path.join(distDir, page.path.replace(/^\/+|\/+$/g, ''))
    fs.mkdirSync(routeDir, { recursive: true })
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8')
  }
}

console.log(`✓ Pre-rendered static SEO HTML shells for ${pages.length} routes in dist/`)
