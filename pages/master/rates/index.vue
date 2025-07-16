<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Exchange Rate List"
      subtitle="List of rates"
      type="list"
      create-page="/master/rates/create"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="false"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-date-picker label="Date" />
              </y-col>
              <y-col cols="2">
                <y-input
                  type="number"
                  label="Search"
                />
              </y-col>
              <y-col cols="4">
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
              </y-col>
            </y-row>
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
              class="mb-2 border border-zinc-300"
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
              height="53vh"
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
                  :to="`/master/customers/${item.id}/edit`"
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

const exchangeRateStore = useExchangeRateStore()

const { exchangeRates, loading } = storeToRefs(exchangeRateStore)

const headers = [
  { title: 'Date', key: 'date', sortable: false },
  { title: 'Rate', key: 'rate', sortable: false },
  { title: 'Is Active', key: 'is_active', sortable: false },
  { title: 'Action ', key: 'action', sortable: false },
]

// watch(() => pagination.value.page, () => {
//   exchangeRateStore.fetchExchangeRates()
// })

onMounted(() => {
  exchangeRateStore.fetchExchangeRates()
})
</script>
