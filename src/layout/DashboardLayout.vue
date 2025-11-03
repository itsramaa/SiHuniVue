<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import AppSidebar from '@/components/AppSidebar.vue'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import BreadcrumbResponsive from '@/components/BreadcrumbResponsive.vue'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import WelcomeTutorial from '@/components/WelcomeTutorial.vue'
import NotificationBell from '@/components/NotificationBell.vue'
import GlobalSearch from '@/components/GlobalSearch.vue'
import { useAuth } from '@/composables/useAuth'
import { useTrialExpiration } from '@/composables/useTrialExpiration'
import { usePaymentFailure } from '@/composables/usePaymentFailure'
import { onMounted, ref } from 'vue'
import { Separator } from '@/components/ui/separator'
import SidebarInset from '@/components/ui/sidebar/SidebarInset.vue'

const router = useRouter()
const { isAuthenticated } = useAuth()

// Welcome Tutorial
const showTutorial = ref(false)

// Trial Expiration Check (composable handles its own toast notifications)
useTrialExpiration()

// Payment Failure Check (composable handles its own toast notifications)
usePaymentFailure()

onMounted(() => {
  if (!isAuthenticated) {
    router.push('/auth/login')
  } else {
    // Check if tutorial should be shown (first time user)
    const tutorialCompleted = localStorage.getItem('tutorial_completed')
    if (!tutorialCompleted) {
      showTutorial.value = true
    }
  }
})
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <main class="grow overflow-y-auto">
      <SidebarInset>
        <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger class="-ml-1" />
          <Separator orientation="vertical" class="mr-2 h-4" />
          <BreadcrumbResponsive />
          <div class="ml-auto flex items-center gap-2">
            <GlobalSearch />
            <NotificationBell />
            <DarkModeToggle />
          </div>
        </header>
      </SidebarInset>
      <div class="p-6">
        <RouterView />
      </div>
    </main>
    
    <!-- Welcome Tutorial -->
    <WelcomeTutorial v-model="showTutorial" />
  </SidebarProvider>
</template>
