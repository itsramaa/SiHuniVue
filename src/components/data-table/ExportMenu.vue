<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { Download, FileSpreadsheet, FileText, FileDown } from 'lucide-vue-next'

const props = defineProps<{ onExport: (format: 'csv' | 'excel' | 'pdf') => void; size?: 'sm' | 'default' | 'lg' }>()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" :size="size || 'sm'">
        <Download class="mr-2 h-4 w-4" />
        Export
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem @click="props.onExport('csv')">
        <FileText class="mr-2 h-4 w-4" />
        Export ke CSV
      </DropdownMenuItem>
      <DropdownMenuItem @click="props.onExport('excel')">
        <FileSpreadsheet class="mr-2 h-4 w-4" />
        Export ke Excel
      </DropdownMenuItem>
      <DropdownMenuItem @click="props.onExport('pdf')">
        <FileDown class="mr-2 h-4 w-4" />
        Export ke PDF
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>


