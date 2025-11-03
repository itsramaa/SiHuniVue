<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ref } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'
import { useToast } from '@/components/ui/toast/use-toast'

const { toast } = useToast()

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const emit = defineEmits<{
  (
    e: 'submit',
    payload: { username: string; email: string; password: string; password_confirmation: string },
  ): void
}>()

const username = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const handleSubmit = () => {
  emit('submit', {
    username: username.value,
    email: email.value,
    password: password.value,
    password_confirmation: password_confirmation.value,
  })
}
</script>

<template>
  <div :class="cn('flex flex-col gap-6', props.class)">
    <Card>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your information to create an account</CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="handleSubmit">
          <div class="flex flex-col gap-6">
            <div class="grid gap-3">
              <Label for="username">Username</Label>
              <Input id="username" type="text" placeholder="itsramaa" v-model="username" required />
            </div>
            <div class="grid gap-3">
              <Label for="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" v-model="email" required />
            </div>
            <div class="grid gap-3">
              <Label for="password">Password</Label>
              <div class="relative">
                <Input
                  id="password"
                  :type="showPassword ? 'text' : 'password'"
                  v-model="password"
                  placeholder="*****"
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
            <div class="grid gap-3">
              <Label for="confirm-password">Confirm Password</Label>
              <div class="relative">
                <Input
                  id="confirm-password"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  v-model="password_confirmation"
                  placeholder="*****"
                  required
                />
                <button
                  type="button"
                  class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <Eye v-if="showConfirmPassword" class="h-5 w-5" />
                  <EyeOff v-else class="h-5 w-5" />
                </button>
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <Button class="w-full">Create an account</Button>
              <Button
                variant="outline"
                class="w-full"
                @click="
                  toast({
                    title: 'Coming Soon!',
                  })
                "
                >Sign up with Google</Button
              >
            </div>
          </div>
          <div class="mt-4 text-center text-sm">
            Already have an account?
            <a href="/auth/login" class="underline underline-offset-4">Sign in</a>
          </div>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
