<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ref } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const emit = defineEmits<{
  (e: 'submit', payload: { email: string; password: string }): void
}>()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const handleSubmit = () => {
  emit('submit', { email: email.value, password: password.value })
}
</script>

<template>
  <div :class="cn('flex flex-col gap-6', props.class)">
    <Card>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="handleSubmit">
          <div class="flex flex-col gap-6">
            <div class="grid gap-3">
              <Label for="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" v-model="email" required />
            </div>
            <div class="grid gap-3">
              <div class="flex items-center">
                <Label for="password">Password</Label>
                <router-link to="/auth/forgot-password" class="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                  Forgot your password?
                </router-link>
              </div>
              <div class="relative">
                <Input 
                  id="password" 
                  :type="showPassword ? 'text' : 'password'" 
                  v-model="password" 
                  required 
                />
                <button 
                  type="button" 
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                  @click="showPassword = !showPassword"
                >
                  <Eye v-if="showPassword" class="h-5 w-5" />
                  <EyeOff v-else class="h-5 w-5" />
                </button>
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <Button type="submit" class="w-full">Login</Button>
              <Button variant="outline" class="w-full">Login with Google</Button>
            </div>
          </div>
          <div class="mt-4 text-center text-sm">
            Don't have an account?
            <RouterLink to="/auth/register" class="underline underline-offset-4">Sign up</RouterLink>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
