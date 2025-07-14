<template>
  <v-layout>
    <toast-wrapper />

    <v-main>
      <v-app-bar
        color="primary"
        elevation="1"
        scroll-behavior="collapse hide elevate"
        scroll-threshold="1000"
      >
        <!-- <v-app-bar-nav-icon>
          <v-img
            aspect-ratio="1/1"
            cover
            class="rounded"
            src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
          />
        </v-app-bar-nav-icon> -->

        <v-toolbar-title class="!ml-3">
          <v-img
            aspect-ratio="1/1"
            class="rounded-lg float-left ml-[-10px] mr-6"
            :width="50"
            :height="50"
            src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
          />
          <div class="flex flex-col gap-0">
            <p class="text-lg font-semibold">
              {{ setNavbarTitleAndSubtitle.title }}
            </p>
            <span class="text-sm mt-[-2px] p-0">
              {{ setNavbarTitleAndSubtitle.subtitle }}
            </span>
          </div>
        </v-toolbar-title>
        <!-- <v-toolbar-subtitle>Company Profile</v-toolbar-subtitle> -->

        <!-- <template v-if="$vuetify.display.mdAndUp">
          <v-btn
            icon="mdi-magnify"
            variant="text"
          />

          <v-btn
            icon="mdi-filter"
            variant="text"
          />
        </template> -->

        <v-btn
          icon="mdi-theme-light-dark"
          variant="tonal"
          @click="toggleTheme"
        />
      </v-app-bar>

      <v-navigation-drawer
        left
        class="transition delay-75 ease-in-out"
        elevation="0"
        rail
        expand-on-hover
        temporary
        permanent
      >
        <v-list
          density="compact"
          nav
          color="primary"
          :lines="false"
        >
          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->

          <v-list-item
            to="/"
            color="primary"
            class="mt-2"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-gauge
              </v-icon>
            </template>
            <v-list-item-title class="!text-base">
              Dashboard
            </v-list-item-title>
          </v-list-item>

          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->

          <v-list-subheader>
            <h5 class="text-xl font-semibold text-zinc-600 text-center">
              ....
            </h5>
          </v-list-subheader>

          <v-list-item
            to="/master/company"
            color="primary"
            :active="route.path.includes('/master')"
            :exact="false"
            active-class="v-list-item--active"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-database
              </v-icon>
            </template>
            <v-list-item-title class="!text-base">
              Master Data
            </v-list-item-title>
          </v-list-item>

          <v-list-subheader>
            <h5 class="text-xl font-semibold text-zinc-600 text-center">
              ....
            </h5>
          </v-list-subheader>

          <v-list-item
            to="/quotations"
            color="primary"
            :active="route.path.includes('/quotation')"
            :exact="false"
            active-class="v-list-item--active"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-quora
              </v-icon>
            </template>
            <v-list-item-title class="!text-base">
              Quotation
            </v-list-item-title>
          </v-list-item>

          <v-list-item
            to="/sales-orders"
            color="primary"
            :active="route.path.includes('/sales-orders')"
            :exact="false"
            active-class="v-list-item--active"
            class="mt-3"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-cart
              </v-icon>
            </template>
            <v-list-item-title class="!text-base">
              Sales Order
            </v-list-item-title>
          </v-list-item>

          <v-list-item
            to="/purchase-orders"
            color="primary"
            :active="route.path.includes('/purchase-orders')"
            :exact="false"
            active-class="v-list-item--active"
            class="mt-3"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-calculator
              </v-icon>
            </template>
            <v-list-item-title class="!text-base">
              Purchase Order
            </v-list-item-title>
          </v-list-item>

          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->
        </v-list>
      </v-navigation-drawer>

      <v-container
        fluid
        height="90vh"
      >
        <slot />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
const route = useRoute()
const theme = useTheme()

function toggleTheme() {
  const newTheme = theme.global.current.value.dark ? 'light' : 'dark'
  theme.global.name.value = newTheme

  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')

  if (savedTheme === 'dark' || savedTheme === 'light') {
    theme.global.name.value = savedTheme
    document.documentElement.setAttribute('data-theme', savedTheme)
  }
  else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const defaultTheme = prefersDark ? 'dark' : 'light'

    theme.global.name.value = defaultTheme
    document.documentElement.setAttribute('data-theme', defaultTheme)
    localStorage.setItem('theme', defaultTheme)
  }
})

const pathMap = new Map<string, { title: string, subtitle: string }>([
  ['master/company', { title: 'Master Data', subtitle: 'Company Profile' }],
  ['master/users', { title: 'Master Data', subtitle: 'User' }],
  ['master/customers', { title: 'Master Data', subtitle: 'Customer' }],
  ['master/exchange-rates', { title: 'Master Data', subtitle: 'Exchange Rate' }],
  ['master/rates', { title: 'Master Data', subtitle: 'Exchange Rate' }],
  ['master/warehouses', { title: 'Master Data', subtitle: 'Warehouse' }],
  ['master/materials', { title: 'Master Data', subtitle: 'Material' }],
  ['master/products', { title: 'Master Data', subtitle: 'Products' }],
  ['master/common', { title: 'Master Data', subtitle: 'Common • Bank' }],
  ['master/common/banks', { title: 'Master Data', subtitle: 'Common • Bank' }],
  ['master/common/currencies', { title: 'Master Data', subtitle: 'Common • Currency' }],
  ['master/common/workplaces', { title: 'Master Data', subtitle: 'Common • Workplace' }],
  ['master/common/units', { title: 'Master Data', subtitle: 'Common • Unit' }],
  ['master/common/term-payments', { title: 'Master Data', subtitle: 'Common • Term of Payment' }],
  ['master/common/shipping-to', { title: 'Master Data', subtitle: 'Common • Shipping To' }],
  ['master/common/divisions', { title: 'Master Data', subtitle: 'Common • Division' }],
  ['master/common/categories', { title: 'Master Data', subtitle: 'Common • Category' }],
  ['master/common/groups', { title: 'Master Data', subtitle: 'Common • Group' }],
  ['master/common/sub-groups', { title: 'Master Data', subtitle: 'Common • Sub Group' }],
  ['master/common/order-types', { title: 'Master Data', subtitle: 'Common • Order Type' }],
  ['master/common/io-types', { title: 'Master Data', subtitle: 'Common • I/O Type' }],
  ['master/common/vats', { title: 'Master Data', subtitle: 'Common • VAT' }],
  ['master/common/pph', { title: 'Master Data', subtitle: 'Common • PPH' }],
  ['master/common/hs-codes', { title: 'Master Data', subtitle: 'Common • HS Code' }],
  ['master/common/customer-types', { title: 'Master Data', subtitle: 'Common • Customer Type' }],
  ['quotations', { title: 'Sales', subtitle: 'Quotation' }],
  ['sales-orders', { title: 'Sales', subtitle: 'Sales Order' }],
  ['purchase-orders', { title: 'Purchase', subtitle: 'Purchase Order' }],
])

const setNavbarTitleAndSubtitle = computed(() => {
  const currentPath = route.path

  const isCreate = /\/create$/.test(currentPath)
  const isEdit = /\/edit$/.test(currentPath) || /\/\d+\/edit$/.test(currentPath)

  const normalizedPath = currentPath
    .replace(/\/create$/, '')
    .replace(/\/\d+\/edit$/, '')
    .replace(/\/edit$/, '')
    .replace(/\/\d+$/, '')
    .replace(/^\//, '')

  const suffix = isCreate ? ' • Create' : isEdit ? ' • Edit' : ''

  const matched = pathMap.get(normalizedPath)

  if (matched) {
    return {
      title: matched.title,
      subtitle: matched.subtitle + suffix,
    }
  }

  return {
    title: 'Dashboard',
    subtitle: (normalizedPath || 'Dashboard') + suffix,
  }
})
</script>

<style scoped>
.v-list-item--active {
  @apply !bg-blue-800 !text-white;
}
</style>
