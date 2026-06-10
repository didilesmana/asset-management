<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  header: 'Software Licenses'
})

const columns = [
  { key: 'name', label: 'License' },
  { key: 'publisher', label: 'Publisher' },
  { key: 'productKey', label: 'Product Key' },
  { key: 'seats', label: 'Seats' },
  { key: 'expiration', label: 'Expiration Date' },
  { key: 'actions', label: '' }
]

const licenses = ref([
  {
    id: 1,
    name: 'Adobe Creative Cloud',
    publisher: 'Adobe Inc.',
    productKey: 'ADOB-XXXX-XXXX-XXXX',
    totalSeats: 50,
    usedSeats: 38,
    expiration: '2026-12-31'
  },
  {
    id: 2,
    name: 'Microsoft 365 Enterprise',
    publisher: 'Microsoft',
    productKey: 'MSFT-365E-XXXX-XXXX',
    totalSeats: 200,
    usedSeats: 145,
    expiration: '2027-06-30'
  },
  {
    id: 3,
    name: 'IntelliJ IDEA Ultimate',
    publisher: 'JetBrains',
    productKey: 'JBID-IDEA-XXXX-XXXX',
    totalSeats: 15,
    usedSeats: 12,
    expiration: '2026-09-15'
  },
  {
    id: 4,
    name: 'Firma/Enterprise Figma Plan',
    publisher: 'Figma Inc.',
    productKey: 'FIGM-ENTR-XXXX-XXXX',
    totalSeats: 30,
    usedSeats: 30,
    expiration: '2026-10-01'
  }
])

const searchQuery = ref('')

const getSeatProgressColor = (used: number, total: number) => {
  const ratio = used / total
  if (ratio >= 1.0) return 'error'
  if (ratio >= 0.8) return 'warning'
  return 'primary'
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
          placeholder="Search licenses..."
          class="w-full"
        />
      </div>

      <UButton
        icon="i-lucide-plus"
        color="primary"
        size="sm"
      >
        Add License
      </UButton>
    </div>

    <UCard p-0>
      <UTable
        :rows="licenses"
        :columns="columns"
        class="w-full"
      >
        <template #name-data="{ row }">
          <div class="font-medium text-foreground">
            {{ row.name }}
          </div>
        </template>

        <template #productKey-data="{ row }">
          <span class="font-mono text-xs text-muted-foreground">{{ row.productKey }}</span>
        </template>

        <template #seats-data="{ row }">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold">{{ row.usedSeats }} / {{ row.totalSeats }}</span>
            <UBadge
              :color="getSeatProgressColor(row.usedSeats, row.totalSeats)"
              variant="subtle"
              size="xs"
            >
              {{ row.totalSeats - row.usedSeats }} left
            </UBadge>
          </div>
        </template>

        <template #expiration-data="{ row }">
          <span class="text-sm text-muted-foreground">{{ row.expiration }}</span>
        </template>

        <template #actions-data>
          <UDropdown :items="[[{ label: 'Edit License', icon: 'i-lucide-edit' }, { label: 'Allocate Seats', icon: 'i-lucide-user-plus' }], [{ label: 'Delete', icon: 'i-lucide-trash', color: 'error' }]]">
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
