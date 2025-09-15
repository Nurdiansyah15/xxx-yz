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
                  @click="purchaseOrderModal = true"
                >
                  Purchase Order
                </v-btn>

                <v-btn
                  prepend-icon="mdi-package"
                  density="compact"
                  :color="
                    theme.global.current.value.dark
                      ? 'grey-darken-2'
                      : 'grey-lighten-2'
                  "
                  elevation="0"
                  @click="materialModal = true"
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
                <template v-if="inventoryInPayload.inv_in_detail.length > 0">
                  <tr
                    v-for="(d, i) in inventoryInPayload.inv_in_detail"
                    :key="i"
                  >
                    <td class="whitespace-nowrap">
                      {{ i + 1 }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.po_number || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.so_customer_po_no || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_code || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_name || "-" }}
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.product_unit || "-" }}
                    </td>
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
                    <td width="140">
                      <y-currency
                        v-model="d.inv_in_detail_weight"
                        width="130"
                        placeholder="Weight"
                        :required="true"
                        :rules="[required('Weight')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                      />
                    </td>
                    <td width="140">
                      <y-currency
                        v-model="d.inv_in_detail_package"
                        width="130"
                        placeholder="Package"
                        :required="true"
                        :rules="[required('Package')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                      />
                    </td>
                    <td class="whitespace-nowrap">
                      {{ d.static_payload?.po_detail_qty || "-" }}
                    </td>
                    <td width="140">
                      <y-currency
                        v-model="d.inv_in_detail_qty"
                        width="130"
                        placeholder="IN Qty"
                        :required="true"
                        :rules="[required('IN Qty')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                      />
                    </td>
                    <td class="whitespace-nowrap">
                      {{ formatNumber(invInStore.calculateDetailBalance(d)) }}
                    </td>
                    <td width="140">
                      <y-currency
                        v-model="d.inv_in_detail_price"
                        width="130"
                        placeholder="Price Buy"
                        :required="true"
                        :rules="[required('Price Buy')]"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        :precision="3"
                        :disabled="d.static_payload?.po_number ? true : false"
                      />
                    </td>
                    <td class="whitespace-nowrap">
                      {{ formatNumber(invInStore.calculateDetailTotal(d)) }}
                    </td>
                    <y-input
                      v-model="d.inv_in_detail_remark"
                      width="140"
                      placeholder="Remark"
                      class="my-1"
                      :hide-details="true"
                      :clearable="false"
                    />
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
                          :disabled="!!d.po_detail_id"
                          @click="duplicateDetail(i)"
                        />
                        <!-- <v-btn
                          icon="mdi-pencil"
                          density="compact"
                          elevation="0"
                          :disabled="!!d.so_detail_id"
                          @click="showEditMaterialModal(i)"
                        /> -->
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
      :show-modal="purchaseOrderModal"
      title="Purchase Order List"
      icon="mdi-package"
      @close-modal="purchaseOrderModal = false"
    >
      <template #content>
        <!-- <modal-purchase-order
          :selected-purchase-order="[]"
          @add-selected="selectPurchaseOrder"
        /> -->
        <modal-purchase-order
          :selected-purchase-order="selectedPurchaseOrders"
          @add-selected="selectPurchaseOrder"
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
          :selected-material="[]"
          @add-selected-material="selectMaterial"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialStore } from "~/stores/master/material.store";
import { usePurchaseOrderStore } from "~/stores/purchase/purchase-order.store";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";
import type { Thead } from "~/types/ui/thead-table.types";
import { useProductStore } from "~/stores/master/product.store";
import { useSalesStore } from "~/stores/sales/sales.store";

const invInStore = useInventoryInStore();
const { inventoryInPayload } = storeToRefs(invInStore);
const materialStore = useMaterialStore();
const purchaseOrderStore = usePurchaseOrderStore();
const productStore = useProductStore();
const salesStore = useSalesStore();
const purchaseOrderModal = ref(false);
const { required } = useValidationRules();
const materialModal = ref(false);
const theme = useTheme();
const editIndex = ref(-1);
const thead = ref<(string | Thead)[]>([
  "#",
  "Reference",
  "Customer PO No.",
  {
    text: "Product Information",
    children: ["Product Code", "Product Name", "Unit"],
  },
  {
    text: "Material Information",
    children: ["Item Code", "Item Name", "Item Description", "Unit"],
  },
  "Weight",
  "Package",
  "Reference Qty",
  "IN Qty",
  "Balance Qty",
  "Price Buy",
  "Total",
  "Remark",
  "Action",
]);

const selectMaterial = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const promises = uniqueIds.map((id) => materialStore.getByIdData(id));

  const materials = await Promise.all(promises);

  console.log("materials", materials);

  materials.forEach((material, i) => {
    inventoryInPayload.value.inv_in_detail.push({
      key: randomString(),
      item_id: material.item_id,
      inv_in_detail_package: 0,
      inv_in_detail_weight: 0,
      inv_in_detail_price: 0,
      inv_in_detail_qty: 0,
      inv_in_detail_sort: i + 1,
      static_payload: {
        item_code: material.item_code,
        item_name: material.item_name,
        item_description: material.item_description,
        item_unit: material?.inventory_unit?.common_code_name,
      },
    });
  });

  await nextTick();

  materialModal.value = false;
};

const selectPurchaseOrder = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const promises = uniqueIds.map((id) => purchaseOrderStore.getByIdData(id));

  const purchaseOrders = await Promise.all(promises);
  console.log("purchaseOrders", purchaseOrders);

  purchaseOrders.forEach((purchaseOrder, i) => {
    // Loop detail
    purchaseOrder.purchase_order_details.forEach(async (detail, j) => {
      const isDuplicate = inventoryInPayload.value.inv_in_detail.some(
        (d) => d.po_detail_id === detail.po_detail_id
      );
      if (isDuplicate) return;
      let materialName = "";
      let materialCode = "";
      let materialUnit = "";
      let materialDesc = "";
      let productName = "";
      let productCode = "";
      let productUnit = "";
      let customerPoNo = "";

      if (detail.product_id) {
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
        const sales = await salesStore.getByIdData(detail.sales_order_id);
        customerPoNo = sales?.sales_order_customer_po_number || "";
      } else {
        const item = await materialStore.getByIdData(detail.item_id);
        materialName = item?.item_name || "";
        materialCode = item?.item_code || "";
        materialUnit = item?.inventory_unit?.common_code_name || "";
        materialDesc = item?.item_description || "";
      }

      inventoryInPayload.value.inv_in_detail.push({
        key: randomString(),
        purchase_order_id: purchaseOrder.purchase_order_id,
        po_detail_id: detail.po_detail_id,
        sales_order_id: detail.sales_order_id,
        so_detail_id: detail.so_detail_id,
        product_id: detail.product_id,
        item_id: detail.item_id,
        inv_in_detail_sort: i + 1,
        inv_in_detail_weight: 0,
        inv_in_detail_package: 0,
        inv_in_detail_qty: detail.po_detail_qty,
        inv_in_detail_price: detail.po_detail_price,
        inv_in_detail_remark: detail.po_detail_remark,
        static_payload: {
          po_number: purchaseOrder.purchase_order_no,
          po_detail_qty: detail.po_detail_qty,
          product_name: productName,
          product_code: productCode,
          product_unit: productUnit,
          item_name: materialName,
          item_code: materialCode,
          item_unit: materialUnit,
          item_description: materialDesc,
          so_customer_po_no: customerPoNo,
        },
      });
    });
  });
  // await nextTick();
  purchaseOrderModal.value = false;
};

// const showEditMaterialModal = (i: number) => {
//   editIndex.value = i;
//   editMaterialModal.value = true;
// };

const removeDetail = (i: number) =>
  inventoryInPayload.value.inv_in_detail.splice(i, 1);

const duplicateDetail = (i: number) =>
  inventoryInPayload.value.inv_in_detail.splice(i + 1, 0, {
    ...inventoryInPayload.value.inv_in_detail[i],
    key: randomString(),
  });

const selectedPurchaseOrders = computed(() => {
  return Array.from(
    new Set(
      inventoryInPayload.value.inv_in_detail
        .map((d) => d.purchase_order_id)
        .filter(Boolean)
    )
  ) as number[];
});
</script>
