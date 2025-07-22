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
            <div class="flex flex-row flex-wrap gap-2">
              <dropdown-common-code
                v-model="filter.workplace"
                label="Workplace"
                item-value="id"
                :hide-details="true"
                category-code="WORKPLACE"
              />

              <y-autocomplete
                v-model="filter.status"
                label="Status"
                :items="['Active', 'Inactive']"
                item-title="text"
                item-value="value"
              />
              <div class="flex justify-start gap-2">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                  @click="search"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                  @click="clear"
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
          title="List Warehouses"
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
              :headers="headers"
              :items="warehouses"
              :items-length="warehouses.length"
              :loading="loading"
              :items-per-page="pagination.perPage"
              :page="pagination.page"
              :items-per-page-options="[10, 20, 50, 100]"
              item-value="id"
              loading-text="Loading... Please wait"
              hover
              height="53vh"
              @update:page="
                (page) => {
                  pagination.page = page;
                  getWarehouses();
                }
              "
              @update:items-per-page="
                (n) => {
                  pagination.perPage = n;
                  pagination.page = 1;
                  getWarehouses();
                }
              "
            >
              <template #[`item.is_active`]="{ item }">
                <div class="text-center">
                  <v-chip
                    size="small"
                    density="comfortable"
                    :color="item.is_active ? 'green' : 'red'"
                    dark
                  >
                    {{ item.is_active ? "Active" : "Inactive" }}
                  </v-chip>
                </div>
              </template>
              <template #[`item.useExamReport`]="{ item }">
                <span>{{ item.useEximReport ? "Yes" : "No" }}</span>
              </template>
              <template #[`item.action`]="{ item }">
                <v-btn
                  prepend-icon="mdi-pencil"
                  size="x-small"
                  color="blue-darken-1"
                  variant="tonal"
                  class="mr-2"
                  :to="`/master/warehouses/${item.id}/edit`"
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
import { useWarehouseStore } from '@/stores/master/warehouse.store'

const warehouseStore = useWarehouseStore()
const { warehouses, loading, filter, pagination } = storeToRefs(warehouseStore)
const getWarehouses = () => warehouseStore.fetchWarehouses()

const headers = ref([
  { title: 'Name', key: 'name' },
  { title: 'Workplace', key: 'workplace' },
  { title: 'Use Exam Report', key: 'useExamReport' },
  { title: 'Status', key: 'is_active' },
  { title: 'Action', key: 'action', sortable: false },
])

function search() {
  pagination.value.page = 1
  getWarehouses()
}

function clear() {
  filter.value.workplace = undefined
  filter.value.status = undefined
  filter.value.search = ''
  pagination.value.page = 1
  getWarehouses()
}

onMounted(() => {
  getWarehouses()
})
</script>
