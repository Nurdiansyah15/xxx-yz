<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Purchase Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Request Information
                </p>
                <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :rules="[required('Workplace')]"
                  :required="true"
                  :loading="loading"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="payload.staff_id"
                  label="Staff"
                  :rules="[required('Staff')]"
                  :items="users"
                  :required="true"
                  item-title="name"
                  item-value="id"
                  class="mt-6"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="payload.req_date"
                  label="Request Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Request Date')]"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  v-model="payload.req_due_date"
                  label="Due Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Due Date')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payload.req_to"
                  class="mt-6"
                  label="Request To"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payload.req_remarks"
                  class="mt-6"
                  label="Remark"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card title="Item Information" class="mt-[-10px]">
          <template #content>
            <y-row>
              <y-col cols="12">
                <div
                  class="flex justify-between text-zinc-700 dark:text-zinc-300"
                >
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
                      @click="globalNeedModalPerOrderModal = true"
                      :disabled="disableGlobalNeedsPerOrder"
                    >
                      Global Need Per Order
                    </v-btn>
                    <v-btn
                      prepend-icon="mdi-web"
                      density="compact"
                      :color="
                        theme.global.current.value.dark
                          ? 'grey-darken-2'
                          : 'grey-lighten-2'
                      "
                      elevation="0"
                      @click="globalNeedModal = true"
                      :disabled="disableGlobalNeeds"
                    >
                      Global Need
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-mini-sd"
                      density="compact"
                      :color="
                        theme.global.current.value.dark
                          ? 'grey-darken-2'
                          : 'grey-lighten-2'
                      "
                      elevation="0"
                      @click="minimumStockModal = true"
                      :disabled="disableMinStock"
                    >
                      Minimum Stock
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
                      @click="materialModal = true"
                    >
                      Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table :thead="thead" height="51vh" class="mb-[-10px]">
                  <template #tbody>
                    <template v-if="payload.request_details.length > 0">
                      <template
                        v-for="(d, i) in payload.request_details"
                        :key="d.item_id"
                      >
                        <tr>
                          <td>{{ i + 1 }}</td>
                          <td>
                            {{ d.source_type }}
                          </td>
                          <td>{{ d.reff_no ?? "-" }}</td>
                          <td>{{ d.customer_po_no ?? "-" }}</td>
                          <td>{{ d.material_code }}</td>
                          <td>{{ d.material_name }}</td>
                          <td>{{ d.material_unit }}</td>
                          <td align="right">
                            {{ formatNumber(d.req_detail_qty_reff) }}
                          </td>

                          <td>
                            <y-currency
                              v-model="d.req_detail_qty"
                              placeholder="Request Qty"
                              width="140"
                              class="my-1"
                              :clearable="false"
                              :hide-details="true"
                              :required="true"
                              :rules="[required('Request Qty')]"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="d.req_detail_note"
                              placeholder="Remark"
                              width="140"
                              class="my-1"
                              :hide-details="true"
                            />
                          </td>
                          <td>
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
                                @click="showEditMaterialModal(i)"
                              />
                            </div>
                          </td>
                        </tr>
                      </template>
                    </template>
                    <template v-else>
                      <tr>
                        <td colspan="11" class="text-center">No Data</td>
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
          :selected-material="payload.request_details.map((m: { item_id: number }) => m.item_id)"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="globalNeedModal"
      title="Global Need List"
      icon="mdi-package"
      @close-modal="globalNeedModal = false"
    >
      <template #content>
        <modal-global-need
          :already-selected="payload.request_details"
          @close-modal="globalNeedModal = false"
          @add-selected="handleAddSelectedGlobalNeed"
        />
      </template>
    </y-modal>

    <y-modal
      class="global-need-modal"
      :show-modal="globalNeedModalPerOrderModal"
      title="Global Need List Per Order"
      icon="mdi-package"
      @close-modal="globalNeedModalPerOrderModal = false"
    >
      <template #content>
        <modal-global-need-per-order
          :already-selected="payload.request_details"
          @close-modal="globalNeedModalPerOrderModal = false"
          @add-selected="handleAddSelectedGlobalNeedPerOrder"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="minimumStockModal"
      title="List of Minimum Stock"
      icon="mdi-package"
      @close-modal="minimumStockModal = false"
    >
      <template #content>
        <modal-minimum-stock
          :already-selected="payload.request_details"
          @close-modal="minimumStockModal = false"
          @add-selected="handleAddSelectedMinimumStock"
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
        <modal-material :show-select="false" @db-click="dbClick" />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import Toast from "~/components/y/Toast.vue";
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useMaterialStore } from "~/stores/master/material.store";
import { useUserStore } from "~/stores/master/user.store";
import { useMyPurchaseItemNeedsStore } from "~/stores/purchase/purchase-item-needs";
import { usePurchaseRequestStore } from "~/stores/purchase/purchase-request.store";
import type { Material } from "~/types/master/material.types";
import type {
  PurchaseItemNeedsGlobalNeedPerOrders,
  PurchaseItemNeedsGlobalNeeds,
  PurchaseItemNeedsMinimumStock,
} from "~/types/purchase/purchase-items-needs.types";

const theme = useTheme();
const materialModal = ref(false);
const globalNeedModal = ref(false);
const globalNeedModalPerOrderModal = ref(false);
const minimumStockModal = ref(false);
const editMaterialModal = ref(false);
const editIndex = ref(-1);
const materialStore = useMaterialStore();
const requestStore = usePurchaseRequestStore();
const commonCodeStore = useCommonCodeStore();
const toast = useToast();
const userStore = useUserStore();
const purchaseItemNeedsStore = useMyPurchaseItemNeedsStore();
const {
  selectedMinimumStocks,
  selectedGlobalNeeds,
  selectedGlobalNeedsPerOrder,
  selectedSourceType,
  selectedSourceTypeid,
} = storeToRefs(purchaseItemNeedsStore);
const { payload, loading } = storeToRefs(requestStore);
const { users } = storeToRefs(userStore);
const { required } = useValidationRules();
const thead = [
  "#",
  "Source Type",
  "Reference No.",
  "Customer PO No.",
  {
    text: "Material Information",
    children: ["Code", "Name", "Unit"],
  },
  "Reference Qty",
  "Request Qty",
  "Remark",
  "Action",
];

const disableMinStock = computed(() =>
  payload.value.request_details.some(
    (d) =>
      d.source_type === "Global Needs" ||
      d.source_type === "Global Needs Per Order"
  )
);

const disableGlobalNeeds = computed(() =>
  payload.value.request_details.some(
    (d) =>
      d.source_type === "Minimum Stocks" ||
      d.source_type === "Global Needs Per Order"
  )
);

const disableGlobalNeedsPerOrder = computed(() =>
  payload.value.request_details.some(
    (d) =>
      d.source_type === "Minimum Stocks" || d.source_type === "Global Needs"
  )
);
const addSelectedMaterial = async (ids: number[]) => {
  console.log("addSelectedMinimumStock", ids);
  ids.forEach(async (id) => {
    // check if id exist
    if (
      payload.value.request_details.some(
        (d: { item_id: number }) => d.item_id === id
      )
    ) {
      return;
    }

    const material = await materialStore.getByIdData(id);
    const sourceType = await commonCodeStore.getCommonCodeByCodeName(
      "Manual",
      "SOURCETYPE"
    );
    console.log("material", sourceType);

    await nextTick();

    payload.value.request_details.push({
      so_id: null,
      so_detail_id: null,
      product_id: null, // default null karena belum ada product_id
      item_id: id,
      source_type_id: sourceType[0]?.common_code_id,
      reff_no: null, // default null
      customer_po_no: "-", // sesuai default yang kamu pakai
      material_name: material.item_name,
      material_code: material.item_code,
      material_unit: material?.inventory_unit?.common_code_name || "-",
      req_detail_qty_reff: 0,
      source_type: sourceType[0]?.common_code_name || "Manual", // default null
      req_detail_qty: 0,
      req_detail_note: null,
      req_id: null,
    });
  });

  await nextTick();

  materialModal.value = false;
};

const handleAddSelectedMinimumStock = (
  items: PurchaseItemNeedsMinimumStock[]
) => {
  selectedMinimumStocks.value = items;
  addMinStock();
  minimumStockModal.value = false;
};

const addMinStock = async () => {
  selectedMinimumStocks.value.forEach((item) => {
    if (
      payload.value.request_details.some(
        (d: { item_id: number }) => d.item_id === item.item_id
      )
    ) {
      return;
    }
    payload.value.request_details.push({
      so_id: null,
      so_detail_id: null,
      product_id: null,
      source_type_id: selectedSourceTypeid.value,
      item_id: item.item_id,
      reff_no: null,
      customer_po_no: null,
      material_name: item.item_name,
      material_code: item.item_code,
      material_unit: item.item_unit,
      req_detail_qty_reff: item.balance || 0,
      source_type: selectedSourceType.value,
      req_detail_qty: 0,
      req_detail_note: null,
    });
  });
  await nextTick();
};

const handleAddSelectedGlobalNeed = (items: PurchaseItemNeedsGlobalNeeds[]) => {
  selectedGlobalNeeds.value = items;
  addGlobalNeed();
  globalNeedModal.value = false;
};

const addGlobalNeed = async () => {
  selectedGlobalNeeds.value.forEach((item) => {
    if (
      payload.value.request_details.some(
        (d: { item_id: number }) => d.item_id === item.item_id
      )
    ) {
      return;
    }
    payload.value.request_details.push({
      so_id: null,
      so_detail_id: null,
      product_id: null,
      source_type_id: selectedSourceTypeid.value,
      item_id: item.item_id,
      reff_no: null,
      customer_po_no: null,
      material_name: item.item_name,
      material_code: item.item_code,
      material_unit: item.item_unit,
      req_detail_qty_reff: item.balance || 0,
      source_type: selectedSourceType.value,
      req_detail_qty: 0,
      req_detail_note: null,
    });
  });
};

const handleAddSelectedGlobalNeedPerOrder = (
  items: PurchaseItemNeedsGlobalNeedPerOrders[]
) => {
  selectedGlobalNeedsPerOrder.value = items;
  addGlobalNeedPerOrder();
  globalNeedModalPerOrderModal.value = false;
};

const addGlobalNeedPerOrder = async () => {
  selectedGlobalNeedsPerOrder.value.forEach((item) => {
    const isExist = payload.value.request_details.some((d) => {
      return (
        d.so_id === item.so_id &&
        d.so_detail_id === item.so_detail_id &&
        d.product_id === item.product_id &&
        d.item_id === item.item_id
      );
    });

    if (isExist) return;
    payload.value.request_details.push({
      so_id: item.so_id,
      so_detail_id: item.so_detail_id,
      product_id: item.product_id,
      item_id: item.item_id,
      source_type_id: selectedSourceTypeid.value,
      reff_no: item.so_number,
      customer_po_no: item.customer_po_number,
      material_name: item.item_name,
      material_code: item.item_code,
      material_unit: item.item_unit,
      req_detail_qty_reff: item.balance || 0,
      source_type: selectedSourceType.value,
      req_detail_qty: 0,
      req_detail_note: null,
    });
  });
};

const dbClick = (_e: MouseEvent, material: Material) => {
  const i = editIndex.value;
  const detail = payload.value.request_details[i];

  if (material.item_id === detail.item_id) return;

  detail.item_id = material.item_id;
  detail.material_code = material.item_code;
  detail.material_name = material.item_name;
  detail.material_unit = material?.inventory_unit?.common_code_name || "-";
  detail.unit_id = material?.inventory_unit_id;
  detail.source_type_id == null;
  editMaterialModal.value = false;
};

const showEditMaterialModal = (i: number) => {
  editIndex.value = i;
  editMaterialModal.value = true;
};

const removeDetail = (index: number) => {
  payload.value.request_details.splice(index, 1);
};

const duplicateDetail = (index: number) => {
  const original = payload.value.request_details[index];

  if (original.source_type !== "Manual") {
    toast.error(
      "Action Not Allowed",
      "Duplikasi hanya diperbolehkan untuk source type 'Manual'"
    );
    return;
  }

  const copy = { ...original };
  copy.item_id = Date.now(); // pastikan unique key
  payload.value.request_details.splice(index + 1, 0, copy);
};

onMounted(async () => {
  userStore.filter.search = "";
  userStore.pagination.page = 1;
  userStore.pagination.perPage = 100;
  await userStore.getUsers();

  if (selectedMinimumStocks.value && selectedMinimumStocks.value.length > 0) {
    await addMinStock();
  } else if (
    selectedGlobalNeeds.value &&
    selectedGlobalNeeds.value.length > 0
  ) {
    await addGlobalNeed();
  } else if (
    selectedGlobalNeedsPerOrder.value &&
    selectedGlobalNeedsPerOrder.value.length > 0
  ) {
    await addGlobalNeedPerOrder();
  }

  selectedGlobalNeeds.value = [];
  selectedGlobalNeedsPerOrder.value = [];
  selectedMinimumStocks.value = [];
});
</script>
