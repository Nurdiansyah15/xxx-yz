<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Purchase Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Purchase Information
                </p>
                <y-input
                  v-model="payload.purchase_order_no"
                  label="Purchase No."
                  :disabled="true"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="payload.purchase_order_date"
                  label="Purchase Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Purchase Date')]"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="payload.purchase_order_delivery_date"
                  label="Delivery Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Delivery Date')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.type_id"
                  category-code="PURCHASETYPE"
                  label="PO Type"
                  :rules="[required('PO Type')]"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Supplier Information
                </p>
                <infinite-autocomplete
                  v-model="payload.supplier_id"
                  endpoint="/api/v1/master/customers?customer_type=Supplier"
                  label="Supplier"
                  :required="true"
                  item-title="customer_name"
                  item-value="customer_id"
                  :return-object="false"
                  :rules="[required('Supplier')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.shipping_id"
                  category-code="SHIPPINGTO"
                  label="Delivery To"
                  :rules="[required('Delivery To')]"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  class="mt-6"
                  :rules="[required('Workplace')]"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Currency Information
                </p>
                <dropdown-common-code
                  v-model="payload.currency_id"
                  category-code="CURRENCY"
                  label="Currency"
                  :return-object="false"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <!-- <y-autocomplete
                  v-model="payload.purchase_order_exchange_rate_id"
                  label="Exchange Rate"
                  :items="exchangeRates"
                  :required="true"
                  class="mt-6"
                  item-title="rate"
                  item-value="id"
                /> -->
                <y-currency
                  v-model="payload.purchase_order_exchange_rate"
                  label="Exchange Rate"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Exchange Rate')]"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <!-- <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Payment Terms Information
                </p> -->
                <dropdown-common-code
                  v-model="payload.payment_term_id"
                  category-code="TERMOFPAYMENT"
                  label="Payment Term"
                  :rules="[required('Payment Terms')]"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <dropdown-common-code
                  v-model="payload.pph_id"
                  category-code="PPH"
                  label="PPH"
                  :return-object="false"
                  :rules="[required('PPH')]"
                />
              </y-col>
              <y-col cols="2" class="pr-2 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  VAT Information
                </p>

                <y-radio
                  v-model="payload.is_purchase_order_use_vat"
                  :options="vatOptions"
                  :required="true"
                  label="Use VAT"
                  class="mt-3"
                  :rules="[required('VAT')]"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
      <y-scrollable class="mt-[-5px]" max-height="440px">
        <v-col cols="12">
          <y-card title="Product Information" class="mt-[-10px]">
            <template #content>
              <y-row>
                <y-col cols="12">
                  <div
                    class="flex justify-between text-zinc-700 dark:text-zinc-300"
                  >
                    <p>Reference Data</p>
                    <div class="flex justify-end gap-3">
                      <v-btn
                        prepend-icon="mdi-air-purifier"
                        density="compact"
                        :color="
                          theme.global.current.value.dark
                            ? 'grey-darken-2'
                            : 'grey-lighten-2'
                        "
                        elevation="0"
                        @click="purchaseRequestModal = true"
                      >
                        Purchase Request
                      </v-btn>

                      <v-btn
                        prepend-icon="mdi-basket"
                        density="compact"
                        :color="
                          theme.global.current.value.dark
                            ? 'grey-darken-2'
                            : 'grey-lighten-2'
                        "
                        elevation="0"
                        :disabled="
                          !!payload.purchase_order_details[0]?.req_detail_id
                        "
                        @click="materialModal = true"
                      >
                        Add Material
                      </v-btn>
                    </div>
                  </div>
                </y-col>
                <y-col cols="12" class="pb-0">
                  <y-table :thead="thead" height="27vh" class="mb-0">
                    <template #tbody>
                      <template
                        v-if="payload.purchase_order_details.length > 0"
                      >
                        <tr
                          v-for="(d, i) in payload.purchase_order_details"
                          :key="i"
                        >
                          <td class="whitespace-nowrap">
                            {{ i + 1 }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d?.ref_no || "Material" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.customer_po_no ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.product_code ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.product_name ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.product_unit ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.material_code ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.material_name ?? "-" }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.material_unit ?? "-" }}
                          </td>
                          <td align="right">
                            {{ formatNumber(d.po_detail_req_detail_qty) }}
                          </td>
                          <td width="140">
                            <y-currency
                              v-model="d.po_detail_qty"
                              width="140"
                              placeholder="PO Qty"
                              :hide-details="true"
                              class="my-1"
                            />
                          </td>
                          <td width="140">
                            <y-currency
                              v-model="d.po_detail_price"
                              width="140"
                              placeholder="Price Buy"
                              :hide-details="true"
                              class="my-1"
                            />
                          </td>
                          <td class="whitespace-nowrap">
                            {{
                              formatNumber(d.po_detail_qty * d.po_detail_price)
                            }}
                          </td>
                          <td>
                            <y-input
                              v-model="d.po_detail_remark"
                              placeholder="Remark"
                              width="140"
                              class="my-1"
                              :hide-details="true"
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
                                :disabled="!!d.req_detail_id"
                                @click="duplicateDetail(i)"
                              />
                              <v-btn
                                icon="mdi-pencil"
                                density="compact"
                                elevation="0"
                                :disabled="!!d.req_detail_id"
                                @click="showEditMaterialModal(i)"
                              />
                            </div>
                          </td>
                        </tr>
                      </template>
                    </template>
                  </y-table>
                </y-col>
              </y-row>
            </template>
          </y-card>
        </v-col>

        <v-col cols="12">
          <y-card title="Summary Information" class="mt-[-10px]">
            <template #content>
              <y-row class="!pb-0">
                <y-col cols="12" class="!pb-0">
                  <template v-if="currencies.length > 0">
                    <div class="flex justify-end gap-3 w-full">
                      <div class="flex flex-col">
                        <card-summary
                          title="Total Qty"
                          :value="formatNumber(countTotalQty)"
                        />
                      </div>
                      <div
                        v-for="(d, i) in filteredCurrencies"
                        :key="d.id"
                        class="flex flex-col gap-2"
                        :class="{ 'mb-2': i !== 2 }"
                      >
                        <card-summary
                          :title="`Subtotal (${d.name})`"
                          :value="formatNumber(countSubtotal)"
                        />
                        <card-summary
                          :title="`VAT (${d.name})`"
                          :value="formatNumber(countTotalVat)"
                        />
                        <card-summary
                          :title="`PPH (${d.name})`"
                          :value="formatNumber(countTotalPph)"
                        />
                        <card-summary
                          :title="`Grandtotal (${d.name})`"
                          :value="formatNumber(countGrandTotal(d.id))"
                          variant="primary"
                        />
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <div class="grid grid-cols-1 gap-3">
                      <p class="text-center">Loading...</p>
                    </div>
                  </template>
                </y-col>
              </y-row>
            </template>
          </y-card>
        </v-col>
      </y-scrollable>
    </v-row>

    <y-modal
      :show-modal="purchaseRequestModal"
      title="Purchase Request List"
      icon="mdi-package"
      @close-modal="purchaseRequestModal = false"
    >
      <template #content>
        <modal-purchase-request
          :selected-request="Array.from(new Set(payload.purchase_order_details.map((d: { req_id: number | null }) => d?.req_id || 0)))"
          @add-selected="addSelectedRequest"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="materialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="payload.purchase_order_details.map((m: { item_id: number | null }) => m?.item_id || 0)"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="editMaterialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="editMaterialModal = false"
    >
      <template #content>
        <modal-material :show-select="false" @db-click="updateMaterial" />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useExchangeRateStore } from "~/stores/master/exchange-rate.store";
import { useMaterialStore } from "~/stores/master/material.store";
import { usePurchaseOrderStore } from "~/stores/purchase/purchase-order.store";
import { usePurchaseRequestStore } from "~/stores/purchase/purchase-request.store";
import type { CommonCodeAutocomplete } from "~/types/master/common-code.types";
import type { Material } from "~/types/master/material.types";
import type { PurchaseOrderDetailPayload } from "~/types/purchase/purchase-order.types";

const theme = useTheme();
const purchaseRequestModal = ref(false);
const materialModal = ref(false);
const purchaseOrderStore = usePurchaseOrderStore();
const purchaseRequestStore = usePurchaseRequestStore();
const currencies = ref<Array<CommonCodeAutocomplete>>([]);
const commonCodeStore = useCommonCodeStore();
const materialStore = useMaterialStore();
const excRateStore = useExchangeRateStore();
const { required } = useValidationRules();
const { payload } = storeToRefs(purchaseOrderStore);
const editMaterialModal = ref(false);
const editIndex = ref(-1);
const vatPercentage = ref(0);
const rate = ref(0);
const pphPercentage = ref(0);

const vatOptions = [
  { label: "Yes", value: true },
  { label: "No", value: false },
];

const thead = [
  "#",
  "Reference ID",
  "Customer PO No.",
  { text: "Product Information", children: ["Code", "Name", "Unit"] },
  { text: "Material Information", children: ["Code", "Name", "Unit"] },
  "Reference Qty",
  "PO Qty",
  "Unit Price",
  // "Disc.",
  "Total",
  "Remark",
  "Action",
];

const addSelectedMaterial = async (ids: number[]) => {
  ids.forEach(async (id) => {
    if (
      payload.value.purchase_order_details.some(
        (d: { item_id: number }) => d.item_id === id
      )
    ) {
      return;
    }

    const material = await materialStore.getByIdData(id);

    await nextTick();
    payload.value.purchase_order_details.push({
      key: randomString(),
      so_id: null,
      so_detail_id: null,
      item_id: id,
      po_detail_price: 0,
      po_detail_qty: 0,
      po_detail_remark: null,
      po_detail_req_detail_qty: 0,
      product_name: null,
      product_code: null, // ✅ ditambahkan
      product_unit: null, // ✅ ditambahkan
      product_id: null,
      product_unit_id: null,
      req_detail_id: null,
      req_detail_sort: 1,
      req_id: null,
      customer_po_no: null,
      material_name: material.item_name,
      material_code: material.item_code,
      material_unit: material?.inventory_unit?.common_code_name || "-",
      ref_no: null,
      po_detail_id: undefined, // ✅ opsional
    } as PurchaseOrderDetailPayload);
  });

  await nextTick();

  materialModal.value = false;
};

const addSelectedRequest = async (ids: number[]) => {
  payload.value.purchase_order_details = [];

  ids.forEach(async (id) => {
    if (
      payload.value.purchase_order_details.some(
        (d: { req_detail_id: number | null }) => d?.req_detail_id === id
      )
    ) {
      return;
    }
    console.log(id);

    const res = await purchaseRequestStore.getByIdData(id);

    await nextTick();
    console.log("res", res);

    res.request_details.forEach((d) => {
      payload.value.purchase_order_details.push({
        key: randomString(),
        so_id: d.so_id ?? null,
        so_detail_id: d.so_detail_id ?? null,
        item_id: d.item_id,
        po_detail_price: 0, // default karena belum ada harga
        po_detail_qty: d.req_detail_qty,
        po_detail_remark: null, // default null
        po_detail_req_detail_qty: d.req_detail_qty,
        product_name: d.so_product_name ?? null, // dari request detail
        product_code: d.so_product_code ?? null, // tambahkan sesuai type
        product_unit: d.so_product_unit ?? null, // tambahkan sesuai type
        product_id: d.so_product_id ?? null,
        product_unit_id: null, // default karena tidak ada di data awal
        req_detail_id: d.req_detail_id ?? null,
        req_detail_sort: 1, // default
        req_id: res.req_id ? Number(res.req_id) : null,
        customer_po_no: d.so_customer_po_no ?? null,
        material_name: d.item_name ?? "", // pastikan string
        material_code: d.item_code ?? "",
        material_unit: d.item_unit ?? "",
        ref_no: res.req_no ?? null,
      } as PurchaseOrderDetailPayload);
    });
  });

  await nextTick();

  purchaseRequestModal.value = false;
};

const updateMaterial = (_e: MouseEvent, material: Material) => {
  const i = editIndex.value;
  const detail = payload.value.purchase_order_details[i];

  if (material.item_id === detail?.item_id) return;

  detail.item_id = material.item_id;
  detail.material_code = material.item_code;
  detail.material_name = material.item_name;
  detail.material_unit = material?.inventory_unit?.common_code_name || "-";
  // detail.unit_id = material?.inventory_unit_id;

  editMaterialModal.value = false;
};

const countSubtotal = computed(() => {
  let res = 0;
  payload.value.purchase_order_details.forEach((d) => {
    if (d.po_detail_qty > 0) {
      res += Number(d.po_detail_qty * d.po_detail_price);
    }
  });

  return res;
});

const countTotalVat = computed(() => {
  return Number(countSubtotal.value * (vatPercentage.value / 100))?.toFixed(2);
});

const countTotalQty = computed(() => {
  return payload.value.purchase_order_details
    .reduce((acc, cur) => acc + cur.po_detail_qty, 0)
    ?.toFixed(2);
});

const countTotalPph = computed(() => {
  return Number(countSubtotal.value * (pphPercentage.value / 100))?.toFixed(2);
});

const countGrandTotal = (currencyId: number) => {
  if (payload.value.currency_id && currencyId !== payload.value.currency_id) {
    return (
      countSubtotal.value * (rate.value || 1) +
      Number(countTotalVat.value) -
      Number(countTotalPph.value)
    )?.toFixed(2);
  }

  return (
    countSubtotal.value +
    Number(countTotalVat.value) -
    Number(countTotalPph.value)
  )?.toFixed(2);
};

// const selectRequest = async (_e: MouseEvent, request: PurchaseRequestAll) => {
//   console.log('selectRequest', request)

//   await purchaseRequestStore.getById(request.req_id)

//   await nextTick()

//   console.log('reqPayload', reqPayload.value)

//   purchaseRequestModal.value = false
// }

const showEditMaterialModal = (i: number) => {
  editIndex.value = i;
  editMaterialModal.value = true;
};

const removeDetail = (i: number) =>
  payload.value.purchase_order_details.splice(i, 1);

const duplicateDetail = (i: number) =>
  payload.value.purchase_order_details.splice(i + 1, 0, {
    ...payload.value.purchase_order_details[i],
    key: randomString(),
    req_detail_id: null,
  });

import { computed } from "vue";

const filteredCurrencies = computed(() => {
  const list = currencies.value;
  const selectedCurrencyId = payload.value.currency_id;

  const selectedCurrency = list.find((c) => c.id === selectedCurrencyId);
  const isSelectedUSD = selectedCurrency?.name === "USD";

  if (isSelectedUSD) {
    return list; // Jika pilih USD → tampilkan semua
  } else {
    return list.filter((c) => c.name === "IDR"); // Jika pilih IDR → hanya IDR
  }
});

watch(
  () => payload.value.is_purchase_order_use_vat,
  async (newVal) => {
    if (newVal) {
      // const res = await commonCodeStore.getCommonCodeById(newVal);
      const res = await commonCodeStore.getCommonCodeByName("VAT");
      console.log("Use VAT", res);

      vatPercentage.value = 11;
    } else {
      vatPercentage.value = 0;
    }
  }
);

watch(
  () => payload.value.pph_id,
  async (newVal) => {
    if (newVal) {
      const res = await commonCodeStore.getCommonCodeById(newVal);

      // console.log('commonCode', res)

      pphPercentage.value = safeNumber(
        res?.numberValue1 || res?.numberValue2 || res?.numberValue3
      );
    } else {
      pphPercentage.value = 0;
    }
  }
);

watch(
  () => payload.value.purchase_order_date,
  (newVal) => {
    payload.value.purchase_order_date = newVal ? formatDateTime(newVal) : null;
  }
);

watch(
  () => payload.value.purchase_order_delivery_date,
  (newVal) => {
    payload.value.purchase_order_delivery_date = newVal
      ? formatDateTime(newVal)
      : null;
  }
);

watch(
  () => payload.value.purchase_order_exchange_rate,
  (newVal) => {
    rate.value = safeNumber(newVal) || 0;
    nextTick();
  }
);

onMounted(async () => {
  excRateStore.filter.search = "";
  excRateStore.pagination.page = 1;
  excRateStore.pagination.perPage = 100;
  payload.value.is_purchase_order_use_vat = false;

  const res = await Promise.all([
    commonCodeStore.getCommonCodeByName("CURRENCY"),
    excRateStore.fetchExchangeRates(),
  ]);

  currencies.value = res[0].map((d) => ({
    id: d.common_code_id,
    name: d.common_code_name,
  }));
});
</script>
