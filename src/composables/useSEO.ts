import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { APP_NAME, APP_DESCRIPTION } from '@/constants'

interface SEOOptions {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  keywords?: string[]
  noindex?: boolean
  structuredData?: Record<string, any>
}

/**
 * Composable for managing SEO meta tags
 * Uses @unhead/vue for head management
 */
export function useSEO(options: SEOOptions = {}) {
  const {
    title = APP_NAME,
    description = APP_DESCRIPTION,
    image = '/og-image.jpg',
    url = typeof window !== 'undefined' ? window.location.href : '',
    type = 'website',
    keywords = ['property management', 'tenant management', 'property rental', 'SiHuni'],
    noindex = false,
    structuredData,
  } = options

  const fullTitle = computed(() => {
    if (title === APP_NAME) return APP_NAME
    return `${title} | ${APP_NAME}`
  })

  const siteUrl = computed(() => {
    if (typeof window === 'undefined') return ''
    return `${window.location.protocol}//${window.location.host}`
  })

  const fullUrl = computed(() => {
    if (url.startsWith('http')) return url
    return `${siteUrl.value}${url}`
  })

  const fullImageUrl = computed(() => {
    if (image.startsWith('http')) return image
    return `${siteUrl.value}${image}`
  })

  useHead({
    title: fullTitle.value,
    script: options.structuredData ? [
      {
        type: 'application/ld+json',
        children: JSON.stringify(options.structuredData),
      },
    ] : [],
    meta: [
      // Basic meta tags
      {
        name: 'description',
        content: description,
      },
      {
        name: 'keywords',
        content: keywords.join(', '),
      },
      {
        name: 'author',
        content: APP_NAME,
      },
      {
        name: 'robots',
        content: noindex ? 'noindex, nofollow' : 'index, follow',
      },
      
      // Open Graph tags
      {
        property: 'og:title',
        content: fullTitle.value,
      },
      {
        property: 'og:description',
        content: description,
      },
      {
        property: 'og:image',
        content: fullImageUrl.value,
      },
      {
        property: 'og:url',
        content: fullUrl.value,
      },
      {
        property: 'og:type',
        content: type,
      },
      {
        property: 'og:site_name',
        content: APP_NAME,
      },
      
      // Twitter Card tags
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: fullTitle.value,
      },
      {
        name: 'twitter:description',
        content: description,
      },
      {
        name: 'twitter:image',
        content: fullImageUrl.value,
      },
    ],
    link: [
      {
        rel: 'canonical',
        href: fullUrl.value,
      },
    ],
  })

  return {
    title: fullTitle,
    description,
    url: fullUrl,
    image: fullImageUrl,
  }
}

