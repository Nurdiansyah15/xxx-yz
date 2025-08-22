<template>
  <div>
    <y-table :thead="thead" height="40vh" class="mb-[-10px]">
      <template #tbody>
        <template v-if="payload.quotation_details.length > 0">
          <template v-for="(d, i) in payload.quotation_details" :key="d.key">
            <tr>
              <td class="whitespace-nowrap">
                {{ i + 1 }}
              </td>
              <td width="200">
                <y-input
                  v-model="d.quo_detail_buyer_style"
                  width="200"
                  placeholder="Buyer Style"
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
              <td width="140">
                <!-- <dropdown-common-code
                v-model="d.unit_id"
                category-code="UNIT"
                placeholder="Unit"
                :required="true"
                :rules="[required('Unit')]"
                width="140"
                class="my-1"
                :return-object="false"
                :hide-details="true"
              /> -->
                <y-autocomplete
                  v-model="d.unit_id"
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
              </td>
              <td class="whitespace-nowrap">
                <y-input
                  v-model="d.quo_detail_print_info"
                  width="140"
                  placeholder="Print Info"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td class="whitespace-nowrap">
                {{ d.product_plastic_type }} ({{ d.quo_detail_plastic }})
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_thick"
                  width="130"
                  placeholder="Thick"
                  :required="true"
                  :rules="[required('Thick')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_width"
                  width="130"
                  placeholder="Width"
                  :required="true"
                  :rules="[required('Width')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_gusset"
                  width="130"
                  placeholder="Gusset"
                  :required="true"
                  :rules="[required('Gusset')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_length"
                  width="130"
                  placeholder="Length"
                  :required="true"
                  :rules="[required('Length')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_flap"
                  width="130"
                  placeholder="Flap"
                  :required="true"
                  :rules="[required('Flap')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_under_gusset"
                  width="130"
                  placeholder="Under Gusset"
                  :required="true"
                  :rules="[required('Under Gusset')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <p>{{ d.product_seal_tape ? "Y" : "N" }}</p>
              </td>
              <td width="130">
                <p>{{ d.product_sheet_double ? "Y" : "N" }}</p>
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_print"
                  width="130"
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
                    quoStore.countConKG(d, setUnitNameById(d.unit_id) as Unit)
                  )
                }}
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_price_basic"
                  width="130"
                  placeholder="Basic Price"
                  :required="true"
                  :rules="[required('Basic Price')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_price_tape"
                  width="130"
                  placeholder="Tape Price"
                  :required="true"
                  :rules="[required('Tape Price')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :precision="4"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_price_print"
                  width="130"
                  placeholder="Print Price"
                  :required="true"
                  :rules="[required('Print Price')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :precision="4"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_additional_price"
                  width="130"
                  placeholder="Add. Price"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :precision="4"
                />
              </td>
              <td class="whitespace-nowrap">
                <p>
                  {{
                    formatNumber(
                      quoStore.countPriceModal(
                        d,
                        setUnitNameById(d.unit_id) as Unit
                      )
                    )
                  }}
                </p>
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_margin_percent"
                  width="130"
                  placeholder="Margin"
                  :required="true"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :min="0"
                  :max="130"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_unit_price"
                  width="130"
                  placeholder="Unit Price"
                  :required="true"
                  :rules="[required('Unit Price')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_discount_amount"
                  width="130"
                  placeholder="Discount"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                  :max="quoStore.countTotalPrice(d, setUnitNameById(d.unit_id) as Unit)"
                />
              </td>
              <td class="whitespace-nowrap">
                <p>
                  {{
                    formatNumber(
                      quoStore.countSubtotal(
                        d,
                        setUnitNameById(d.unit_id) as Unit
                      )
                    )
                  }}
                </p>
              </td>
              <td width="130">
                <y-currency
                  v-model="d.quo_detail_qty"
                  width="130"
                  placeholder="Qty"
                  :required="true"
                  :rules="[required('Qty')]"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
                />
              </td>
              <td class="whitespace-nowrap">
                <p>
                  {{
                    formatNumber(
                      quoStore.countTotalPrice(
                        d,
                        setUnitNameById(d.unit_id) as Unit
                      )
                    )
                  }}
                </p>
              </td>
              <td width="130">
                <y-input
                  v-model="d.quo_detail_remark"
                  width="130"
                  placeholder="Remark"
                  class="my-1"
                  :hide-details="true"
                  :clearable="false"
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
                    @click="duplicateDetail(i)"
                  />
                  <v-btn
                    icon="mdi-pencil"
                    density="compact"
                    elevation="0"
                    @click="showEditProductModal(i)"
                  />
                </div>
              </td>
            </tr>
          </template>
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
import { useCommonCodeStore } from "~/stores/master/common-code.store";
// import { useProductStore } from '~/stores/master/product.store'
import { useQuotationStore } from "~/stores/sales/quotation.store";
import type { Product } from "~/types/master/product.types";
import type { Unit } from "~/types/sales/sales.types";

const commonCodeStore = useCommonCodeStore();
const quoStore = useQuotationStore();
const { payload } = storeToRefs(quoStore);
const { required } = useValidationRules();
const units = ref<Array<{ id: number; name: string }>>([]);
const editProductModal = ref(false);
// const productStore = useProductStore()
const editedIdProduct = ref(0);

const thead = [
  "#",
  "Buyer Style",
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
  "Margin",
  "Unit Price",
  "Disc.",
  "Price Sales",
  "Qty",
  "Total Price",
  "Remark",
  "Action",
];

const showEditProductModal = (i: number) => {
  editedIdProduct.value = i;
  editProductModal.value = true;
};

const dbClick = (_e: MouseEvent, product: Product) => {
  // await productStore.getProductById(product.product_id)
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
  // const resCurrencies = await commonCodeStore.getCommonCodeByName('CURRENCY')

  await nextTick();

  // currencies.value = resCurrencies.map(d => ({ id: d.common_code_id, name: d.common_code_name }))
  units.value = resUnits.map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
});
</script>
