<template>
  <div class="bg-gray-100 dark:bg-gray-700 rounded overflow-hidden border-b dark:!border-zinc-500 shadow-sm mb-2 mt-3">
    <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9">
      <template
        v-for="(t, i) in tabs"
        :key="i"
      >
        <div
          :class="[
            'p-2 w-full text-center transition-colors duration-150 ease-in-out text-nowrap',
            route.path.includes(t.path)
              ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold dark:!text-zinc-200 text-sm'
              : 'hover:bg-gray-200 text-zinc-700 dark:text-zinc-200 dark:hover:bg-gray-600',
            i === 0 ? 'rounded-l' : '',
            i === tabs.length - 1 ? 'rounded-r' : '',
          ]"
        >
          <nuxt-link
            prefetch-on="interaction"
            :to="t.path"
            class="hover:underline flex items-center justify-center text-center h-full w-full"
          >
            {{ t.name }}
          </nuxt-link>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
type Tab = {
  name: string
  path: string
}

const route = useRoute()
const tabs = ref<Tab[]>([
  {
    name: 'Company Profile',
    path: '/master/company',
  },
  {
    name: 'User',
    path: '/master/users',
  },
  {
    name: 'Customer',
    path: '/master/customers',
  },
  {
    name: 'Exchange Rate',
    path: '/master/rates',
  },
  {
    name: 'Warehouse',
    path: '/master/warehouses',
  },
  {
    name: 'Common',
    path: '/master/common',
  },
  {
    name: 'Material',
    path: '/master/materials',
  },
  {
    name: 'Product',
    path: '/master/products',
  },
])
</script>
