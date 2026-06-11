<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  header: 'User Registry'
})

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
  { key: 'location', label: 'Office Location' },
  { key: 'assetsCount', label: 'Assigned Items' },
  { key: 'actions', label: '' }
]

const users = ref([
  {
    id: 1,
    name: 'Budi Santoso',
    email: 'budi.santoso@company.com',
    department: 'Engineering',
    location: 'Jakarta HQ',
    assetsCount: 2
  },
  {
    id: 2,
    name: 'Siti Aminah',
    email: 'siti.aminah@company.com',
    department: 'Design',
    location: 'Bandung Office',
    assetsCount: 1
  },
  {
    id: 3,
    name: 'Andi Wijaya',
    email: 'andi.wijaya@company.com',
    department: 'Marketing',
    location: 'Jakarta HQ',
    assetsCount: 1
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    email: 'dewi.lestari@company.com',
    department: 'Human Resources',
    location: 'Surabaya Office',
    assetsCount: 0
  }
])

const searchQuery = ref('')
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
          placeholder="Search users..."
          class="w-full"
        />
      </div>

      <UButton
        icon="i-lucide-plus"
        color="primary"
        size="sm"
      >
        Add User
      </UButton>
    </div>

    <UCard p-0>
      <UTable
        :rows="users"
        :columns="columns"
        class="w-full"
      >
        <template #name-data="{ row }">
          <div class="flex items-center gap-2">
            <UAvatar
              :alt="row.name"
              size="xs"
            />
            <div class="font-medium text-foreground">
              {{ row.name }}
            </div>
          </div>
        </template>

        <template #email-data="{ row }">
          <span class="text-sm text-muted-foreground">{{ row.email }}</span>
        </template>

        <template #department-data="{ row }">
          <span class="text-sm text-muted-foreground">{{ row.department }}</span>
        </template>

        <template #location-data="{ row }">
          <span class="text-xs text-muted-foreground">{{ row.location }}</span>
        </template>

        <template #assetsCount-data="{ row }">
          <UBadge
            :color="row.assetsCount > 0 ? 'primary' : 'neutral'"
            variant="subtle"
            size="xs"
          >
            {{ row.assetsCount }} item{{ row.assetsCount !== 1 ? 's' : '' }}
          </UBadge>
        </template>

        <template #actions-data>
          <UDropdown :items="[[{ label: 'Edit User', icon: 'i-lucide-edit' }, { label: 'Assign Asset', icon: 'i-lucide-laptop' }], [{ label: 'Delete', icon: 'i-lucide-trash', color: 'error' }]]">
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
