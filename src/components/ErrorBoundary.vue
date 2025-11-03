<script setup lang="ts">
import { ref, onErrorCaptured, type Component } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, RefreshCw } from 'lucide-vue-next'
import { logger } from '@/lib/logger'

interface ErrorBoundaryProps {
  fallback?: Component
  onError?: (error: Error, instance: any, info: string) => void
}

const props = defineProps<ErrorBoundaryProps>()

const error = ref<Error | null>(null)
const errorInfo = ref<string>('')

onErrorCaptured((err, instance, info) => {
  error.value = err as Error
  errorInfo.value = info

  logger.error('ErrorBoundary', 'Error captured', { error: err, info, instance })

  if (props.onError) {
    props.onError(err as Error, instance, info)
  }

  return false // Prevent error propagation
})

const handleReset = () => {
  error.value = null
  errorInfo.value = ''
}
</script>

<template>
  <div v-if="error" class="container mx-auto p-6">
    <Card class="border-destructive">
      <CardHeader>
        <CardTitle class="flex items-center gap-2 text-destructive">
          <AlertCircle class="h-5 w-5" />
          Terjadi Kesalahan
        </CardTitle>
        <CardDescription>
          Aplikasi mengalami kesalahan. Silakan refresh halaman atau hubungi administrator.
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <Alert variant="destructive">
          <AlertCircle class="h-4 w-4" />
          <AlertTitle>Error Details</AlertTitle>
          <AlertDescription>
            <p class="font-mono text-sm">{{ error.message }}</p>
            <p v-if="errorInfo" class="text-xs mt-2 text-muted-foreground">
              {{ errorInfo }}
            </p>
          </AlertDescription>
        </Alert>

        <div class="flex gap-2">
          <Button variant="outline" @click="handleReset">
            <RefreshCw class="mr-2 h-4 w-4" />
            Coba Lagi
          </Button>
          <Button variant="outline" @click="() => window.location.reload()">
            Refresh Halaman
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>

  <slot v-else />
</template>

