<template>
  <main>
    <master-tab />
    <!-- <y-row>
      <y-col cols="6"></y-col>
        <y-col cols="6"></y-col>
    </y-row> -->
    <access-control
      :roles="['super_admin']"
      :permission="{ module: 'master', action: 'create' }"
    >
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
    </access-control>

    <access-control>
      <page-header
        title="Exchange Rate"
        subtitle="List of exchange rate"
        :actions="[]"
      />

      <v-row>
        <v-col cols="12">
          <y-card
            title="Filter Search"
            class="mt-2"
          >
            <template #content>
              <div class="flex flex-row flex-wrap gap-2">
                <dropdown-common-code
                  v-model="filter.currency_id"
                  label="Currency"
                  category-code="CURRENCY"
                  item-value="id"
                  item-title="name"
                  :return-object="false"
                />
                <y-date-picker
                  v-model="filter.exchange_rate_date"
                  label="Date"
                />

                <y-input
                  v-model="filter.exchange_rate_exch"
                  label="Search"
                />
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="onSearch"
                  >
                    Search
                  </v-btn>
                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="onClearFilter"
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
                class="mb-2 border-none"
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
                <!-- <template #[`item.isActive`]="{item}">
                <div class="text-center">
                  <v-chip
                    density="comfortable"
                    size="small"
                    :color="item.isActive ? 'green' : 'red'"
                    dark
                    small>
                    {{ item.isActive ? "Active" : "Inactive" }}
                  </v-chip>
                </div>
              </template> -->
                <template #[`item.action`]="{ item }">
                  <div class="flex items-center justify-center gap-2">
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
                    <button-delete-icon
                      title="Delete Common Code"
                      :description="`Do you want to delete this exchange rate ?`"
                      @confirm-delete="onDelete(item.id)"
                    />
                  </div>
                </template>
              </v-data-table-server>
            </template>
          </y-card>
        </v-col>
      </v-row>
    </access-control>
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '@/stores/master/exchange-rate.store'

const exchangeRateStore = useExchangeRateStore()

const { exchangeRates, loading, filter } = storeToRefs(exchangeRateStore)

const headers = [
  { title: 'Currency', key: 'currency.name', sortable: false },
  { title: 'Date', key: 'date', sortable: false },
  { title: 'Rate', key: 'rate', sortable: false },

  // {title: "Is Active", key: "isActive", sortable: false},
  { title: 'Action ', key: 'action', sortable: false },
]
const formRef = ref()

const onSave = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  const formData = formRef.value.getFormData()
  await exchangeRateStore.createExchangeRate(formData)
  await formRef.value.resetForm()
}
onMounted(() => {
  exchangeRateStore.fetchExchangeRates()
})
const onSearch = () => {
  exchangeRateStore.pagination.page = 1
  exchangeRateStore.fetchExchangeRates()
}
const onClearFilter = () => {
  filter.value.currency_id = undefined
  filter.value.search = undefined
  filter.value.exchange_rate_exch = undefined
  exchangeRateStore.fetchExchangeRates()
}
const onDelete = async (number: number) => {
  await exchangeRateStore.deleteExchangeRate(number)
}
</script>
