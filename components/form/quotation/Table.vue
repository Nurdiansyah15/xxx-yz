<template>
  <div class="overflow-x-auto">
    <v-data-table
      :headers="headers"
      :items="payload.quotation_details"
      item-value="key"
      :header-props="{
        class: 'bg-primary !whitespace-nowrap text-zinc-100',
      }"
      :row-props="{
        class: 'whitespace-nowrap',
      }"
      hide-default-footer
      class="rounded"
      density="compact"
      fixed-header
      height="40vh"
    >
      <template #item.index="{ index }">
        {{ index + 1 }}
      </template>

      <template #item.quo_detail_buyer_style="{ item }">
        <y-input
          v-model="item.quo_detail_buyer_style"
          width="200"
          placeholder="Customer Style"
          :hide-details="true"
          class="my-1"
        />
      </template>

      <template #item.product_code="{ item }">
        {{ item.product_code }}
      </template>

      <template #item.product_name="{ item }">
        {{ item.product_name }}
      </template>

      <template #item.unit_id="{ item }">
        <y-autocomplete
          v-model="item.unit_id"
          :items="units"
          item-value="id"
          item-title="name"
          placeholder="Unit"
          :required="true"
          :rules="[required('Unit')]"
          width="140"
          class="my-1"
          :hide-details="true"
          :clearable="false"
        />
      </template>

      <template #item.quo_detail_print_info="{ item }">
        <y-input
          v-model="item.quo_detail_print_info"
          width="140"
          placeholder="Print Info"
          class="my-1"
          :hide-details="true"
          :clearable="false"
        />
      </template>

      <template #item.product_plastic_type="{ item }">
        {{ item.product_plastic_type }} ({{ item.quo_detail_plastic }})
      </template>

      <template #item.quo_detail_thick="{ item }">
        <y-currency
          v-model="item.quo_detail_thick"
          width="130"
          placeholder="Thick"
          :required="true"
          :rules="[required('Thick')]"
          class="my-1"
          :hide-details="true"
          :precision="3"
        />
      </template>
      <template #item.quo_detail_width="{ item }">
        <y-currency
          v-model="item.quo_detail_width"
          width="130"
          placeholder="Width"
          :required="true"
          :rules="[required('Width')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_gusset="{ item }">
        <y-currency
          v-model="item.quo_detail_gusset"
          width="130"
          placeholder="Gusset"
          :required="true"
          :rules="[required('Gusset')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_length="{ item }">
        <y-currency
          v-model="item.quo_detail_length"
          width="130"
          placeholder="Length"
          :required="true"
          :rules="[required('Length')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_flap="{ item }">
        <y-currency
          v-model="item.quo_detail_flap"
          width="130"
          placeholder="Flap"
          :required="true"
          :rules="[required('Flap')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_under_gusset="{ item }">
        <y-currency
          v-model="item.quo_detail_under_gusset"
          width="130"
          placeholder="Under Gusset"
          :required="true"
          :rules="[required('Under Gusset')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.product_seal_tape="{ item }">
        <y-chip :is-active="item.product_seal_tape" :text="['Yes', 'No']" />
      </template>

      <template #item.product_sheet_double="{ item }">
        <y-chip :is-active="item.product_sheet_double" :text="['Yes', 'No']" />
      </template>

      <template #item.quo_detail_print="{ item }">
        <y-currency
          v-model="item.quo_detail_print"
          width="130"
          placeholder="Print"
          :required="true"
          :rules="[required('Print')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.con_kg="{ item }">
        {{
          formatNumber(
            quoStore.countConKG(item, setUnitNameById(item.unit_id) as Unit)
          )
        }}
      </template>

      <template #item.quo_detail_price_basic="{ item }">
        <y-currency
          v-model="item.quo_detail_price_basic"
          width="130"
          placeholder="Basic Price"
          :required="true"
          :rules="[required('Basic Price')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_price_tape="{ item }">
        <y-currency
          v-model="item.quo_detail_price_tape"
          width="130"
          placeholder="Tape Price"
          :required="true"
          :rules="[required('Tape Price')]"
          class="my-1"
          :hide-details="true"
          :precision="4"
        />
      </template>

      <template #item.quo_detail_price_print="{ item }">
        <y-currency
          v-model="item.quo_detail_price_print"
          width="130"
          placeholder="Print Price"
          :required="true"
          :rules="[required('Print Price')]"
          class="my-1"
          :hide-details="true"
          :precision="4"
        />
      </template>

      <template #item.quo_detail_additional_price="{ item }">
        <y-currency
          v-model="item.quo_detail_additional_price"
          width="130"
          placeholder="Add. Price"
          class="my-1"
          :hide-details="true"
          :precision="4"
        />
      </template>

      <template #item.price_modal="{ item }">
        {{
          formatNumber(
            quoStore.countPriceModal(
              item,
              setUnitNameById(item.unit_id) as Unit
            )
          )
        }}
      </template>

      <template #item.quo_detail_margin_percent="{ item }">
        <y-currency
          v-model="item.quo_detail_margin_percent"
          width="130"
          placeholder="Margin"
          :required="true"
          class="my-1"
          :hide-details="true"
          :min="0"
          :max="130"
        />
      </template>

      <template #item.quo_detail_unit_price="{ item }">
        <y-currency
          v-model="item.quo_detail_unit_price"
          width="130"
          placeholder="Unit Price"
          :required="true"
          :rules="[required('Unit Price')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.quo_detail_discount_amount="{ item }">
        <y-currency
          v-model="item.quo_detail_discount_amount"
          width="130"
          placeholder="Discount"
          class="my-1"
          :hide-details="true"
          :max="quoStore.countTotalPrice(item, setUnitNameById(item.unit_id) as Unit)"
        />
      </template>

      <template #item.price_sales="{ item }">
        {{
          formatNumber(
            quoStore.countSubtotal(item, setUnitNameById(item.unit_id) as Unit)
          )
        }}
      </template>

      <template #item.quo_detail_qty="{ item }">
        <y-currency
          v-model="item.quo_detail_qty"
          width="130"
          placeholder="Qty"
          :required="true"
          :rules="[required('Qty')]"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.total_price="{ item }">
        {{
          formatNumber(
            quoStore.countTotalPrice(
              item,
              setUnitNameById(item.unit_id) as Unit
            )
          )
        }}
      </template>

      <template #item.quo_detail_remark="{ item }">
        <y-input
          v-model="item.quo_detail_remark"
          width="130"
          placeholder="Remark"
          class="my-1"
          :hide-details="true"
        />
      </template>

      <template #item.action="{ index }">
        <div class="flex justify-between gap-3">
          <v-btn
            icon="mdi-close"
            density="compact"
            elevation="0"
            @click="removeDetail(index)"
          />
          <v-btn
            icon="mdi-content-copy"
            density="compact"
            elevation="0"
            @click="duplicateDetail(index)"
          />
          <v-btn
            icon="mdi-pencil"
            density="compact"
            elevation="0"
            @click="showEditProductModal(index)"
          />
        </div>
      </template>

      <template #no-data>
        <div class="text-center py-4">No Data.</div>
      </template>
    </v-data-table>

    <!-- Modal tetap sama -->
    <y-modal
      :show-modal="editProductModal"
      title="Product List"
      icon="mdi-package"
      @close-modal="editProductModal = false"
    >
      <template #content>
        <modal-product :show-select="false" @db-click="dbClick" />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useQuotationStore } from "~/stores/order/quotation.store";
import type { Product } from "~/types/master/product.types";
import type { Unit } from "~/types/order/sales.types";

const commonCodeStore = useCommonCodeStore();
const quoStore = useQuotationStore();
const { payload } = storeToRefs(quoStore);
const { required } = useValidationRules();
const units = ref<Array<{ id: number; name: string }>>([]);
const editProductModal = ref(false);
const editedIdProduct = ref(0);

// mapping headers untuk v-data-table
const headers = [
  { title: "#", key: "index" },
  { title: "Customer Style", key: "quo_detail_buyer_style" },
  {
    title: "Product Information",
    align: "center",
    children: [
      { title: "Product Code", key: "product_code" },
      { title: "Product Name", key: "product_name" },
      { title: "Unit", key: "unit_id" },
    ],
  },
  { title: "Print Info", key: "quo_detail_print_info" },
  { title: "Plastic Masa", key: "product_plastic_type" },
  {
    title: "Specification",
    align: "center",
    children: [
      { title: "Thick", key: "quo_detail_thick" },
      { title: "Width", key: "quo_detail_width" },
      { title: "Gusset", key: "quo_detail_gusset" },
      { title: "Length", key: "quo_detail_length" },
      { title: "Flap", key: "quo_detail_flap" },
      { title: "Under Gusset", key: "quo_detail_under_gusset" },
      { title: "Tape", key: "product_seal_tape" },
      { title: "Sheet/Double", key: "product_sheet_double" },
      { title: "Print", key: "quo_detail_print" },
    ],
  },
  { title: "Con/KG", key: "con_kg" },
  {
    title: "Consumption/Modal",
    align: "center",
    children: [
      { title: "Basic Price/KG", key: "quo_detail_price_basic" },
      { title: "Price Tape", key: "quo_detail_price_tape" },
      { title: "Price Print", key: "quo_detail_price_print" },
      { title: "Additional Price", key: "quo_detail_additional_price" },
    ],
  },
  { title: "Price Modal", key: "price_modal" },
  { title: "Margin", key: "quo_detail_margin_percent" },
  { title: "Unit Price", key: "quo_detail_unit_price" },
  { title: "Disc.", key: "quo_detail_discount_amount" },
  { title: "Price Sales", key: "price_sales" },
  { title: "Qty", key: "quo_detail_qty" },
  { title: "Total Price", key: "total_price" },
  { title: "Remark", key: "quo_detail_remark" },
  { title: "Action", key: "action", sortable: false },
];

const showEditProductModal = (i: number) => {
  editedIdProduct.value = i;
  editProductModal.value = true;
};

const dbClick = (_e: MouseEvent, product: Product) => {
  const i = editedIdProduct.value;
  const detail = payload.value.quotation_details[i];

  if (product.product_id === detail.product_id) return;

  detail.product_id = product.product_id;
  detail.product_code = product.product_code;
  detail.product_name = product.product_name;
  detail.product_plastic_type = product?.plastic_type?.common_code_name;
  detail.product_seal_tape = product.product_seal_tape;
  detail.product_sheet_double = product.product_double;
  detail.product_unit = product?.unit?.common_code_name;

  editProductModal.value = false;
};

const removeDetail = (i: number) => {
  payload.value.quotation_details.splice(i, 1);
};

const duplicateDetail = (i: number) =>
  payload.value.quotation_details.splice(i + 1, 0, {
    ...payload.value.quotation_details[i],
    key: randomString(),
    quo_detail_id: null,
  });

const setUnitNameById = (id: number) => {
  // if (!id) return 'pcs'

  return units.value.find((d) => d.id === id)?.name.toLocaleLowerCase();
};

onMounted(async () => {
  const resUnits = await commonCodeStore.getCommonCodeByName("UNIT");
  units.value = resUnits.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
});
</script>
