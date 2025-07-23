<template>
  <main>
    <master-tab />

    <page-header
      title="Warehouses"
      subtitle="List of warehouses"
      :actions="[
        {
          icon: 'mdi-plus',
          label: 'Create',
          color: 'primary',
          to: '/master/warehouses/create',
        },
      ]"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.work_place_id"
                  label="Workplace"
                  item-value="id"
                  :hide-details="true"
                  category-code="WORKPLACE"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="params.search"
                  label="Search"
                />
              </y-col>
              <y-col cols="4">
                <div class="flex justify-start gap-2">
                  <y-radio
                    v-model="params.is_warehouse_exim_report"
                    label="Exim Report"
                    class="mx-2"
                  />
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="warehouseStore.getAll"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="warehouseStore.clear"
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
          title="List Warehouses"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="border border-zinc-300"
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
              height="47vh"
              :headers="headers"
              fixed-header
              :items="warehouses.data"
              :items-length="warehouses.meta.total"
              :loading="loading"
              :items-per-page="params.per_page"
              :page="params.current_page"
              :items-per-page-options="[10, 20, 50, 100]"
              item-value="warehouse_id"
              loading-text="Loading... Please wait"
              hover
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.current_page = page
                  warehouseStore.getAll()
                }
              "
              @update:items-per-page="
                (n) => {
                  params.per_page = n
                  params.current_page = 1
                  warehouseStore.getAll()
                }
              "
            >
              <template #[`item.is_warehouse_active`]="{ item }">
                <y-chip :is-active="item.is_warehouse_active" />
              </template>
              <template #[`item.is_warehouse_exim_report`]="{ item }">
                <y-chip
                  :is-active="item.is_warehouse_exim_report"
                  :text="['Yes', 'No']"
                />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from '@/stores/master/warehouse.store'
import type { DbClick } from '~/types/ui/dbclick.types'

const warehouseStore = useWarehouseStore()
const { warehouses, params, loading } = storeToRefs(warehouseStore)
const headers = ref([
  { title: 'Name', key: 'warehouse_name' },
  { title: 'Workplace', key: 'work_place.workplace_name' },
  { title: 'Use Exim Report', key: 'is_warehouse_exim_report' },
  { title: 'Is Active', key: 'is_warehouse_active' },
  // { title: 'Status', key: 'is_warehouse_active' },
  // { title: 'Action', key: 'action', sortable: false },
])

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.warehouse_id) {
    navigateTo(`/master/warehouses/${row.item.warehouse_id}/edit`)
  }
}

onMounted(async () => {
  await warehouseStore.clear()
})
</script>
