import type { ColumnDef } from '@tanstack/vue-table'
import type { Room } from '@/types'
import { h } from 'vue'
import DataTableHeader from '@/components/data-table/DataTableHeader.vue'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-vue-next'

export function createRoomColumns(opts: {
  onView: (room: Room) => void
  onEdit: (room: Room) => void
  onDelete: (room: Room) => void
}): ColumnDef<Room>[] {
  return [
    // {
    //   accessorKey: 'no',
    //   header: ({ column }) => h(DataTableHeader, { column, title: 'No' }),
    //   cell: ({ row }) => row.index + 1,
    //   enableSorting: false,
    //   enableHiding: false,
    // },
    {
      accessorKey: 'room_number',
      header: ({ column }) => h(DataTableHeader, { column, title: 'Room Number' }),
      cell: ({ row }) => row.original.room_number,
    },
    {
      accessorKey: 'room_type',
      header: ({ column }) => h(DataTableHeader, { column, title: 'Type' }),
      cell: ({ row }) => row.original.room_type,
    },
    {
      accessorKey: 'monthly_rent',
      header: ({ column }) => h(DataTableHeader, { column, title: 'Monthly Rent' }),
      cell: ({ row }) => `Rp ${row.original.monthly_rent.toLocaleString('id-ID')}`,
    },
    {
      accessorKey: 'occupancy_status',
      header: ({ column }) => h(DataTableHeader, { column, title: 'Status' }),
      cell: ({ row }) => row.original.occupancy_status,
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) =>
        h('div', { class: 'relative' }, [
          h(
            DropdownMenu,
            {},
            {
              default: () => [
                h(
                  DropdownMenuTrigger,
                  { as: Button, variant: 'ghost', size: 'icon' },
                  { default: () => h(MoreHorizontal, { class: 'h-4 w-4' }) },
                ),
                h(
                  DropdownMenuContent,
                  { align: 'end' },
                  {
                    default: () => [
                      h(
                        DropdownMenuItem,
                        { onClick: () => opts.onView(row.original) },
                        { default: () => 'View Details' },
                      ),
                      h(
                        DropdownMenuItem,
                        { onClick: () => opts.onEdit(row.original) },
                        { default: () => 'Edit' },
                      ),
                      h(
                        DropdownMenuItem,
                        { onClick: () => opts.onDelete(row.original) },
                        { default: () => 'Delete' },
                      ),
                    ],
                  },
                ),
              ],
            },
          ),
        ]),
    },
  ]
}
