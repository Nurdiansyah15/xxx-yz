<template>
  <div class="bg-gray-100 dark:bg-gray-700 rounded overflow-hidden border-b dark:!border-zinc-500 shadow-sm mb-2 mt-3">
    <div class="grid grid-cols-8">
      <template
        v-for="(t, i) in tabs"
        :key="i"
      >
        <div
          :class="{
            'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold dark:!text-zinc-200 text-sm': isActiveTab(t.path),
            'hover:bg-gray-200 text-zinc-700 dark:text-zinc-200 dark:hover:bg-gray-600': !isActiveTab(t.path),
          }"
          class="border-b py-2 px-4 w-full text-center"
        >
          <nuxt-link
            :to="t.path"
            class="hover:underline flex items-center justify-center text-center h-full w-full text-nowrap"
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

const isActiveTab = (tabPath: string) => {
  if (tabPath === '/master/common') {
    const isOtherTabMatched = tabs.value.some(tab =>
      tab.path !== tabPath && route.path.startsWith(tab.path),
    )
    return !isOtherTabMatched && route.path.startsWith(tabPath)
  }
  return route.path.startsWith(tabPath)
}

const tabs = ref<Tab[]>([
  {
    name: 'Bank',
    path: '/master/common',
  },
  {
    name: 'Currency',
    path: '/master/common/currencies',
  },
  {
    name: 'Workplace',
    path: '/master/common/workplaces',
  },
  {
    name: 'Unit',
    path: '/master/common/units',
  },
  {
    name: 'Term of Payment',
    path: '/master/common/term-payments',
  },
  {
    name: 'Shipping To',
    path: '/master/common/shipping-to',
  },
  {
    name: 'Division',
    path: '/master/common/divisions',
  },
  {
    name: 'Category',
    path: '/master/common/categories',
  },
  {
    name: 'Group',
    path: '/master/common/groups',
  },
  {
    name: 'Sub Group',
    path: '/master/common/sub-groups',
  },
  {
    name: 'Order Type',
    path: '/master/common/order-types',
  },
  {
    name: 'I/O Type',
    path: '/master/common/io-types',
  },
  {
    name: 'Vat',
    path: '/master/common/vats',
  },
  {
    name: 'PPH',
    path: '/master/common/pph',
  },
  {
    name: 'HS Code',
    path: '/master/common/hs-codes',
  },
  {
    name: 'Customer Type',
    path: '/master/common/customer-types',
  },
])
</script>
