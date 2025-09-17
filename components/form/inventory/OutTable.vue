<template>
  <div>
    <y-card title="Material Information" class="mt-[-10px]">
      <template #content>
        <y-row>
          <y-col cols="12">
            <div class="flex justify-between text-zinc-700 dark:text-zinc-300">
              <p>Reference Data</p>
              <div class="flex justify-end gap-3">
                <v-btn
                  prepend-icon="mdi-cart"
                  density="compact"
                  :color="
                    theme.global.current.value.dark
                      ? 'grey-darken-2'
                      : 'grey-lighten-2'
                  "
                  elevation="0"
                  @click="materialRequestModal = true"
                >
                  Material Request
                </v-btn>

                <v-btn
                  prepend-icon="mdi-cart"
                  density="compact"
                  :color="
                    theme.global.current.value.dark
                      ? 'grey-darken-2'
                      : 'grey-lighten-2'
                  "
                  elevation="0"
                  @click="inventoryInModal = true"
                >
                  Inventory IN
                </v-btn>

                <v-btn
                  prepend-icon="mdi-quora"
                  density="compact"
                  :color="
                    theme.global.current.value.dark
                      ? 'grey-darken-2'
                      : 'grey-lighten-2'
                  "
                  elevation="0"
                  @click="masterMaterialModal = true"
                >
                  Master Material
                </v-btn>
              </div>
            </div>
          </y-col>
          <y-col cols="12">
            <y-table
              :thead="thead"
              style="min-height: 200px; max-height: 60vh; height: auto"
            >
              <template #tbody>
                <template v-if="inventoryOutPayload.inv_out_detail.length > 0">
                  <tr
                    v-for="(d, i) in inventoryOutPayload.inv_out_detail"
                    :key="i"
                  >
                    <!-- # -->
                    <td class="whitespace-nowrap">
                      {{ i + 1 }}
                    </td>

                    <!-- Reference -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.refference_no || "-" }}
                    </td>

                    <!-- Customer PO No. -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.so_customer_po_no || "-" }}
                    </td>

                    <!-- Customer Name -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.so_customer_name || "-" }}
                    </td>

                    <!-- Product Information -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_code || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_name || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_unit || "-" }}
                    </td>

                    <!-- Document Pabean Information -->
                    <td class="whitespace-nowrap">
                      {{ d.inv_out_detail_aju_no || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.inv_out_detail_doc_no || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.document_type_id || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.inv_out_detail_doc_date || "-" }}
                    </td>

                    <!-- HS Code -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.hs_code || "-" }}
                    </td>

                    <!-- Material Information -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.item_code || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.item_name || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.item_description || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.item_unit || "-" }}
                    </td>

                    <!-- Reference Qty -->
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.reference_qty || "-" }}
                    </td>

                    <!-- IN Qty -->
                    <td width="140">
                      <y-currency
                        v-model="d.inv_out_detail_qty"
                        width="130"
                        placeholder="OUT Qty"
                        :required="true"
                        :rules="[required('OUT Qty')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                      />
                    </td>

                    <!-- Price Buy -->
                    <td width="140">
                      <y-currency
                        v-model="d.inv_out_detail_price"
                        width="130"
                        placeholder="Price Buy"
                        :required="true"
                        :rules="[required('Price Buy')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                      />
                    </td>

                    <!-- Total -->
                    <td class="whitespace-nowrap">
                      {{
                        formatNumber(
                          d.inv_out_detail_qty * d.inv_out_detail_price
                        )
                      }}
                    </td>

                    <!-- Remark -->
                    <td>
                      <y-input
                        v-model="d.inv_out_detail_remark"
                        width="140"
                        placeholder="Remark"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                      />
                    </td>

                    <!-- Actions -->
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
                          :disabled="!!d.req_material_id"
                          @click="duplicateDetail(i)"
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
          </y-col>
        </y-row>
      </template>
    </y-card>
    <y-modal
      :show-modal="materialRequestModal"
      title="Material Request List"
      icon="mdi-package"
      @close-modal="materialRequestModal = false"
    >
      <template #content>
        <modal-material-request
          :selected-req-material="selectedReqMaterialItems"
          @add-selected="selectMaterialRequest"
        />
      </template>
    </y-modal>
    <y-modal
      :show-modal="inventoryInModal"
      title="Material Request List"
      icon="mdi-package"
      @close-modal="inventoryInModal = false"
    >
      <template #content>
        <modal-inventory-in
          :selected-inventory-in="selectedInventoryInItems"
          @add-selected="selectInventoryIn"
        />
      </template>
    </y-modal>
    <y-modal
      :show-modal="masterMaterialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="masterMaterialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="selectedMaterialItems"
          @add-selected-material="selectMaterial"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialStore } from "~/stores/master/material.store";
import type { Thead } from "~/types/ui/thead-table.types";
import { useProductStore } from "~/stores/master/product.store";
import { useSalesStore } from "~/stores/order/sales.store";
import { useInventoryOutStore } from "~/stores/inventory/inventory-out.store";
import { useMaterialRequestStore } from "~/stores/inventory/material-request.store";
import { useCustomerStore } from "~/stores/master/customer.store";
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

// const invInStore = useInventoryInStore();
// const { inventoryInPayload } = storeToRefs(invInStore);
const invOutStore = useInventoryOutStore();
const { inventoryOutPayload } = storeToRefs(invOutStore);
const materialStore = useMaterialStore();
// const purchaseOrderStore = usePurchaseOrderStore();
const materialRequestStore = useMaterialRequestStore();
const inventoryInStore = useInventoryInStore();
const customerStore = useCustomerStore();
const productStore = useProductStore();
const salesStore = useSalesStore();
const commonCodeStore = useCommonCodeStore();

const { required } = useValidationRules();

const materialRequestModal = ref(false);
const masterMaterialModal = ref(false);
const inventoryInModal = ref(false);
const materialModal = ref(false);
const theme = useTheme();
// const editIndex = ref(-1);

const thead = ref<(string | Thead)[]>([
  "#",
  "Reference",
  "Customer PO No.",
  "Customer Name",
  {
    text: "Product Information",
    children: ["Product Code", "Product Name", "Unit"],
  },
  {
    text: "Document Pabean Information",
    children: ["AJU No.", "Document No.", "Document Type", "Document Date"],
  },
  "HS Code",
  {
    text: "Material Information",
    children: ["Item Code", "Item Name", "Description", "Unit"],
  },
  "Reference Qty",
  "OUT Qty",
  "Price Buy",
  "Total",
  "Remark",
  "Action",
]);

const selectMaterial = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const promises = uniqueIds.map((id) => materialStore.getByIdData(id));

  const materials = await Promise.all(promises);

  materials.forEach((material, i) => {
    inventoryOutPayload.value.inv_out_detail.push({
      key: randomString(),
      inv_in_id: null,
      inv_in_detail_id: null,
      req_material_id: null,
      req_material_detail_id: null,
      sales_order_id: null,
      so_detail_id: null,
      product_id: null,
      item_id: material.item_id,
      document_type_id: null,
      inv_out_detail_sort: i + 1,
      inv_out_detail_qty: 0,
      inv_out_detail_price: 0,
      inv_out_detail_aju_no: null,
      inv_out_detail_doc_date: null,
      inv_out_detail_doc_no: null,
      inv_out_detail_remark: null,
      static_payload: {
        item_code: material.item_code,
        item_name: material.item_name,
        item_description: material.item_description,
        item_unit: material?.inventory_unit?.common_code_name,
        product_name: "-",
        product_code: "-",
        product_unit: "-",
        so_customer_po_no: null,
        so_customer_name: null,
        reference_qty: null,
        hs_code: null,
        refference_no: null,
      },
    });
  });

  await nextTick();

  masterMaterialModal.value = false;
};

const selectMaterialRequest = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const promises = uniqueIds.map((id) => materialRequestStore.getByIdData(id));

  const materialRequests = await Promise.all(promises);
  materialRequests.forEach((materialRequest, i) => {
    // Loop detail
    materialRequest.req_material_details.forEach(async (detail, j) => {
      const isDuplicate = inventoryOutPayload.value.inv_out_detail.some(
        (d) => d.req_material_id === detail.req_material_id
      );
      if (isDuplicate) return;
      let materialName = "";
      let materialCode = "";
      let materialUnit = "";
      let materialDesc = "";
      let materialHscode = "";
      let productName = "";
      let productCode = "";
      let productUnit = "";
      let customerPoNo = "";
      let customerName = "";

      if (detail.product_id && detail.sales_order_id) {
        const product = await productStore.getProductByIdData(
          detail.product_id
        );
        productName = product?.product_name || "";
        productCode = product?.product_code || "";
        productUnit = product?.unit?.common_code_name || "";

        const item = await materialStore.getByIdData(detail.item_id);
        materialName = item?.item_name || "";
        materialCode = item?.item_code || "";
        materialUnit = item?.inventory_unit?.common_code_name || "";
        materialDesc = item?.item_description || "";
        const hscodeId = item?.hs_code_id;
        const hscode = await commonCodeStore.getCommonCodeById(hscodeId);
        materialHscode = hscode?.name || "";

        const sales = await salesStore.getByIdData(detail.sales_order_id);
        customerPoNo = sales?.sales_order_customer_po_number || "";

        const getCustomer = await customerStore.fetchCustomerById(
          sales.buyer_id
        );
        customerName = getCustomer.name || "";
      } else {
        const item = await materialStore.getByIdData(detail.item_id);
        materialName = item?.item_name || "";
        materialCode = item?.item_code || "";
        materialUnit = item?.inventory_unit?.common_code_name || "";
        materialDesc = item?.item_description || "";
        const hscodeId = item?.hs_code_id;
        const hscode = await commonCodeStore.getCommonCodeById(hscodeId);
        materialHscode = hscode?.name || "";
      }

      inventoryOutPayload.value.inv_out_detail.push({
        key: randomString(),
        inv_in_id: null,
        inv_in_detail_id: null,
        req_material_id: detail.req_material_id,
        req_material_detail_id: detail.req_material_detail_id,
        sales_order_id: detail.sales_order_id,
        so_detail_id: detail.so_detail_id,
        product_id: detail.product_id,
        item_id: detail.item_id,
        document_type_id: null,
        inv_out_detail_sort: i + 1,
        inv_out_detail_qty: detail.req_material_detail_qty,
        inv_out_detail_price: 0,
        inv_out_detail_aju_no: null,
        inv_out_detail_doc_date: null,
        inv_out_detail_doc_no: null,
        inv_out_detail_remark: detail.req_material_detail_remarks,
        static_payload: {
          reference_qty: detail.req_material_detail_qty,
          product_name: productName,
          product_code: productCode,
          product_unit: productUnit,
          item_name: materialName,
          item_code: materialCode,
          item_unit: materialUnit,
          item_description: materialDesc,
          so_customer_po_no: customerPoNo,
          so_customer_name: customerName,
          refference_no: materialRequest.req_material_no,
          hs_code: materialHscode,
        },
      });
    });
  });
  // await nextTick();
  materialRequestModal.value = false;
};

const selectInventoryIn = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const promises = uniqueIds.map((id) => inventoryInStore.getByIdData(id));

  const inventoryIns = await Promise.all(promises);
  inventoryIns.forEach((inventoryIn, i) => {
    // Loop detail
    inventoryIn.inv_in_detail.forEach(async (detail, j) => {
      const isDuplicate = inventoryOutPayload.value.inv_out_detail.some(
        (d) => d.inv_in_id === detail.inv_in_id
      );
      if (isDuplicate) return;
      let materialName = "";
      let materialCode = "";
      let materialUnit = "";
      let materialDesc = "";
      let materialHscode = "";
      let productName = "";
      let productCode = "";
      let productUnit = "";
      let customerPoNo = "";
      let customerName = "";

      if (detail.product_id && detail.sales_order_id) {
        const product = await productStore.getProductByIdData(
          detail.product_id
        );
        productName = product?.product_name || "";
        productCode = product?.product_code || "";
        productUnit = product?.unit?.common_code_name || "";

        const item = await materialStore.getByIdData(detail.item_id);
        materialName = item?.item_name || "";
        materialCode = item?.item_code || "";
        materialUnit = item?.inventory_unit?.common_code_name || "";
        materialDesc = item?.item_description || "";
        const hscodeId = item?.hs_code_id;
        const hscode = await commonCodeStore.getCommonCodeById(hscodeId);
        materialHscode = hscode?.name || "";

        const sales = await salesStore.getByIdData(detail.sales_order_id);
        customerPoNo = sales?.sales_order_customer_po_number || "";

        const getCustomer = await customerStore.fetchCustomerById(
          sales.buyer_id
        );
        customerName = getCustomer.name || "";
      } else {
        const item = await materialStore.getByIdData(detail.item_id);
        materialName = item?.item_name || "";
        materialCode = item?.item_code || "";
        materialUnit = item?.inventory_unit?.common_code_name || "";
        materialDesc = item?.item_description || "";
        const hscodeId = item?.hs_code_id;
        const hscode = await commonCodeStore.getCommonCodeById(hscodeId);
        materialHscode = hscode?.name || "";
      }

      inventoryOutPayload.value.inv_out_detail.push({
        key: randomString(),
        inv_in_id: detail.inv_in_id,
        inv_in_detail_id: detail.inv_in_detail_id,
        req_material_id: null,
        req_material_detail_id: null,
        sales_order_id: detail.sales_order_id,
        so_detail_id: detail.so_detail_id,
        product_id: detail.product_id,
        item_id: detail.item_id,
        document_type_id: detail.document_type_id,
        inv_out_detail_sort: i + 1,
        inv_out_detail_qty: detail.inv_in_detail_qty,
        inv_out_detail_price: detail.inv_in_detail_price,
        inv_out_detail_aju_no: detail.inv_in_detail_aju_no,
        inv_out_detail_doc_date: detail.inv_in_detail_doc_date,
        inv_out_detail_doc_no: detail.inv_in_detail_doc_no,
        inv_out_detail_remark: detail.inv_in_detail_remark,
        static_payload: {
          reference_qty: detail.inv_in_detail_qty,
          product_name: productName,
          product_code: productCode,
          product_unit: productUnit,
          item_name: materialName,
          item_code: materialCode,
          item_unit: materialUnit,
          item_description: materialDesc,
          so_customer_po_no: customerPoNo,
          so_customer_name: customerName,
          refference_no: inventoryIn.inv_in_no,
          hs_code: materialHscode,
        },
      });
    });
  });
  // await nextTick();
  inventoryInModal.value = false;
};
// const showEditMaterialModal = (i: number) => {
//   editIndex.value = i;
//   editMaterialModal.value = true;
// };

const removeDetail = (i: number) =>
  inventoryOutPayload.value.inv_out_detail.splice(i, 1);

const duplicateDetail = (i: number) =>
  inventoryOutPayload.value.inv_out_detail.splice(i + 1, 0, {
    ...inventoryOutPayload.value.inv_out_detail[i],
    key: randomString(),
  });

const selectedReqMaterialItems = computed(() => {
  return Array.from(
    new Set(
      inventoryOutPayload.value.inv_out_detail
        .map((d) => d.req_material_id)
        .filter(Boolean)
    )
  ) as number[];
});

const selectedInventoryInItems = computed(() => {
  return Array.from(
    new Set(
      inventoryOutPayload.value.inv_out_detail
        .map((d) => d.inv_in_id)
        .filter(Boolean)
    )
  ) as number[];
});
const selectedMaterialItems = computed(() => {
  return Array.from(
    new Set(
      inventoryOutPayload.value.inv_out_detail
        .map((d) => d.item_id)
        .filter(Boolean)
    )
  ) as number[];
});
</script>
