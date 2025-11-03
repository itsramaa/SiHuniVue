<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Calendar,
  User,
  Tag,
  ArrowRight,
  Search,
  Clock,
  BookOpen,
} from 'lucide-vue-next'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'SiHuni Blog',
  description: 'Artikel dan berita tentang property management, tips mengelola hunian, dan update fitur SiHuni',
  url: 'https://sihuni.com/blog',
}

useSEO({
  title: 'Blog & News - SiHuni',
  description: 'Baca artikel terbaru tentang property management, tips mengelola hunian, dan update fitur SiHuni',
  keywords: ['property management blog', 'tips hunian', 'property management tips', 'sihuni news'],
  url: '/blog',
  structuredData: blogSchema,
})

const router = useRouter()
const searchQuery = ref('')
const selectedCategory = ref<string | 'all'>('all')

// Dummy blog posts data
const blogPosts = ref([
  {
    id: '1',
    title: 'Cara Efektif Mengelola Hunian Kos-Kontrakan',
    excerpt: 'Tips dan trik untuk mengelola hunian kos-kontrakan dengan lebih efektif dan efisien menggunakan sistem manajemen modern.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Tips',
    tags: ['property management', 'tips', 'hunian'],
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    image: '/images/blog/managing-property.jpg',
    readingTime: 5,
  },
  {
    id: '2',
    title: 'Fitur Baru: Automated Payment Reminders',
    excerpt: 'SiHuni sekarang memiliki fitur automated payment reminders yang akan membantu Anda mengingatkan tenant untuk melakukan pembayaran.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Update',
    tags: ['features', 'payment', 'automation'],
    publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    image: '/images/blog/payment-reminders.jpg',
    readingTime: 3,
  },
  {
    id: '3',
    title: 'Mengoptimalkan Pendapatan dari Properti Hunian',
    excerpt: 'Pelajari cara mengoptimalkan pendapatan dari properti hunian Anda dengan strategi pricing yang tepat dan manajemen yang efisien.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Tips',
    tags: ['revenue', 'optimization', 'business'],
    publishedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    image: '/images/blog/revenue-optimization.jpg',
    readingTime: 8,
  },
  {
    id: '4',
    title: 'Panduan Lengkap: Memulai dengan SiHuni',
    excerpt: 'Panduan lengkap untuk memulai menggunakan SiHuni, dari setup awal hingga tips advanced untuk mengelola properti Anda.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Tutorial',
    tags: ['tutorial', 'getting started', 'guide'],
    publishedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    image: '/images/blog/getting-started.jpg',
    readingTime: 10,
  },
  {
    id: '5',
    title: 'Best Practices: Tenant Management',
    excerpt: 'Best practices untuk mengelola tenant, dari proses seleksi hingga menjaga hubungan baik dengan tenant jangka panjang.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Tips',
    tags: ['tenant management', 'best practices', 'relationships'],
    publishedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000),
    image: '/images/blog/tenant-management.jpg',
    readingTime: 6,
  },
  {
    id: '6',
    title: 'Keamanan Data di SiHuni',
    excerpt: 'Pelajari bagaimana SiHuni menjaga keamanan data Anda dengan enkripsi tingkat enterprise dan backup otomatis.',
    content: 'Full article content...',
    author: 'SiHuni Team',
    category: 'Security',
    tags: ['security', 'data protection', 'privacy'],
    publishedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    image: '/images/blog/security.jpg',
    readingTime: 4,
  },
])

const categories = ['all', 'Tips', 'Update', 'Tutorial', 'Security']

const filteredPosts = computed(() => {
  let result = [...blogPosts.value]

  // Filter by category
  if (selectedCategory.value !== 'all') {
    result = result.filter((post) => post.category === selectedCategory.value)
  }

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  }

  // Sort by date (newest first)
  return result.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
})

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

const featuredPost = computed(() => filteredPosts.value[0])
const regularPosts = computed(() => filteredPosts.value.slice(1))
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center space-x-2 cursor-pointer" @click="router.push('/')">
            <BookOpen class="h-8 w-8 text-primary" />
            <span class="text-xl font-bold">SiHuni Blog</span>
          </div>
          <div class="flex items-center gap-4">
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/')">Home</Button>
            <Button @click="router.push('/auth/register')">Get Started</Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Header -->
    <div class="border-b bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="text-center space-y-4">
          <h1 class="text-4xl font-bold tracking-tight">Blog & News</h1>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
            Artikel, tips, dan update terbaru tentang property management dan SiHuni
          </p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Search and Filter -->
      <div class="mb-8 space-y-4">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="relative flex-1">
            <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              placeholder="Search articles..."
              class="pl-10"
            />
          </div>
          <div class="flex gap-2 flex-wrap">
            <Button
              v-for="category in categories"
              :key="category"
              :variant="selectedCategory === category ? 'default' : 'outline'"
              size="sm"
              @click="selectedCategory = category"
            >
              {{ category === 'all' ? 'All' : category }}
            </Button>
          </div>
        </div>
      </div>

      <!-- Featured Post -->
      <div v-if="featuredPost" class="mb-12">
        <Card class="overflow-hidden">
          <div class="grid md:grid-cols-2 gap-0">
            <div class="h-64 md:h-auto bg-muted flex items-center justify-center">
              <BookOpen class="h-24 w-24 text-muted-foreground/50" />
            </div>
            <CardContent class="p-6 flex flex-col justify-center">
              <div class="flex items-center gap-2 mb-2">
                <Badge>{{ featuredPost.category }}</Badge>
                <span class="text-sm text-muted-foreground">
                  {{ formatDate(featuredPost.publishedAt) }}
                </span>
              </div>
              <CardTitle class="text-2xl mb-2">{{ featuredPost.title }}</CardTitle>
              <CardDescription class="text-base mb-4">
                {{ featuredPost.excerpt }}
              </CardDescription>
              <div class="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div class="flex items-center gap-1">
                  <User class="h-4 w-4" />
                  {{ featuredPost.author }}
                </div>
                <div class="flex items-center gap-1">
                  <Clock class="h-4 w-4" />
                  {{ featuredPost.readingTime }} min read
                </div>
              </div>
              <Button>
                Read More
                <ArrowRight class="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </div>
        </Card>
      </div>

      <!-- Posts Grid -->
      <div v-if="filteredPosts.length > 0">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            v-for="post in regularPosts"
            :key="post.id"
            class="cursor-pointer hover:shadow-lg transition-shadow"
          >
            <CardHeader>
              <div class="h-48 bg-muted rounded-t-lg flex items-center justify-center mb-4">
                <BookOpen class="h-16 w-16 text-muted-foreground/50" />
              </div>
              <div class="flex items-center gap-2 mb-2">
                <Badge variant="outline">{{ post.category }}</Badge>
                <span class="text-xs text-muted-foreground">
                  {{ formatDate(post.publishedAt) }}
                </span>
              </div>
              <CardTitle class="line-clamp-2">{{ post.title }}</CardTitle>
              <CardDescription class="line-clamp-2">
                {{ post.excerpt }}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4 text-xs text-muted-foreground">
                  <div class="flex items-center gap-1">
                    <User class="h-3 w-3" />
                    {{ post.author }}
                  </div>
                  <div class="flex items-center gap-1">
                    <Clock class="h-3 w-3" />
                    {{ post.readingTime }} min
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Read
                  <ArrowRight class="ml-1 h-3 w-3" />
                </Button>
              </div>
              <div class="flex flex-wrap gap-1 mt-3">
                <Badge
                  v-for="tag in post.tags.slice(0, 2)"
                  :key="tag"
                  variant="secondary"
                  class="text-xs"
                >
                  <Tag class="h-2 w-2 mr-1" />
                  {{ tag }}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <Search class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 class="text-lg font-semibold mb-2">No articles found</h3>
        <p class="text-muted-foreground">
          Try adjusting your search or filter criteria
        </p>
      </div>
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

