export function detailView404Handler(entityName = 'Data') {
  return {
    title: `${entityName} Not Found`,
    description: `The ${entityName.toLowerCase()} you are looking for was not found or may have been removed.`,
  }
}

import { useRouter } from 'vue-router'

/**
 * Helper function to handle 404 errors in detail views
 * Redirects to 404 page if entity is not found
 */
export function handleDetail404(error: any, router: ReturnType<typeof useRouter>) {
  // If 404 error or entity is null, redirect to 404 page
  if (error?.response?.status === 404 || error === null) {
    router.push('/404')
    return true
  }
  return false
}

/**
 * Helper function to check if entity exists and handle 404
 */
export function checkEntityExists<T>(entity: T | null, router: ReturnType<typeof useRouter>): entity is T {
  if (!entity) {
    router.push('/404')
    return false
  }
  return true
}

