<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/UserStore'
import { useAuth } from '@/composables/useAuth'
import { useAccountForm } from './useAccountForm'
import type { User } from '@/types/User'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, CheckCircle2 } from 'lucide-vue-next'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Spinner } from '@/components/ui/spinner'
import { toast } from '@/components/ui/toast'

const router = useRouter()
const { id, username, email } = useAuth()
const userStore = useUserStore()

const user = ref<User | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isSaving = ref(false)

const { onSubmit, isSubmitting, error: formError, resetForm, setValues, values } = useAccountForm()

onMounted(async () => {
  try {
    isLoading.value = true
    user.value = await userStore.fetchUserById(id)
    // Set initial values
    if (user.value) {
      setValues({
        name: user.value.name,
        email: user.value.email,
      })
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat data akun'
  } finally {
    isLoading.value = false
  }
})

const handleSubmit = async () => {
  try {
    isSaving.value = true
    const success = await onSubmit()
    if (success) {
      // Refresh user data
      user.value = await userStore.fetchUserById(id)
      toast({
        title: 'Berhasil',
        description: 'Profil berhasil diperbarui',
      })
    }
  } catch (err) {
    toast({
      title: 'Gagal',
      description: err instanceof Error ? err.message : 'Gagal memperbarui profil',
      variant: 'destructive',
    })
  } finally {
    isSaving.value = false
  }
}

const userInitials = computed(() => {
  if (user.value?.username) {
    return user.value.username
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
  return username?.slice(0, 2).toUpperCase() || 'CN'
})
</script>

<template>
  <div class="container mx-auto p-6 space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Pengaturan Akun</h1>
      <p class="text-muted-foreground mt-2">Kelola informasi profil dan akun Anda</p>
    </div>

    <template v-if="isLoading">
      <div class="space-y-4">
        <Skeleton class="h-[200px] w-full" />
        <Skeleton class="h-[300px] w-full" />
      </div>
    </template>

    <template v-else-if="error">
      <Alert variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
    </template>

    <template v-else>
      <!-- Profile Information -->
      <Card>
        <CardHeader>
          <CardTitle>Profil</CardTitle>
          <CardDescription>Informasi profil akun Anda</CardDescription>
        </CardHeader>
        <CardContent class="space-y-6">
          <div class="flex items-center space-x-6">
            <Avatar class="h-20 w-20">
              <AvatarFallback class="text-lg">{{ userInitials }}</AvatarFallback>
            </Avatar>
            <div>
              <h3 class="text-lg font-semibold">{{ user?.name || username }}</h3>
              <p class="text-sm text-muted-foreground">{{ user?.email || email }}</p>
            </div>
          </div>

          <Separator />

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <Alert v-if="formError" variant="destructive">
              <AlertCircle class="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{{ formError }}</AlertDescription>
            </Alert>

            <div class="grid gap-4 md:grid-cols-2">
              <FormField name="name" v-slot="{ componentField }">
                <FormItem>
                  <FormLabel>Nama</FormLabel>
                  <FormControl>
                    <Input placeholder="Nama lengkap" v-bind="componentField" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              </FormField>

              <FormField name="email" v-slot="{ componentField }">
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="email@contoh.com" v-bind="componentField" />
                  </FormControl>
                  <FormDescription>
                    Email akan digunakan untuk login dan notifikasi
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              </FormField>
            </div>

            <div class="flex justify-end space-x-2">
              <Button type="button" variant="outline" @click="router.back()">
                Batal
              </Button>
              <Button type="submit" :disabled="isSubmitting || isSaving">
                <template v-if="isSubmitting || isSaving" class="flex items-center">
                  <Spinner class="mr-2 size-4" />
                </template>
                Simpan Perubahan
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <!-- Account Information -->
      <Card>
        <CardHeader>
          <CardTitle>Informasi Akun</CardTitle>
          <CardDescription>Detail akun Anda</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <h4 class="text-sm font-medium text-muted-foreground mb-1">User ID</h4>
              <p class="text-sm">{{ user?.id || id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground mb-1">Email Verified</h4>
              <div class="flex items-center space-x-2">
                <CheckCircle2
                  v-if="user?.email_verified_at"
                  class="h-4 w-4 text-green-600"
                />
                <AlertCircle v-else class="h-4 w-4 text-yellow-600" />
                <span class="text-sm">
                  {{ user?.email_verified_at ? 'Terverifikasi' : 'Belum Terverifikasi' }}
                </span>
              </div>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground mb-1">Dibuat Pada</h4>
              <p class="text-sm">
                {{
                  user?.created_at
                    ? new Date(user.created_at).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })
                    : '-'
                }}
              </p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground mb-1">Diperbarui Pada</h4>
              <p class="text-sm">
                {{
                  user?.updated_at
                    ? new Date(user.updated_at).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric',
                      })
                    : '-'
                }}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </template>
  </div>
</template>

