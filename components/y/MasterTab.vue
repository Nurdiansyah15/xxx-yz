<template>
  <div class="bg-gray-200 rounded flex items-center justify-start overflow-hidden border-b shadow-sm mb-2">
    <template
      v-for="(t, i) in tabs"
      :key="i"
    >
      <div
        :class="{
          'bg-blue-800 hover:bg-blue-700 text-white': route.path.includes(t.path),
          'hover:bg-gray-300 text-zinc-700': !route.path.includes(t.path),
          'rounded-l': i === 0,
          'rounded-r': i === tabs.length - 1,
        }"
        class="py-2 px-4 w-auto"
      >
        <nuxt-link
          :to="t.path"
          class="hover:underline"
        >{{ t.name }}</nuxt-link>
      </div>
    </template>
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
])
</script>
