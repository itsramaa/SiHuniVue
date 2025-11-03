/**
 * Helper function to add SEO meta tags to dashboard pages
 * All dashboard pages should be noindex
 */
import { useSEO } from '@/composables/useSEO'

export function addDashboardSEO(pageTitle: string, description?: string) {
  useSEO({
    title: pageTitle,
    description: description || `${pageTitle} - SiHuni Dashboard`,
    url: typeof window !== 'undefined' ? window.location.pathname : '',
    noindex: true, // All dashboard pages should not be indexed
  })
}

