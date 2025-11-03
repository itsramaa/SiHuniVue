<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-vue-next'

const props = defineProps<{ table: any; label?: string; size?: 'sm' | 'default' | 'lg' }>()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" :size="size || 'sm'">
        <ChevronDown class="mr-2 h-4 w-4" />
        {{ label || 'Columns' }}
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuCheckboxItem
        v-for="column in table.getAllColumns().filter((c: any) => c.getCanHide())"
        :key="column.id"
        :model-value="column.getIsVisible()"
        @update:model-value="(val) => column.toggleVisibility(!!val)"
      >
        {{ column.id }}
      </DropdownMenuCheckboxItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>


