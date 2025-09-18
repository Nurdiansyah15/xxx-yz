<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Request Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-3 pb-0">
                <y-input
                  v-model="payload.additional_info.req_material_no"
                  label="Req. Material No."
                  :disabled="true"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-date-picker
                  v-model="payload.req_material_date"
                  label="Request Date"
                  :required="true"
                  :rules="[required('Request Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-date-picker
                  v-model="payload.req_material_due_date"
                  label="Due Date"
                  :required="true"
                  :rules="[required('Due Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <infinite-autocomplete
                  v-model="payload.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <infinite-autocomplete
                  v-model="payload.staff_id"
                  endpoint="/api/v1/master/users"
                  label="Request Staff"
                  item-title="user_name"
                  item-value="user_id"
                  :rules="[required('Request Staff')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-input
                  v-model="payload.req_material_to"
                  label="Request To"
                  :required="true"
                  :rules="[required('Request To')]"
                />
              </y-col>
              <y-col cols="4" class="pr-3 pb-0">
                <y-input
                  v-model="payload.req_material_remark"
                  label="Remark"
                  class="mt-3"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card title="Material Information" class="mt-[-10px]">
          <template #content>
            <y-row>
              <y-col cols="12">
                <div
                  class="flex justify-between text-zinc-700 dark:text-zinc-300"
                >
                  <p>Reference Data</p>
                  <div class="flex justify-end gap-2">
                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="
                        theme.global.current.value.dark
                          ? 'grey-darken-2'
                          : 'grey-lighten-2'
                      "
                      elevation="0"
                      @click="salesModal = true"
                    >
                      Sales Order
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
                      @click="materialModal = true"
                    >
                      Master Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table :thead="thead" height="48vh" class="mb-[-10px]">
                  <template #tbody>
                    <template v-if="payload.req_material_detail.length > 0">
                      <tr
                        v-for="(d, i) in payload.req_material_detail"
                        :key="i"
                      >
                        <td class="whitespace-nowrap">
                          {{ i + 1 }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d?.additional_info?.so_number || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d?.additional_info?.so_customer_po_no || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d?.additional_info?.so_customer_name || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.additional_info?.item_code || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.additional_info?.item_name || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.additional_info?.item_unit || "-" }}
                        </td>
                        <td class="whitespace-nowrap">
                          <y-currency
                            v-model="d.req_material_detail_con_qty"
                            width="140"
                            placeholder="Consumption Qty"
                            :hide-details="true"
                            class="my-1"
                          />
                        </td>
                        <td class="whitespace-nowrap">
                          <y-currency
                            v-model="d.req_material_detail_qty"
                            width="140"
                            placeholder="Request Qty"
                            :hide-details="true"
                            class="my-1"
                          />
                          <!-- {{ formatNumber(d.req_material_detail_qty) }} -->
                        </td>
                        <td class="whitespace-nowrap" align="right">
                          {{
                            formatNumber(
                              d.req_material_detail_con_qty -
                                d.req_material_detail_qty <
                                0
                                ? 0
                                : d.req_material_detail_con_qty -
                                    d.req_material_detail_qty
                            )
                          }}
                        </td>
                        <td class="whitespace-nowrap">
                          <y-input
                            v-model="d.req_material_detail_remarks"
                            class="my-1"
                            placeholder="Remark"
                            width="140"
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
                              :disabled="!!d.so_detail_id"
                              @click="duplicateDetail(i)"
                            />
                            <v-btn
                              icon="mdi-pencil"
                              density="compact"
                              elevation="0"
                              :disabled="!!d.so_detail_id"
                              @click="showEditMaterialModal(i)"
                            />
                          </div>
                        </td>
                      </tr>
                    </template>
                    <template v-else>
                      <tr>
                        <td colspan="12" class="text-center">No Data</td>
                      </tr>
                    </template>
                  </template>
                </y-table>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>

    <y-modal
      :show-modal="materialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="Array.from(new Set(payload.req_material_detail?.map((m: { item_id: number | null }) => m?.item_id || 0)))"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="salesModal"
      title="Sales Order List"
      icon="mdi-package"
      @close-modal="salesModal = false"
    >
      <template #content>
        <modal-sales
          :selected-sales="Array.from(new Set(payload.req_material_detail?.map((m:any) => m?.sales_order_id || 0)))"
          @add-selected="addSelectedSales"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialRequestStore } from "~/stores/inventory/material-request.store";
import { useMaterialStore } from "~/stores/master/material.store";
import { useProductStore } from "~/stores/master/product.store";
import { useSalesStore } from "~/stores/order/sales.store";
import { useCustomerStore } from "~/stores/master/customer.store";
import type { Material } from "~/types/master/material.types";
import type { Product } from "~/types/master/product.types";
import type { SalesOrder } from "~/types/order/sales.types";

const theme = useTheme();
const materialModal = ref(false);
const salesModal = ref(false);
const materialRequestStore = useMaterialRequestStore();
const customerStore = useCustomerStore();
const materialStore = useMaterialStore();
const salesStore = useSalesStore();
const productStore = useProductStore();
const { payload } = storeToRefs(materialRequestStore);
const { required } = useValidationRules();
const editIndex = ref(-1);
const editMaterialModal = ref(false);
const thead = [
  "#",
  "Reference",
  "Customer PO No.",
  "Customer Name",
  { text: "Material Information", children: ["Code", "Name", "Unit"] },
  "Consumption Qty",
  "Request Qty",
  "Balance Qty",
  "Remark",
  "Action",
];

const addSelectedMaterial = async (ids: number[]) => {
  const existingIds = payload.value.req_material_detail.map(
    (d: { item_id: number | null }) => d.item_id
  );

  const newIds = ids.filter((id) => !existingIds.includes(id));

  if (newIds.length === 0) {
    materialModal.value = false;
    return;
  }

  const materials = await Promise.all(
    newIds.map((id) => materialStore.getByIdData(id))
  );

  materials.forEach((material) => {
    let index = 1;
    payload.value.req_material_detail.push({
      key: randomString(),
      item_id: material.item_id,
      req_material_detail_con_qty: 0,
      req_material_detail_qty: 0,
      req_material_detail_sort: index++,
      req_material_detail_remarks: null,
      additional_info: {
        item_code: material.item_code,
        item_name: material.item_name,
        item_unit: material?.inventory_unit?.common_code_name,
        balance: 0,
      },
    });
  });

  await nextTick();

  materialModal.value = false;
};

const addSelectedSales = async (ids: number[]) => {
  payload.value.req_material_detail = [];

  async function fetchAllFromSalesOrders(soIDs: number[]) {
    const salesOrders: SalesOrder[] = [];
    const products: Product[] = [];
    const items: Material[] = [];

    const fetchedSalesOrders = await Promise.all(
      soIDs.map((id) => salesStore.getByIdData(id))
    );
    salesOrders.push(...fetchedSalesOrders);

    const fetchedProducts = await Promise.all(
      salesOrders.flatMap((so) =>
        so.sales_order_details.map((soDt) =>
          productStore.getProductByIdData(soDt.product_id)
        )
      )
    );
    products.push(...fetchedProducts);

    const fetchedItems = await Promise.all(
      products.flatMap((p) =>
        p.product_bom.map((bom) => materialStore.getByIdData(bom.item_id))
      )
    );
    items.push(...fetchedItems);

    return { salesOrders, products, items };
  }

  const { salesOrders, products, items } = await fetchAllFromSalesOrders(ids);

  salesOrders.forEach(async (so) => {
    const buyer_id = so.buyer_id;
    const buyer = await customerStore.fetchCustomerById(buyer_id);
    so.buyer = {
      customer_name: buyer.name ?? "",
    };
  });

  await nextTick();

  setTimeout(() => {
    for (const so of salesOrders) {
      for (const soDt of so.sales_order_details) {
        const product = products.find((p) => p.product_id === soDt.product_id);
        let index = 1;
        for (const bom of product?.product_bom || []) {
          const item = items.find((i) => i.item_id === bom.item_id);
          payload.value.req_material_detail.push({
            key: randomString(),
            item_id: item?.item_id ?? 0,
            product_id: soDt.product_id,
            sales_order_id: so.sales_order_id,
            so_detail_id: soDt.so_detail_id,
            req_material_detail_id: null,
            req_material_detail_remarks: null,
            req_material_detail_con_qty: 0,
            req_material_detail_qty: 0,
            req_material_detail_sort: index,
            additional_info: {
              item_code: item?.item_code,
              item_name: item?.item_name,
              item_unit: item?.inventory_unit?.common_code_name,
              so_customer_name: so.buyer?.customer_name,
              so_customer_po_no: so.sales_order_customer_po_number,
              so_number: so.sales_order_number,
              balance: 0,
            },
          });
          index++;
        }
      }
    }
  }, 500);

  await nextTick();

  salesModal.value = false;
};

const showEditMaterialModal = (i: number) => {
  editIndex.value = i;
  editMaterialModal.value = true;
};

const removeDetail = (i: number) =>
  payload.value.req_material_detail.splice(i, 1);

const duplicateDetail = (i: number) =>
  payload.value.req_material_detail.splice(i + 1, 0, {
    ...payload.value.req_material_detail[i],
    key: randomString(),
  });
</script>
