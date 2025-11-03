<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  BookOpen,
  Search,
  ChevronRight,
  FileText,
  Code,
  Settings,
  Users,
  Building2,
  CreditCard,
  FileSignature,
  HelpCircle,
  Menu,
  X,
} from 'lucide-vue-next'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
const documentationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  name: 'SiHuni Documentation',
  description: 'Dokumentasi lengkap untuk menggunakan SiHuni - Property Management System',
  url: 'https://sihuni.com/docs',
}

useSEO({
  title: 'Documentation - SiHuni',
  description: 'Dokumentasi lengkap untuk menggunakan SiHuni, termasuk panduan user, API documentation, dan tutorial',
  keywords: ['sihuni documentation', 'property management docs', 'api documentation', 'user guide'],
  url: '/docs',
  structuredData: documentationSchema,
})

const router = useRouter()
const searchQuery = ref('')
const mobileMenuOpen = ref(false)
const openSections = ref<string[]>(['getting-started'])

const sections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    icon: HelpCircle,
    articles: [
      { id: 'introduction', title: 'Introduction', slug: 'introduction' },
      { id: 'quick-start', title: 'Quick Start Guide', slug: 'quick-start' },
      { id: 'account-setup', title: 'Account Setup', slug: 'account-setup' },
    ],
  },
  {
    id: 'features',
    title: 'Features',
    icon: Settings,
    articles: [
      { id: 'merchants', title: 'Merchant Management', slug: 'merchants' },
      { id: 'tenants', title: 'Tenant Management', slug: 'tenants' },
      { id: 'properties', title: 'Property Management', slug: 'properties' },
      { id: 'rooms', title: 'Room Management', slug: 'rooms' },
      { id: 'contracts', title: 'Contract Management', slug: 'contracts' },
      { id: 'invoices', title: 'Invoice Management', slug: 'invoices' },
      { id: 'payments', title: 'Payment Management', slug: 'payments' },
    ],
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    icon: FileText,
    articles: [
      { id: 'financial-reports', title: 'Financial Reports', slug: 'financial-reports' },
      { id: 'tenant-reports', title: 'Tenant Reports', slug: 'tenant-reports' },
      { id: 'property-analytics', title: 'Property Analytics', slug: 'property-analytics' },
    ],
  },
  {
    id: 'api',
    title: 'API Documentation',
    icon: Code,
    articles: [
      { id: 'api-overview', title: 'API Overview', slug: 'api-overview' },
      { id: 'authentication', title: 'Authentication', slug: 'authentication' },
      { id: 'endpoints', title: 'API Endpoints', slug: 'endpoints' },
      { id: 'webhooks', title: 'Webhooks', slug: 'webhooks' },
    ],
  },
]

const filteredArticles = computed(() => {
  if (!searchQuery.value.trim()) return []

  const query = searchQuery.value.toLowerCase()
  const results: Array<{ section: string; article: any }> = []

  sections.forEach((section) => {
    section.articles.forEach((article) => {
      if (
        article.title.toLowerCase().includes(query) ||
        article.slug.toLowerCase().includes(query) ||
        section.title.toLowerCase().includes(query)
      ) {
        results.push({ section: section.title, article })
      }
    })
  })

  return results
})

const toggleSection = (sectionId: string) => {
  if (openSections.value.includes(sectionId)) {
    openSections.value = openSections.value.filter((id) => id !== sectionId)
  } else {
    openSections.value.push(sectionId)
  }
}

const iconMap = {
  merchants: Users,
  tenants: Users,
  properties: Building2,
  rooms: Building2,
  contracts: FileSignature,
  invoices: FileText,
  payments: CreditCard,
} as Record<string, any>
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center space-x-2 cursor-pointer" @click="router.push('/')">
            <BookOpen class="h-8 w-8 text-primary" />
            <span class="text-xl font-bold">SiHuni Docs</span>
          </div>
          <div class="hidden md:flex items-center gap-4">
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/')">Home</Button>
            <Button @click="router.push('/auth/register')">Get Started</Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            class="md:hidden"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>

    <div class="flex">
      <!-- Sidebar -->
      <aside class="hidden lg:block w-64 border-r min-h-[calc(100vh-4rem)] p-6 overflow-y-auto">
        <div class="space-y-2">
          <div
            v-for="section in sections"
            :key="section.id"
            class="space-y-1"
          >
            <Collapsible
              :open="openSections.includes(section.id)"
              @update:open="() => toggleSection(section.id)"
            >
              <CollapsibleTrigger class="flex items-center gap-2 w-full p-2 rounded-md hover:bg-muted font-medium">
                <component :is="section.icon" class="h-4 w-4" />
                {{ section.title }}
                <ChevronRight
                  class="ml-auto h-4 w-4 transition-transform"
                  :class="{ 'rotate-90': openSections.includes(section.id) }"
                />
              </CollapsibleTrigger>
              <CollapsibleContent class="pl-6 space-y-1 mt-1">
                <Button
                  v-for="article in section.articles"
                  :key="article.id"
                  variant="ghost"
                  class="w-full justify-start text-sm font-normal"
                  @click="router.push(`/docs/${section.id}/${article.slug}`)"
                >
                  {{ article.title }}
                </Button>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 p-6 lg:p-12">
        <div class="max-w-4xl mx-auto">
          <!-- Header -->
          <div class="mb-8">
            <h1 class="text-4xl font-bold tracking-tight mb-4">Documentation</h1>
            <p class="text-lg text-muted-foreground">
              Panduan lengkap untuk menggunakan SiHuni dan mengintegrasikan dengan sistem Anda
            </p>
          </div>

          <!-- Search -->
          <div class="mb-8">
            <div class="relative">
              <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                v-model="searchQuery"
                placeholder="Search documentation..."
                class="pl-10"
              />
            </div>

            <!-- Search Results -->
            <div v-if="searchQuery.trim() && filteredArticles.length > 0" class="mt-4 space-y-2">
              <Card v-for="result in filteredArticles" :key="result.article.id" class="cursor-pointer hover:bg-muted/50">
                <CardContent class="p-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium">{{ result.article.title }}</p>
                      <p class="text-sm text-muted-foreground">{{ result.section }}</p>
                    </div>
                    <ChevronRight class="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <!-- Categories -->
          <div class="grid md:grid-cols-2 gap-6 mb-12">
            <Card
              v-for="section in sections"
              :key="section.id"
              class="cursor-pointer hover:shadow-lg transition-shadow"
              @click="toggleSection(section.id)"
            >
              <CardHeader>
                <div class="flex items-center gap-3 mb-2">
                  <div class="p-2 rounded-lg bg-primary/10">
                    <component :is="section.icon" class="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle>{{ section.title }}</CardTitle>
                </div>
                <CardDescription>
                  {{ section.articles.length }} articles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div class="space-y-1">
                  <div
                    v-for="article in section.articles.slice(0, 3)"
                    :key="article.id"
                    class="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <ChevronRight class="h-3 w-3" />
                    {{ article.title }}
                  </div>
                  <p v-if="section.articles.length > 3" class="text-sm text-muted-foreground mt-2">
                    +{{ section.articles.length - 3 }} more articles...
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <!-- Quick Start -->
          <Card class="mb-8">
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
              <CardDescription>Get started with SiHuni in minutes</CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
              <div class="space-y-2">
                <h3 class="font-semibold">1. Create Your Account</h3>
                <p class="text-sm text-muted-foreground">
                  Sign up for a free account and start your 14-day trial
                </p>
              </div>
              <div class="space-y-2">
                <h3 class="font-semibold">2. Add Your First Property</h3>
                <p class="text-sm text-muted-foreground">
                  Add your property details, rooms, and pricing
                </p>
              </div>
              <div class="space-y-2">
                <h3 class="font-semibold">3. Register Tenants</h3>
                <p class="text-sm text-muted-foreground">
                  Add tenant information and create contracts
                </p>
              </div>
              <div class="space-y-2">
                <h3 class="font-semibold">4. Start Managing</h3>
                <p class="text-sm text-muted-foreground">
                  Create invoices, track payments, and generate reports
                </p>
              </div>
              <Button class="mt-4">
                <BookOpen class="mr-2 h-4 w-4" />
                Read Full Guide
              </Button>
            </CardContent>
          </Card>

          <!-- Popular Articles -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold mb-4">Popular Articles</h2>
            <div class="grid md:grid-cols-2 gap-4">
              <Card
                v-for="article in [
                  { title: 'How to Add Tenants', section: 'Tenant Management', icon: Users },
                  { title: 'Creating Invoices', section: 'Invoice Management', icon: FileText },
                  { title: 'Payment Tracking', section: 'Payment Management', icon: CreditCard },
                  { title: 'Generating Reports', section: 'Reports & Analytics', icon: FileText },
                ]"
                :key="article.title"
                class="cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent class="p-4">
                  <div class="flex items-start gap-3">
                    <div class="p-2 rounded-lg bg-primary/10">
                      <component :is="article.icon" class="h-4 w-4 text-primary" />
                    </div>
                    <div class="flex-1">
                      <p class="font-medium">{{ article.title }}</p>
                      <p class="text-sm text-muted-foreground">{{ article.section }}</p>
                    </div>
                    <ChevronRight class="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <!-- API Documentation -->
          <Card>
            <CardHeader>
              <div class="flex items-center gap-2">
                <Code class="h-5 w-5" />
                <CardTitle>API Documentation</CardTitle>
              </div>
              <CardDescription>Integrate SiHuni with your applications</CardDescription>
            </CardHeader>
            <CardContent>
              <p class="text-sm text-muted-foreground mb-4">
                SiHuni provides a RESTful API for developers to integrate property management features into their applications.
              </p>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2">
                  <Badge>REST API</Badge>
                  <Badge variant="outline">JSON</Badge>
                  <Badge variant="outline">HTTPS</Badge>
                </div>
              </div>
              <Button>
                <Code class="mr-2 h-4 w-4" />
                View API Docs
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>

    <!-- Footer -->
    <footer class="border-t mt-12">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center text-muted-foreground">
          <p>&copy; {{ new Date().getFullYear() }} SiHuni. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

