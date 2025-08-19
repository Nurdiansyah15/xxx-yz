<template>
  <main>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  :items="['Global', 'Order']"
                  label="Search Type"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="['Order Date', 'Delivery Date']"
                  label="Date Type"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker label="End Date" />
              </y-col>
              <y-col cols="4">
                <y-input
                  v-model="params.search"
                  label="Search"
                  :hide-details="true"
                />
              </y-col>
              <y-col
                cols="4"
                class="mb-0"
              >
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="materialStore.getAll"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="materialStore.clear"
                  >
                    Clear
                  </v-btn>

                  <v-btn
                    color="green-darken-2"
                    prepend-icon="mdi-plus"
                    elevation="0"
                    :loading="loading"
                    :disabled="selected.length === 0"
                    @click="addSelected"
                  >
                    Add Select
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
          title="List of Global Need"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              v-model="selected"
              class="rounded"
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              fixed-header
              hover
              :loading="loading"
              :height="showFilterCard ? '37vh' : '54vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="materials.data"
              :items-length="materials.data.length"
              :show-select="showSelect"
              item-value="item_id"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page
                  materialStore.getAll()
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n
                  params.page = 1
                  materialStore.getAll()
                }
              "
            >
              <template #[`item.is_item_active`]="{ item }">
                <div class="text-center">
                  <v-chip
                    density="compact"
                    size="small"
                    :color="item.is_item_active ? 'green' : 'red'"
                    dark
                    small
                  >
                    {{ item.is_item_active ? "Active" : "Inactive" }}
                  </v-chip>
                </div>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useMaterialStore } from '~/stores/master/material.store'
import type { Material } from '~/types/master/material.types'

const props = defineProps({
  selectedNeeds: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
})

const emits = defineEmits(['addSelected', 'dbClick'])
const showFilterCard = ref(true)
const materialStore = useMaterialStore()
const { materials, params, loading } = storeToRefs(materialStore)
const selected = ref<number[]>([])
const handleFilterShowContentChange = (v: boolean) => showFilterCard.value = v

const dbClick = (e: MouseEvent, material: { item: Material }) => {
  if (!props.showSelect) {
    // console.log('emits dbClick', material.item)
    emits('dbClick', e, material.item)
  }
}

const headers = ref([
  { title: 'Order Date', key: 'category.common_code_name', sortable: false },
  { title: 'Delivery Date', key: 'type.common_code_name', sortable: false },
  { title: 'Customer PO. No.', key: 'group.common_code_name', sortable: false },
  { title: 'Qty Order', key: 'sub_group.common_code_name', sortable: false },
  { title: 'Material', sortable: false, align: 'center', children:
    [
      { title: 'Item Code', key: 'item_code', sortable: false },
      { title: 'Item Name', key: 'item_name', sortable: false },
      { title: 'Unit', key: 'product_unit', sortable: false },
    ],
  },
])

const addSelected = () => {
  // console.log('selectedNeeds', selected.value)
  emits('addSelected', selected.value)
}

onMounted(async () => {
  selected.value = props.selectedNeeds

  await materialStore.clear()
})
</script>
