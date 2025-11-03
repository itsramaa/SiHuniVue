<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { onMounted } from 'vue'

const router = useRouter()
const { isAuthenticated } = useAuth()

onMounted(() => {
  if (isAuthenticated) {
    router.push('/dashboard')
  }
})
</script>

<template>
  <div class="flex justify-center items-center min-h-screen w-full bg-gray-100">
    <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
      <RouterView />
    </div>
  </div>
</template>
