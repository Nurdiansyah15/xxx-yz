<template>
  <div>
    <y-table :thead="thead" height="40vh" class="mb-[-10px]">
      <template #tbody>
        <template v-if="payload.sales_order_details.length > 0">
          <tr v-for="(d, i) in payload.sales_order_details" :key="i">
            <td class="whitespace-nowrap">
              {{ i + 1 }}
            </td>
            <td class="whitespace-nowrap">
              {{ d?.quo_detail_id ? "Quotation" : "Product" }}
            </td>
            <td class="whitespace-nowrap">
              <y-input
                v-model="d.so_detail_buyer_style"
                width="200"
                placeholder="Customer Style"
                :hide-details="true"
                class="my-1"
              />
            </td>
            <td class="whitespace-nowrap">
              {{ d.product_code }}
            </td>
            <td class="whitespace-nowrap">
              {{ d.product_name }}
            </td>
            <td width="120">
              <y-autocomplete
                v-model="d.unit_id"
                width="140"
                :items="units"
                item-value="id"
                item-title="name"
                placeholder="Unit"
                :required="true"
                :rules="[required('Unit')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
              <!-- <dropdown-common-code
                v-model="d.unit_id"
                :category-code="'UNIT'"
                placeholder="Unit"
                width="140"
                :required="true"
                :rules="[required('Unit')]"
                :hide-details="true"
                :clearable="false"
                @update:model-value="updateUnit(d.unit_id)"
              /> -->
            </td>
            <td width="140">
              <y-input
                v-model="d.so_detail_print_info"
                width="140"
                placeholder="Print Info"
              />
            </td>
            <td class="whitespace-nowrap">
              {{ d?.product_plastic_type }} ({{ d.so_detail_plastic }})
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_thick"
                width="120"
                placeholder="Thick"
                :required="true"
                :rules="[required('Thick')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :precision="3"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_width"
                width="120"
                placeholder="Width"
                :required="true"
                :rules="[required('Width')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_gusset"
                width="120"
                placeholder="Gusset"
                :required="true"
                :rules="[required('Gusset')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_length"
                width="120"
                placeholder="Length"
                :required="true"
                :rules="[required('Length')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_flap"
                width="120"
                placeholder="Flap"
                :required="true"
                :rules="[required('Flap')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_under_gusset"
                width="120"
                placeholder="Under Gusset"
                :required="true"
                :rules="[required('Under Gusset')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <p>{{ d.product_seal_tape ? "Y" : "N" }}</p>
            </td>
            <td width="120">
              <p>{{ d.product_sheet_double ? "Y" : "N" }}</p>
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_print"
                width="120"
                placeholder="Print"
                :required="true"
                :rules="[required('Print')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td class="whitespace-nowrap">
              {{
                formatNumber(
                  salesStore.countConKG(d, setUnitNameById(d.unit_id))
                )
              }}
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_price_basic"
                width="120"
                placeholder="Basic Price"
                :required="true"
                :rules="[required('Basic Price')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_price_tape"
                width="120"
                placeholder="Price Tape"
                :required="true"
                :rules="[required('Price Tape')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :precision="4"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_price_print"
                width="120"
                placeholder="Price Print"
                :required="true"
                :rules="[required('Price Print')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :precision="4"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_additional_price"
                width="120"
                placeholder="Additional Price"
                :required="true"
                :rules="[required('Additional Price')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :precision="4"
              />
            </td>
            <td width="120">
              <!-- <y-currency
                v-model="d.so_detail_price_basic"
                width="120"
                placeholder="Price Modal"
                :required="true"
                :rules="[required('Price Modal')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :precision="4"
              /> -->
              {{
                formatNumber(
                  salesStore.countPriceModal(d, setUnitNameById(d.unit_id))
                )
              }}
            </td>
            <td width="120">
              {{
                formatNumber(
                  salesStore.countTotalConsumption(
                    d,
                    setUnitNameById(d.unit_id)
                  )
                )
              }}
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_qty"
                width="120"
                placeholder="Qty Order"
                :required="true"
                :rules="[required('Qty Order')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :disabled="!!d.so_detail_id"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_qty_actual"
                width="120"
                placeholder="Qty Actual"
                :required="true"
                :rules="[required('Qty Actual')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
                :disabled="!d.so_detail_id"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_unit_price"
                width="120"
                placeholder="Unit Price"
                :required="true"
                :rules="[required('Unit Price')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>
            <td width="120">
              <y-currency
                v-model="d.so_detail_discount_amount"
                width="120"
                placeholder="Discount"
                :required="true"
                :rules="[required('Discount')]"
                class="my-1"
                :hide-details="true"
                :clearable="false"
              />
            </td>

            <td width="120">
              {{
                formatNumber(
                  salesStore.countSubtotal(d, setUnitNameById(d.unit_id))
                )
              }}
            </td>

            <td class="whitespace-nowrap">
              {{
                formatNumber(
                  salesStore.countTotalPrice(d, setUnitNameById(d.unit_id))
                )
              }}
            </td>
            <td width="120">
              <y-input
                v-model="d.so_detail_remark"
                width="120"
                placeholder="Remark"
                class="my-1"
              />
            </td>
            <td width="150">
              <v-file-input
                v-model="d.so_detail_attachment"
                clearable
                variant="outlined"
                density="compact"
                chips
                width="150"
                class="my-1"
                show-size
                counter
                hide-details
                prepend-icon="mdi-file"
                label="Attachment"
              />
            </td>
            <td class="whitespace-nowrap">
              <div class="flex justify-between gap-3">
                <v-btn
                  icon="mdi-close"
                  density="compact"
                  elevation="0"
                  @click="removeDetail(i)"
                />
                <v-btn
                  icon="mdi-content-copy"
                  density="compact"
                  elevation="0"
                  :disabled="!!d.quo_detail_id"
                  @click="duplicateDetail(i)"
                />
                <v-btn
                  icon="mdi-pencil"
                  density="compact"
                  elevation="0"
                  :disabled="!!d.quo_detail_id"
                  @click="showEditProductModal(i)"
                />
              </div>
            </td>
          </tr>
        </template>
        <template v-else>
          <tr>
            <td colspan="32" class="text-center">No Data.</td>
          </tr>
        </template>
      </template>
    </y-table>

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
import { useProductStore } from "~/stores/master/product.store";
import { useSalesStore } from "~/stores/sales/sales.store";
import type { Product } from "~/types/master/product.types";
import type { Unit } from "~/types/sales/sales.types";

const salesStore = useSalesStore();
const { payload, deletedDetailIds } = storeToRefs(salesStore);
const { required } = useValidationRules();
const editProductModal = ref(false);
const productStore = useProductStore();
const editedIdxProduct = ref(0);

const props = defineProps({
  units: {
    type: Array as PropType<Array<{ id: number; name: string }>>,
    default: () => [],
  },
});

const showEditProductModal = (i: number) => {
  editedIdxProduct.value = i;
  editProductModal.value = true;
};

const dbClick = async (_e: MouseEvent, product: Product) => {
  await productStore.getProductById(product.product_id);
  const i = editedIdxProduct.value;
  const detail = payload.value.sales_order_details[i];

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

const thead = [
  "#",
  "Reference",
  "Customer Style",
  {
    text: "Product Information",
    children: ["Product Code", "Product Name", "Unit"],
  },
  "Print Info",
  "Plastic Masa",
  {
    text: "Spec.",
    children: [
      "Thick",
      "Width",
      "Gusset",
      "Length",
      "Flap",
      "Under Gusset",
      "Tape",
      "Sheet/Double",
      "Print",
    ],
  },
  "Con/KG",
  {
    text: "Consumption/Modal",
    children: [
      "Basic Price/KG",
      "Price Tape",
      "Price Print",
      "Additional Price",
    ],
  },
  "Price Modal",
  "Total  Consumption",
  "Qty Order",
  "Qty Actual",
  "Unit Price",
  "Disc.",
  "Price Sales",
  "Total Price",
  "Remark",
  "Attachment",
  "Action",
];

const removeDetail = (i: number) => {
  if (payload.value.sales_order_details[i]?.so_detail_id) {
    deletedDetailIds.value.push(
      payload.value.sales_order_details[i]?.so_detail_id
    );
  }
  payload.value.sales_order_details.splice(i, 1);

  if (payload.value.sales_order_details.length === 0) {
    payload.value.quo_id = null;
  }
};

const setUnitNameById = (id: number) => {
  return props.units
    .find((d) => d.id === id)
    ?.name?.toLocaleLowerCase() as Unit;
};

const duplicateDetail = (i: number) =>
  payload.value.sales_order_details.splice(i + 1, 0, {
    ...payload.value.sales_order_details[i],
    key: randomString(),
    so_detail_id: null,
  });

watch(
  () => payload.value.sales_order_details,
  (newDetails) => {
    newDetails.forEach((d) => {
      if (
        d.so_detail_qty != null &&
        (d.so_detail_qty_actual == null || d.so_detail_id == null)
      ) {
        d.so_detail_qty_actual = d.so_detail_qty;
      }
    });
  },
  { deep: true }
);
</script>
