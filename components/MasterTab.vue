<template>
  <div class=" rounded shadow-sm mb-2 mt-3 border dark:border-zinc-600">
    <div class="overflow-x-auto custom-scrollbar">
      <div class="flex min-w-max px-2 sm:px-4 gap-2">
        <nuxt-link
          v-for="(t, i) in tabs"
          :key="i"
          :to="t.path"
          class="flex-1 sm:flex-none px-4 py-2 text-sm text-center whitespace-nowrap rounded-t transition-all duration-300 ease-in-out transform hover:scale-[1.03]"
          :class="route.path.includes(t.path)
            ? 'bg-primary text-white dark:bg-blue-500 font-semibold'
            : 'bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700 text-zinc-700 dark:text-zinc-200'"
        >
          {{ t.name }}
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

type Tab = {
  name: string
  path: string
}

const route = useRoute()
const tabs = ref<Tab[]>([
  { name: 'Company Profile', path: '/master/company' },
  { name: 'User', path: '/master/users' },
  { name: 'Customer', path: '/master/customers' },
  { name: 'Exchange Rate', path: '/master/rates' },
  { name: 'Warehouse', path: '/master/warehouses' },
  { name: 'Common', path: '/master/common' },
  { name: 'Material', path: '/master/materials' },
  // { name: 'Bom Type', path: '/master/bom-types' },
  { name: 'Product', path: '/master/products' },
])
</script>

<style scoped>
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #9b9b9b transparent;
}

/* Webkit - Chrome, Safari */
.custom-scrollbar::-webkit-scrollbar {
  height: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #9b9b9b;
  border-radius: 9999px;
}

/* Optional: dark mode */
@media (prefers-color-scheme: dark) {
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background-color: #9b9b9b; /* Tailwind blue-500 */
  }
}
</style>
