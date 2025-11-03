<script setup lang="ts">
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  type SidebarProps,
} from '@/components/ui/sidebar'
import { RouterLink } from 'vue-router'
import { 
  LayoutDashboard, 
  Store, 
  Users, 
  DoorOpen, 
  Building2, 
  CreditCard, 
  FileText, 
  FileSignature,
  BarChart3,
  TrendingUp,
  Activity,
  Bell,
  Database
} from 'lucide-vue-next'

import NavMain from '@/components/NavMain.vue'
import NavUser from '@/components/NavUser.vue'

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsible: 'icon',
  variant: 'floating',
})

const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navMain: [
    {
      title: 'Dashboard',
      url: '/dashboard',
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: 'Merchant',
      url: '/dashboard/merchants',
      icon: Store,
      isActive: false,
    },
    {
      title: 'Tenant',
      url: '/dashboard/tenant',
      icon: Users,
      isActive: false,
    },
    {
      title: 'Property',
      url: '/dashboard/property',
      icon: Building2,
      isActive: false,
    },
    {
      title: 'Room',
      url: '/dashboard/room',
      icon: DoorOpen,
      isActive: false,
    },
    {
      title: 'Contract',
      url: '/dashboard/contract',
      icon: FileSignature,
      isActive: false,
    },
    {
      title: 'Invoice',
      url: '/dashboard/invoice',
      icon: FileText,
      isActive: false,
    },
    {
      title: 'Payment',
      url: '/dashboard/payment',
      icon: CreditCard,
      isActive: false,
    },
  ],
  navReports: [
    {
      title: 'Reports',
      url: '/dashboard/reports',
      icon: BarChart3,
      isActive: false,
    },
    {
      title: 'Analytics',
      url: '/dashboard/analytics',
      icon: TrendingUp,
      isActive: false,
    },
    {
      title: 'Activity Log',
      url: '/dashboard/activity-log',
      icon: Activity,
      isActive: false,
    },
  ],
  navTools: [
    {
      title: 'Backup & Export',
      url: '/dashboard/backup',
      icon: Database,
      isActive: false,
    },
    {
      title: 'Notifications',
      url: '/dashboard/notifications',
      icon: Bell,
      isActive: false,
    },
  ],
}
</script>

<template>
  <Sidebar v-bind="props">
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <SidebarGroup>
        <SidebarGroupLabel>Reports & Analytics</SidebarGroupLabel>
        <SidebarSeparator />
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in data.navReports" :key="item.title">
              <SidebarMenuButton asChild>
                <RouterLink :to="item.url">
                  <component v-if="item.icon" :is="item.icon" />
                  <span>{{ item.title }}</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Tools</SidebarGroupLabel>
        <SidebarSeparator />
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in data.navTools" :key="item.title">
              <SidebarMenuButton asChild>
                <RouterLink :to="item.url">
                  <component v-if="item.icon" :is="item.icon" />
                  <span>{{ item.title }}</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
  </Sidebar>
</template>
