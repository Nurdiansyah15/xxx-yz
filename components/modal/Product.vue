<template>
  <v-row>
    <v-col cols="12">
      <y-card
        title="Filter Search"
        class="mb-0"
        :default-show-content="true"
        @show-content-change="showFilterCard = !showFilterCard"
      >
        <template #content>
          <y-row>
            <y-col cols="2">
              <dropdown-common-code
                v-model="params.category_id"
                label="Category"
                category-code="CATEGORY"
                hide-details
                :return-object="false"
              />
            </y-col>
            <!-- <y-col cols="2">
              <y-autocomplete
                label="Type"
                :items="['admin', 'user', 'guest']"
              />
            </y-col> -->
            <y-col cols="2">
              <dropdown-common-code
                v-model="params.group_id"
                label="Group"
                category-code="GROUP"
                hide-details
                :return-object="false"
              />
            </y-col>
            <y-col cols="2">
              <dropdown-common-code
                v-model="params.sub_group_id"
                label="Subgroup"
                category-code="SUBGROUP"
                hide-details
                :return-object="false"
              />
            </y-col>
            <y-col cols="2">
              <dropdown-common-code
                v-model="params.hs_code_id"
                label="HS Code"
                category-code="HSCODE"
                hide-details
                :return-object="false"
              />
            </y-col>
            <!-- <y-col cols="2">
              <dropdown-common-code
                label="Unit"
                category-code="UNIT"
                hide-details
              />
            </y-col>
            <y-col cols="2">
              <dropdown-common-code
                label="Currency"
                category-code="CURRENCY"
                hide-details
              />
            </y-col>
            <y-col cols="2">
              <y-autocomplete
                label="Plastic Type"
                :items="['admin', 'user', 'guest']"
              />
            </y-col>
            <y-col cols="2">
              <y-autocomplete
                label="Status"
                :items="['admin', 'user', 'guest']"
              />
            </y-col> -->
            <!-- <y-col cols="2">
              <y-input label="Product Code" />
            </y-col>
            <y-col cols="2">
              <y-input label="Product Name" />
            </y-col> -->
            <y-col cols="4">
              <y-input v-model="params.search" label="Search" />
            </y-col>
            <y-col cols="4" class="pb-0">
              <div class="flex justify-start gap-2 mb-0">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                  :loading="loading"
                  @click="productStore.getAllProducts"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                  :loading="loading"
                  @click="productStore.clear"
                >
                  Clear
                </v-btn>

                <v-btn
                  v-if="showSelect"
                  color="green-darken-1"
                  prepend-icon="mdi-plus"
                  elevation="0"
                  :loading="loading"
                  :disabled="selected.length === 0"
                  @click="addSelectedProduct"
                >
                  Add Selected
                </v-btn>
              </div>
            </y-col>
          </y-row>
        </template>
      </y-card>
    </v-col>

    <v-col cols="12" class="mt-[-10px]">
      <y-card title="List Products" :show-eye-icon="false">
        <template #content>
          <v-data-table-server
            v-model="selected"
            class="rounded mb-0"
            density="compact"
            sticky
            :header-props="{
              class: 'bg-primary text-white whitespace-nowrap border',
            }"
            :row-props="{
              class: 'whitespace-nowrap',
            }"
            :show-select="showSelect"
            :height="showFilterCard ? '55vh' : '38vh'"
            :headers="headers"
            :items-per-page-options="[10, 20, 50, 100]"
            :items="products.data"
            :items-length="products.meta.total"
            item-value="product_id"
            fixed-header
            :loading="loading"
            @dblclick:row="dbClick"
            @update:page="
              (page) => {
                params.page = page;
                productStore.getAllProducts();
              }
            "
            @update:items-per-page="
              (n) => {
                params.limit = n;
                params.page = 1;
                productStore.getAllProducts();
              }
            "
          >
            <template #[`item.is_product_active`]="{ item }">
              <y-chip :is-active="item.is_product_active" />
            </template>
            <template #[`item.product_double`]="{ item }">
              <y-chip :is-active="item.product_double" :text="['Yes', 'No']" />
            </template>
            <template #[`item.product_zipper`]="{ item }">
              <y-chip :is-active="item.product_zipper" :text="['Yes', 'No']" />
            </template>
            <template #[`item.product_seal_tape`]="{ item }">
              <y-chip
                :is-active="item.product_seal_tape"
                :text="['Yes', 'No']"
              />
            </template>
            <template #[`item.product_price`]="{ item }">
              {{ formatNumber(item.product_price) }}
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useProductStore } from "~/stores/master/product.store";
import type { Product } from "~/types/master/product.types";

const props = defineProps({
  selectedProduct: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
});

const emits = defineEmits(["addSelectedProduct", "dbClick"]);

const showFilterCard = ref(false);
const productStore = useProductStore();
const commonCodeStore = useCommonCodeStore();
const { products, loading, params } = storeToRefs(productStore);
const selected = ref<number[]>([]);

const addSelectedProduct = () => {
  emits("addSelectedProduct", selected.value);
};

const dbClick = (e: MouseEvent, product: { item: Product }) => {
  if (!props.showSelect) {
    // console.log('emits dbClick', product.item)
    emits("dbClick", e, product.item);
  }
};

const headers = ref([
  {
    title: "Category",
    key: "category.common_code_name",
    sortable: false,
  },
  { title: "Type", key: "type.common_code_name", sortable: false },
  { title: "Group", key: "group.common_code_name", sortable: false },
  {
    title: "Subgroup",
    key: "sub_group.common_code_name",
    sortable: false,
  },
  { title: "HS Code", key: "hs_code.common_code_name", sortable: false },
  { title: "Product Code", key: "product_code", sortable: false },
  { title: "Product name", key: "product_name", sortable: false },
  { title: "Description", key: "product_description", sortable: false },
  { title: "Unit", key: "unit.common_code_name", sortable: false },
  {
    title: "Currency",
    key: "currency.common_code_name",
    sortable: false,
  },
  { title: "Basic Price", key: "product_price", sortable: false, align: "end" },
  // { title: 'Basic Type', key: 'product_basic_type', sortable: false },
  {
    title: "Plastic Type",
    key: "plastic_type.common_code_name",
    sortable: false,
  },
  {
    title: "Plastic Type Price",
    key: "product_plastic",
    sortable: false,
  },
  { title: "Tape Price", key: "product_tape_price", sortable: false },
  { title: "Tape", key: "product_seal_tape", sortable: false },
  { title: "Sheet 1/Double", key: "product_double", sortable: false },
  { title: "Zipper", key: "product_zipper", sortable: false },
  { title: "Is Active", key: "is_product_active", sortable: false },
]);

onMounted(async () => {
  await productStore.clearParams();
  await nextTick();

  const categories = await commonCodeStore.getCommonCodeByCodeName(
    "Product",
    "CATEGORY"
  );
  params.value.category_id = categories[0]?.common_code_id || null;
  await productStore.getAllProducts();
  selected.value = props.selectedProduct;
});
</script>
