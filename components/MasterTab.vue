<template>
  <div class="bg-gray-200 rounded overflow-hidden border-b shadow-sm mb-2 mt-3">
    <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9">
      <template
        v-for="(t, i) in tabs"
        :key="i"
      >
        <div
          :class="[
            'py-2 px-2 w-full text-center transition-colors duration-150',
            route.path.includes(t.path)
              ? 'bg-blue-800 hover:bg-blue-700 text-white font-semibold'
              : 'hover:bg-gray-300 text-zinc-700',
            i === 0 ? 'rounded-l' : '',
            i === tabs.length - 1 ? 'rounded-r' : '',
          ]"
        >
          <nuxt-link
            :to="t.path"
            class="hover:underline block"
          >{{ t.name }}</nuxt-link>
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
])
</script>
