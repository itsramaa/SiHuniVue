<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  Edit,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { toast } from '@/components/ui/toast'
import { useFormat } from '@/composables/useFormat'

// SEO Meta Tags
addDashboardSEO('Team Management', 'Kelola anggota tim dan permissions SiHuni')

const { formatDateTime } = useFormat()

// Dummy team members data
const teamMembers = ref([
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    status: 'active',
    invitedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
    permissions: ['all'],
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'manager',
    status: 'active',
    invitedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    lastActive: new Date(Date.now() - 5 * 60 * 60 * 1000),
    permissions: ['read', 'write'],
  },
  {
    id: '3',
    name: 'Bob Wilson',
    email: 'bob@example.com',
    role: 'viewer',
    status: 'pending',
    invitedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    lastActive: null,
    permissions: ['read'],
  },
])

const isLoading = ref(false)
const showInviteDialog = ref(false)
const showDeleteDialog = ref(false)
const memberToDelete = ref<string | null>(null)

const inviteEmail = ref('')
const inviteRole = ref<'admin' | 'manager' | 'viewer'>('viewer')

const roleOptions = [
  { value: 'admin', label: 'Admin', description: 'Full access to all features' },
  { value: 'manager', label: 'Manager', description: 'Manage properties, tenants, and contracts' },
  { value: 'viewer', label: 'Viewer', description: 'Read-only access' },
]

const roleColors = {
  admin: 'destructive',
  manager: 'default',
  viewer: 'secondary',
} as const

const statusColors = {
  active: 'default',
  pending: 'outline',
  inactive: 'secondary',
} as const

const handleInviteMember = async () => {
  if (!inviteEmail.value || !inviteEmail.value.includes('@')) {
    toast({
      title: 'Error',
      description: 'Please enter a valid email address',
      variant: 'destructive',
    })
    return
  }

  try {
    isLoading.value = true
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newMember = {
      id: Date.now().toString(),
      name: inviteEmail.value.split('@')[0],
      email: inviteEmail.value,
      role: inviteRole.value,
      status: 'pending' as const,
      invitedAt: new Date(),
      lastActive: null,
      permissions: inviteRole.value === 'admin' ? ['all'] : inviteRole.value === 'manager' ? ['read', 'write'] : ['read'],
    }

    teamMembers.value.push(newMember)

    toast({
      title: 'Invitation Sent',
      description: `Invitation sent to ${inviteEmail.value}`,
    })

    showInviteDialog.value = false
    inviteEmail.value = ''
    inviteRole.value = 'viewer'
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Failed to send invitation',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleDeleteMember = async () => {
  if (!memberToDelete.value) return

  try {
    isLoading.value = true
    await new Promise((resolve) => setTimeout(resolve, 500))

    teamMembers.value = teamMembers.value.filter((m) => m.id !== memberToDelete.value)

    toast({
      title: 'Member Removed',
      description: 'Team member has been removed',
    })

    showDeleteDialog.value = false
    memberToDelete.value = null
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Failed to remove member',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const openDeleteDialog = (memberId: string) => {
  memberToDelete.value = memberId
  showDeleteDialog.value = true
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Team Management</h1>
        <p class="text-muted-foreground">
          Kelola anggota tim dan permissions untuk akun SiHuni Anda
        </p>
      </div>
      <Button @click="showInviteDialog = true">
        <UserPlus class="mr-2 h-4 w-4" />
        Invite Member
      </Button>
    </div>

    <!-- Info Alert -->
    <Alert>
      <AlertCircle class="h-4 w-4" />
      <AlertDescription>
        Team Management tersedia untuk Enterprise plan. Anda dapat mengundang hingga 10 anggota tim dengan berbagai role dan permissions.
      </AlertDescription>
    </Alert>

    <!-- Team Members Table -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Users class="h-5 w-5" />
          Team Members
        </CardTitle>
        <CardDescription>
          Daftar semua anggota tim yang memiliki akses ke akun Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4">
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
        </div>

        <div v-else-if="teamMembers.length === 0" class="text-center py-12">
          <Users class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p class="text-muted-foreground">Belum ada anggota tim</p>
          <Button class="mt-4" @click="showInviteDialog = true">
            <UserPlus class="mr-2 h-4 w-4" />
            Invite First Member
          </Button>
        </div>

        <Table v-else>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead>Invited At</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="member in teamMembers" :key="member.id">
              <TableCell class="font-medium">{{ member.name }}</TableCell>
              <TableCell>{{ member.email }}</TableCell>
              <TableCell>
                <Badge :variant="roleColors[member.role]">
                  <Shield class="mr-1 h-3 w-3" />
                  {{ member.role }}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="statusColors[member.status]">
                  <CheckCircle2 v-if="member.status === 'active'" class="mr-1 h-3 w-3" />
                  <Clock v-else class="mr-1 h-3 w-3" />
                  {{ member.status }}
                </Badge>
              </TableCell>
              <TableCell>
                <span v-if="member.lastActive" class="text-sm text-muted-foreground">
                  {{ formatDateTime(member.lastActive) }}
                </span>
                <span v-else class="text-sm text-muted-foreground">Never</span>
              </TableCell>
              <TableCell class="text-sm text-muted-foreground">
                {{ formatDateTime(member.invitedAt) }}
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit class="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    @click="openDeleteDialog(member.id)"
                  >
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <!-- Invite Member Dialog -->
    <Dialog v-model:open="showInviteDialog">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite Team Member</DialogTitle>
          <DialogDescription>
            Kirim undangan ke anggota tim baru. Mereka akan menerima email dengan instruksi untuk bergabung.
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <div class="space-y-2">
            <Label for="email">Email Address</Label>
            <Input
              id="email"
              v-model="inviteEmail"
              type="email"
              placeholder="member@example.com"
            />
          </div>
          <div class="space-y-2">
            <Label for="role">Role</Label>
            <Select v-model="inviteRole">
              <SelectTrigger id="role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="role in roleOptions"
                  :key="role.value"
                  :value="role.value"
                >
                  <div class="flex flex-col">
                    <span class="font-medium">{{ role.label }}</span>
                    <span class="text-xs text-muted-foreground">{{ role.description }}</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showInviteDialog = false">Cancel</Button>
          <Button @click="handleInviteMember" :disabled="isLoading || !inviteEmail">
            <Mail class="mr-2 h-4 w-4" />
            Send Invitation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Delete Confirmation Dialog -->
    <Dialog v-model:open="showDeleteDialog">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Remove Team Member?</DialogTitle>
          <DialogDescription>
            Apakah Anda yakin ingin menghapus anggota tim ini? Mereka akan kehilangan akses ke akun SiHuni.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" @click="showDeleteDialog = false">Cancel</Button>
          <Button variant="destructive" @click="handleDeleteMember" :disabled="isLoading">
            Remove
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

