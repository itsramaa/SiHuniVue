<script lang="ts" setup>
import { useMediaQuery } from '@vueuse/core'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface BreadcrumbItem {
  href?: string
  label: string
}

interface Props {
  items?: BreadcrumbItem[]
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
})

const route = useRoute()
const isDesktop = useMediaQuery('(min-width: 768px)')
const isOpen = ref(false)

const ITEMS_TO_DISPLAY = 3

const generateBreadcrumbItems = (): BreadcrumbItem[] => {
  const pathSegments = route.path.split('/').filter((segment) => segment !== '')

  if (pathSegments.length === 0) return []

  const breadcrumbItems: BreadcrumbItem[] = []
  let accumulatedPath = ''

  pathSegments.forEach((segment, index) => {
    accumulatedPath += `/${segment}`

    // Capitalize first letter dan replace dash dengan space
    const label = segment
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

    breadcrumbItems.push({
      href: accumulatedPath,
      label,
    })
  })

  return breadcrumbItems
}

const breadcrumbItems = computed<BreadcrumbItem[]>(() => {
  return props.items.length > 0 ? props.items : generateBreadcrumbItems()
})

const shouldShowEllipsis = computed(() => {
  return breadcrumbItems.value.length > ITEMS_TO_DISPLAY
})

const firstItem = computed(() => {
  return breadcrumbItems.value[0] || null
})

const collapsedItems = computed(() => {
  if (!shouldShowEllipsis.value) return []
  return breadcrumbItems.value.slice(1, -2)
})

const visibleItems = computed(() => {
  if (!shouldShowEllipsis.value) {
    // Kalau tidak ada ellipsis, tampilkan semua kecuali yang pertama
    return breadcrumbItems.value.slice(1)
  }
  // Kalau ada ellipsis, tampilkan 2 terakhir
  return breadcrumbItems.value.slice(-2)
})
</script>

<template>
  <Breadcrumb>
    <BreadcrumbList>
      <!-- First Item (Dashboard/Home) -->
      <template v-if="firstItem">
        <BreadcrumbItem>
          <BreadcrumbLink :href="firstItem.href">
            {{ firstItem.label }}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator v-if="breadcrumbItems.length > 1" />
      </template>

      <!-- Ellipsis with collapsed items -->
      <template v-if="shouldShowEllipsis">
        <BreadcrumbItem>
          <!-- Desktop: Dropdown -->
          <DropdownMenu v-if="isDesktop" v-model:open="isOpen">
            <DropdownMenuTrigger class="flex items-center gap-1" aria-label="Toggle menu">
              <BreadcrumbEllipsis class="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem v-for="item in collapsedItems" :key="item.label">
                <a :href="item.href || '#'">
                  {{ item.label }}
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <!-- Mobile: Drawer -->
          <Drawer v-else v-model:open="isOpen">
            <DrawerTrigger aria-label="Toggle Menu">
              <BreadcrumbEllipsis class="h-4 w-4" />
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader class="text-left">
                <DrawerTitle>Navigate to</DrawerTitle>
                <DrawerDescription>Select a page to navigate to.</DrawerDescription>
              </DrawerHeader>
              <div class="grid gap-1 px-4">
                <a
                  v-for="item in collapsedItems"
                  :key="item.label"
                  :href="item.href"
                  class="py-1 text-sm"
                >
                  {{ item.label }}
                </a>
              </div>
              <DrawerFooter class="pt-4">
                <DrawerClose as-child>
                  <Button variant="outline">Close</Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
      </template>

      <!-- Visible items (last 2 atau semua jika tidak ada ellipsis) -->
      <template v-for="(item, index) in visibleItems" :key="item.label">
        <BreadcrumbItem>
          <!-- Kalau bukan item terakhir, pakai Link -->
          <BreadcrumbLink
            v-if="index < visibleItems.length - 1"
            :href="item.href"
            class="max-w-20 truncate md:max-w-none"
          >
            {{ item.label }}
          </BreadcrumbLink>

          <!-- Item terakhir pakai Page (tidak clickable) -->
          <BreadcrumbPage v-else class="max-w-20 truncate md:max-w-none">
            {{ item.label }}
          </BreadcrumbPage>
        </BreadcrumbItem>

        <!-- Separator kecuali item terakhir -->
        <BreadcrumbSeparator v-if="index < visibleItems.length - 1" />
      </template>
    </BreadcrumbList>
  </Breadcrumb>
</template>
