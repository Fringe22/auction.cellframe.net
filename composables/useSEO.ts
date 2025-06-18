interface SEOConfig {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: string
  robots?: string
  canonical?: string
}

/**
 * Setup basic SEO meta tags for pages
 * @param config - SEO parameters configuration
 */
export const usePageSEO = ( config: SEOConfig ) => {
  const baseTitle = 'Cellframe Auction'
  const baseDescription =
    'Decentralized platform for connecting projects to quantum-resistant Cellframe network through slot auctions'
  const baseImage = '/favicon.ico'

  const title = config.title ? `${ config.title } - ${ baseTitle }` : baseTitle
  const description = config.description || baseDescription
  const image = config.image || baseImage

  useSeoMeta( {
    title,
    description,
    keywords: config.keywords,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogType: ( config.type as 'website' | 'article' ) || 'website',
    ogUrl: config.url,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    robots: config.robots || 'index, follow',
  } )

  // Add canonical separately if specified
  if ( config.canonical ) {
    useHead( {
      link: [ { rel: 'canonical', href: config.canonical } ],
    } )
  }
}

/**
 * Add JSON-LD structured data for improved SEO
 * @param structuredData - Object with structured data
 */
export const useStructuredData = ( structuredData: Record<string, any> ) => {
  useHead( {
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify( structuredData ),
      },
    ],
  } )
}

/**
 * Predefined SEO configurations for main pages
 */
export const seoConfigs = {
  home: {
    title: 'Decentralized Slot Auctions',
    description:
      'Connect your project to the quantum-resistant Cellframe network through decentralized auctions. Lease computational slots for 8-96 weeks using CELL tokens.',
    keywords:
      'cellframe auction, slot auction, blockchain auction, CELL token, quantum-resistant network, parachain, decentralized auctions',
  },
  create: {
    title: 'Project Registration',
    description:
      'Register your project to participate in Cellframe Network slot auctions. Submit your application to connect to the quantum-resistant blockchain network.',
    keywords:
      'project registration, cellframe auction, application submission, slot auction, blockchain project, parachain slot',
  },
}

/**
 * Structured data for the home page
 */
export const homeStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Cellframe Auction',
  description:
    'Decentralized platform for connecting projects to quantum-resistant Cellframe network through slot auctions',
  url: 'https://auction.cellframe.net',
  sameAs: [ 'https://cellframe.net', 'https://t.me/cellframe_net' ],
}
