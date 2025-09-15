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
                <dropdown-common-code
                  v-model="params.category_id"
                  :return-object="false"
                  category-code="CATEGORY"
                  label="Category"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="selectedSourceType"
                  category-code="SOURCETYPE"
                  :item-value="'id'"
                  :item-title="'name'"
                  :return-object="false"
                  @update-id="selectedSourceTypeId = $event"
                  label="Minimum Stock"
                  :disabled="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.group_id"
                  :return-object="false"
                  :category-code="'GROUP'"
                  label="Group"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.sub_group_id"
                  :return-object="false"
                  :category-code="'SUBGROUP'"
                  label="Subgroup"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.hs_code_id"
                  :return-object="false"
                  :category-code="'HSCODE'"
                  label="HS Code"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.search"
                  label="Search"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="4" class="mb-0">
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
                    @click="addSelectedMaterial"
                  >
                    Add Select
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card title="List Materials" :show-eye-icon="false">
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
                  params.page = page;
                  materialStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  materialStore.getAll();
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
              <template #[`item.item_minimum`]="{ item }">
                {{ formatNumber(item.item_minimum) }}
              </template>
              <!-- <template #[`item.item_wh`]="{ item }">
                {{ formatNumber(item?.item_wh || 0) }}
              </template>
              <template #[`item.item_balance`]="{ item }">
                {{ formatNumber(item?.item_balance || 0) }}
              </template> -->
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useMaterialStore } from "~/stores/master/material.store";
import type { Material } from "~/types/master/material.types";

const props = defineProps({
  selectedMaterial: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
});

const emits = defineEmits(["addSelectedMaterial", "dbClick"]);
const showFilterCard = ref(true);
const materialStore = useMaterialStore();
const { materials, params, loading } = storeToRefs(materialStore);
const selected = ref<number[]>([]);
const selectedSourceType = ref("Manual");
const selectedSourceTypeId = ref<number | null>(null);

const dbClick = (e: MouseEvent, material: { item: Material }) => {
  if (!props.showSelect) {
    // console.log('emits dbClick', material.item)
    emits("dbClick", e, material.item);
  }
};
const addSelectedMaterial = () => {
  // console.log('selectedMaterial', selected.value)
  emits("addSelectedMaterial", selected.value);
};

const headers = ref([
  {
    title: "Material",
    sortable: false,
    align: "center",
    children: [
      { title: "Item Code", key: "item_code", sortable: false },
      { title: "Item Name", key: "item_name", sortable: false },
      { title: "Unit", key: "purchase_unit.common_code_name", sortable: false },
    ],
  },
  { title: "Min. Stock", key: "item_minimum", sortable: false, align: "end" },
  { title: "WH. Stock", key: "item_wh", sortable: false, align: "end" },
  {
    title: "Balance Stock",
    key: "item_balance",
    sortable: false,
    align: "end",
  },
  // { title: 'Category', key: 'category.common_code_name', sortable: false },
  // { title: 'Type', key: 'type.common_code_name', sortable: false },
  // { title: 'Group', key: 'group.common_code_name', sortable: false },
  // { title: 'Subgroup', key: 'sub_group.common_code_name', sortable: false },
  // { title: 'HS Code', key: 'hs_code.common_code_name', sortable: false },
  // { title: 'Item Code', key: 'item_code', sortable: false },
  // { title: 'Item name', key: 'item_name', sortable: false },
  // { title: 'Description', key: 'item_description', sortable: false },
  // { title: 'Color', key: 'item_color', sortable: false },
  // { title: 'Maker', key: 'maker.customer_name', sortable: false },
  // { title: 'Purchase Unit', key: 'purchase_unit.common_code_name', sortable: false },
  // { title: 'Inventory Unit', key: 'inventory_unit.common_code_name', sortable: false },
  // { title: 'Conversion Unit', key: 'convert_unit.common_code_name', sortable: false },
  // { title: 'Conversion Qty', key: 'item_convert_qty', sortable: false },
  // { title: 'Price Buy', key: 'item_price_buy', sortable: false },
  // { title: 'Price Sales', key: 'item_price_sales', sortable: false },
  // { title: 'Currency', key: 'currency.common_code_name', sortable: false },
  // { title: 'Is Active', key: 'is_item_active', sortable: false },
]);

const handleFilterShowContentChange = (value: boolean) => {
  showFilterCard.value = value;
};

onMounted(async () => {
  selected.value = props.selectedMaterial;

  await materialStore.clear();
});
</script>
