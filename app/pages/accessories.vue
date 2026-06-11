<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  header: 'Accessories'
})

const columns = [
  { key: 'name', label: 'Accessory Name' },
  { key: 'category', label: 'Category' },
  { key: 'model', label: 'Model No.' },
  { key: 'location', label: 'Location' },
  { key: 'qty', label: 'Quantity' },
  { key: 'actions', label: '' }
]

const accessories = ref([
  {
    id: 1,
    name: 'Logitech MX Master 3S',
    category: 'Mouse',
    model: 'MX-3S-BLK',
    location: 'Warehouse A',
    totalQty: 25,
    remainingQty: 18
  },
  {
    id: 2,
    name: 'Keychron K2 V2 Keyboard',
    category: 'Keyboard',
    model: 'K2-A3-US',
    location: 'Warehouse A',
    totalQty: 15,
    remainingQty: 5
  },
  {
    id: 3,
    name: 'Apple USB-C Power Adapter (96W)',
    category: 'Charger',
    model: 'MX0J2AM/A',
    location: 'Office Cabinet B',
    totalQty: 10,
    remainingQty: 10
  },
  {
    id: 4,
    name: 'Dell DA310 USB-C Mobile Adapter',
    category: 'Hub/Dock',
    model: 'DA310',
    location: 'Warehouse A',
    totalQty: 20,
    remainingQty: 12
  }
])

const searchQuery = ref('')

const getQtyBadgeColor = (remaining: number) => {
  if (remaining === 0) return 'error'
  if (remaining < 5) return 'warning'
  return 'success'
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2 max-w-sm w-full">
        <UInput
          v-model="searchQuery"
          icon="i-lucide-search"
          size="sm"
          color="neutral"
          variant="outline"
          placeholder="Search accessories..."
          class="w-full"
        />
      </div>

      <UButton
        icon="i-lucide-plus"
        color="primary"
        size="sm"
      >
        Add Accessory
      </UButton>
    </div>

    <UCard p-0>
      <UTable
        :rows="accessories"
        :columns="columns"
        class="w-full"
      >
        <template #name-data="{ row }">
          <div class="font-medium text-foreground">
            {{ row.name }}
          </div>
        </template>

        <template #category-data="{ row }">
          <UBadge
            color="neutral"
            variant="subtle"
            size="xs"
          >
            {{ row.category }}
          </UBadge>
        </template>

        <template #location-data="{ row }">
          <span class="text-sm text-muted-foreground">{{ row.location }}</span>
        </template>

        <template #qty-data="{ row }">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold">{{ row.remainingQty }} / {{ row.totalQty }}</span>
            <UBadge
              :color="getQtyBadgeColor(row.remainingQty)"
              variant="solid"
              size="xs"
            >
              {{ row.remainingQty === 0 ? 'Out of stock' : `${row.remainingQty} available` }}
            </UBadge>
          </div>
        </template>

        <template #actions-data>
          <UDropdown :items="[[{ label: 'Edit Accessory', icon: 'i-lucide-edit' }, { label: 'Check Out', icon: 'i-lucide-arrow-up-right' }], [{ label: 'Delete', icon: 'i-lucide-trash', color: 'error' }]]">
            <UButton
              color="neutral"
              variant="ghost"
              icon="i-lucide-more-horizontal"
              square
              size="sm"
            />
          </UDropdown>
        </template>
      </UTable>
    </UCard>
  </div>
</template>
