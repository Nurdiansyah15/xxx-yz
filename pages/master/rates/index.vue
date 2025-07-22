<template>
  <main>
    <master-tab />

    <page-header
      title="Register Exchange Rate"
      subtitle="Fill all exchange rate information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/rates',
        },
      ]"
    />

    <form-master-exchange-rate
      ref="formRef"
      class="mb-2"
    />

    <page-header
      title="Exchange Rate"
      subtitle="List of exchange rate"
      :actions="[
      ]"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
        >
          <template #content>
            <div class="flex flex-row flex-wrap gap-2">
              <y-date-picker label="Date" />
              <y-input
                type="number"
                label="Search"
                hide-details
              />
              <div class="flex justify-start gap-2">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                >
                  Search
                </v-btn>
                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                >
                  Clear
                </v-btn>
              </div>
            </div>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List Exchange Rates"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="mb-2 border border-zinc-300 h-[40vh]"
              density="comfortable"
              :header-props="{
                class:
                  'bg-primary text-white whitespace-nowrap border border-zinc-30',
              }"
              :row-props="{
                class: 'whitespace-nowrap border-b border-zinc-200',
              }"
              :cell-props="{
                class: 'border-x border-zinc-200 px-2 py-2',
              }"
              sticky
              hover
              :headers="headers"
              :loading="loading"
              :item-value="'id'"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="exchangeRates"
              loading-text="Loading... Please wait"
              :items-length="exchangeRates.length"
              :page="exchangeRateStore.pagination.page"
              :items-per-page="exchangeRateStore.pagination.perPage"
              @update:page="
                (page) => {
                  exchangeRateStore.pagination.page = page;
                  exchangeRateStore.fetchExchangeRates();
                }
              "
              @update:items-per-page="
                (n) => {
                  exchangeRateStore.pagination.perPage = n;
                  exchangeRateStore.pagination.page = 1;
                  exchangeRateStore.fetchExchangeRates();
                }
              "
            >
              <template #[`item.is_active`]="{ item }">
                <div class="text-center">
                  <v-chip
                    density="comfortable"
                    size="small"
                    :color="item.is_active ? 'green' : 'red'"
                    dark
                    small
                  >
                    {{ item.is_active ? "Active" : "Inactive" }}
                  </v-chip>
                </div>
              </template>
              <template #[`item.action`]="{ item }">
                <v-btn
                  prepend-icon="mdi-pencil"
                  size="x-small"
                  color="blue-darken-1"
                  variant="tonal"
                  class="mr-2"
                  :to="`/master/rates/${item.id}/edit`"
                >
                  Edit
                </v-btn>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '@/stores/master/exchange-rate.store'
import type { ExchangeRatePayload } from '~/types'

const exchangeRateStore = useExchangeRateStore()

const { exchangeRates, loading } = storeToRefs(exchangeRateStore)

const headers = [
  { title: 'Date', key: 'date', sortable: false },
  { title: 'Rate', key: 'rate', sortable: false },
  { title: 'Is Active', key: 'is_active', sortable: false },
  { title: 'Action ', key: 'action', sortable: false },
]
const onSave = () => {
  // Replace the following object with actual payload data from your form
  const payload: ExchangeRatePayload = {
    // Example fields, update with real form data
    date: new Date().toISOString().slice(0, 10),
    rate: 1.0,
    is_active: true,
    currency: 'IDR',
  }
  exchangeRateStore.createExchangeRate(payload)
}
// watch(() => pagination.value.page, () => {
//   exchangeRateStore.fetchExchangeRates()
// })

onMounted(() => {
  exchangeRateStore.fetchExchangeRates()
})
</script>
