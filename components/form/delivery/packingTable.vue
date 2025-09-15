<template>
  <div>
    <y-card title="Product Information" class="mt-[-10px]">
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
                  @click="wipModal = true"
                  :disabled="packingPayload.packing_details.length > 0"
                >
                  Work In Progress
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
                  @click="productModal = true"
                  :disabled="
                    packingPayload.packing_details.some(
                      (d) =>
                        d.wip_detail_id !== null &&
                        d.wip_detail_id !== undefined
                    )
                  "
                >
                  Master Product
                </v-btn>
              </div>
            </div>
          </y-col>
          <y-col cols="12">
            <v-data-table
              density="compact"
              hover
              :headers="headers"
              :items="packingPayload.packing_details"
              item-value="wip_detail_id"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hide-default-footer
              class="mb-2 rounded"
              style="min-height: 200px; max-height: 60vh; height: auto"
            >
              <!-- Index -->
              <template #item.index="{ index }">
                {{ index + 1 }}
              </template>

              <!-- Static payload -->
              <template #item.reference="{ item }">
                {{ item.static_payload?.reff_number || "-" }}
              </template>
              <template #item.customer_po="{ item }">
                {{ item.static_payload?.so_customer_po_number || "-" }}
              </template>
              <template #item.buyer_style="{ item }">
                {{ item.static_payload?.so_detail_buyer_style || "-" }}
              </template>
              <!-- <template #item.hs_code="{ item }">
                {{ item.static_payload?.so_detail_hs_code || "-" }}
              </template> -->
              <template #item.product_code="{ item }">
                {{ item.static_payload?.product_code || "-" }}
              </template>
              <template #item.product_name="{ item }">
                {{ item.static_payload?.product_name || "-" }}
              </template>
              <template #item.unit="{ item }">
                {{ item.static_payload?.unit_name || "-" }}
              </template>
              <template #item.print_info="{ item }">
                {{ item.static_payload?.so_detail_print_info || "-" }}
              </template>
              <template #item.plastic_type="{ item }">
                {{ item.static_payload?.plastic_type_name || "-" }}
              </template>
              <template #item.thick="{ item }">
                {{ item.static_payload?.so_detail_thick || "-" }}
              </template>
              <template #item.width="{ item }">
                {{ item.static_payload?.so_detail_width || "-" }}
              </template>
              <template #item.gus="{ item }">
                {{ item.static_payload?.so_detail_gusset || "-" }}
              </template>
              <template #item.length="{ item }">
                {{ item.static_payload?.so_detail_length || "-" }}
              </template>
              <template #item.flap="{ item }">
                {{ item.static_payload?.so_detail_flap || "-" }}
              </template>
              <template #item.under_gusset="{ item }">
                {{ item.static_payload?.so_detail_under_gusset || "-" }}
              </template>
              <template #item.tape="{ item }">
                {{ item.static_payload?.so_detail_seal_tape ? "Yes" : "No" }}
              </template>
              <template #item.print="{ item }">
                {{ item.static_payload?.so_detail_print || "-" }}
              </template>
              <template #item.ref_qty="{ item }">
                {{ item.static_payload?.wip_process_sealing_qty || "-" }}
              </template>

              <!-- Editable fields -->
              <template #item.out_qty="{ item }">
                <div style="min-width: 130px">
                  <y-currency
                    v-model="item.packing_detail_qty"
                    placeholder="Out Qty"
                    :precision="0"
                  />
                </div>
              </template>
              <template #item.price="{ item }">
                <div style="min-width: 130px">
                  <y-currency
                    v-model="item.packing_detail_price"
                    placeholder="Price"
                    :precision="3"
                    class="w-full"
                  />
                </div>
              </template>

              <!-- Calculated -->
              <template #item.balance_qty="{ item }">
                <div style="min-width: 130px">
                  {{
                    formatNumber(
                      (item.static_payload?.so_detail_qty ?? 0) -
                        item.packing_detail_qty
                    )
                  }}
                </div>
              </template>

              <!-- Calculated -->
              <template #item.total="{ item }">
                <div style="min-width: 130px">
                  {{
                    formatNumber(
                      item.packing_detail_qty * item.packing_detail_price
                    )
                  }}
                </div>
              </template>

              <!-- Remark -->
              <template #item.remark="{ item }">
                <div style="min-width: 140px">
                  <y-input
                    v-model="item.packing_detail_remarks"
                    placeholder="Remark"
                  />
                </div>
              </template>

              <!-- Action -->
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
                </div>
              </template>
            </v-data-table>
          </y-col>
        </y-row>
      </template>
    </y-card>
    <y-modal
      :show-modal="wipModal"
      title="Work In Progress List"
      icon="mdi-package"
      @close-modal="wipModal = false"
    >
      <template #content>
        <!-- :selected-work-in-progress="selectedWorkInProgress" -->
        <modal-packing-w-i-p @add-selected="selectWorkInProgress" />
      </template>
    </y-modal>

    <y-modal
      :show-modal="productModal"
      title="Pruduct List"
      icon="mdi-package"
      @close-modal="productModal = false"
    >
      <template #content>
        <modal-product
          :selected-product="packingPayload.packing_details.map((m: { product_id: number }) => m.product_id)"
          @add-selected-product="addSelectedProduct"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useProductStore } from "~/stores/master/product.store";
import { useWorkInProgressStore } from "~/stores/production/work-in-progress.store";
import type { WipResponse } from "~/types/work-in-progress.types";
import type { PackingDetailPayload } from "~/types/delivery/packing.type";
import { usePackingStore } from "~/stores/delivery/packing.store";

const wipStore = useWorkInProgressStore();
const packingStore = usePackingStore();
const { packingPayload } = storeToRefs(packingStore);
const productStore = useProductStore();
const productModal = ref(false);
const wipModal = ref(false);
const theme = useTheme();
const toast = useToast();
const headers = ref([
  { title: "No.", key: "index", sortable: false, align: "center" },
  { title: "Reference", key: "reference", align: "center" },
  { title: "Customer PO No.", key: "customer_po", align: "center" },
  { title: "Customer Style", key: "buyer_style", align: "center" },
  { title: "HS Code", key: "hs_code", align: "center" },
  {
    title: "Product Information",
    align: "center",
    children: [
      { title: "Product Code", key: "product_code", align: "center" },
      { title: "Product Name", key: "product_name", align: "center" },
      { title: "Unit", key: "unit", align: "center" },
    ],
  },
  { title: "Print Info", key: "print_info", align: "center" },
  { title: "Plastic Type", key: "plastic_type", align: "center" },
  {
    title: "Specification",
    align: "center",
    children: [
      { title: "Thick", key: "thick", align: "center" },
      { title: "Width", key: "width", align: "center" },
      { title: "Gusset", key: "gus", align: "center" },
      { title: "Length", key: "length", align: "center" },
      { title: "Flap", key: "flap", align: "center" },
      { title: "Under Gusset", key: "under_gusset", align: "center" },
      { title: "Tape", key: "tape", align: "center" },
      { title: "Print", key: "print", align: "center" },
    ],
  },
  { title: "Sealing Qty", key: "ref_qty", align: "center" },
  { title: "OUT Qty", key: "out_qty", align: "center", width: "150" },
  { title: "Balance Qty", key: "balance_qty", align: "center" },
  { title: "Price", key: "price", align: "center", width: "150px" },
  { title: "Total", key: "total", align: "center" },
  { title: "Remark", key: "remark", align: "center" },
  { title: "Action", key: "action", sortable: false, align: "center" },
]);

const addSelectedProduct = async (ids: number[]) => {
  const uniqueIds = Array.from(new Set(ids));
  const products = await Promise.all(
    uniqueIds.map((id) => productStore.getProductByIdData(id))
  );
  console.log("products", products);

  products.forEach((res) => {
    if (
      !packingPayload.value.packing_details.some(
        (d: { product_id: number }) => d.product_id === res.product_id
      )
    ) {
      packingPayload.value.packing_details.push({
        wip_detail_id: null,
        product_id: res.product_id,
        packing_detail_qty: 0,
        packing_detail_price: res.product_price ?? 0,
        packing_detail_remarks: null,
        static_payload: {
          wip_number: null,
          product_code: res.product_code,
          product_name: res.product_name,
          unit_name: res.unit?.common_code_name || "-",
          so_detail_print_info: null,
          plastic_type_name: null,
          so_detail_thick: null,
          so_detail_width: null,
          so_detail_gusset: null,
          so_detail_length: null,
          so_detail_flap: null,
          so_detail_under_gusset: null,
          so_detail_seal_tape: null,
          so_detail_print: null,
          so_detail_qty: null,
          so_detail_buyer_style: null,
          so_customer_po_number: null,
          reff_number: null,
          hs_code: res.hs_code.common_code_name,
          wip_process_sealing_qty: null,
        },
      });
    }
  });

  await nextTick();

  productModal.value = false;
};

const selectWorkInProgress = async (ids: number[]) => {
  // Ambil ID lama yang sudah ada di payload
  const existingIds = new Set(
    packingPayload.value.packing_details.map((d) => d.wip_detail_id)
  );

  // Filter hanya ID yang belum ada
  const newIds = ids.filter((id) => !existingIds.has(id));

  if (newIds.length === 0) {
    wipModal.value = false;
    return;
  }
  const promises = newIds.map((id) => wipStore.getWipByIdData(id));
  const wipResponses: WipResponse[] = await Promise.all(promises);
  console.log("wipResponses", wipResponses);

  if (wipResponses.length > 0) {
    const firstWip = wipResponses[0];

    packingPayload.value.wip_id = firstWip.wip_id;
    packingPayload.value.customer_id = firstWip.so_customer_id;
    packingPayload.value.brand_id = firstWip.so_brand_id ?? null;
    packingPayload.value.work_place_id = firstWip.so_work_place_id;
  }

  const details: PackingDetailPayload[] = wipResponses.flatMap((wip) =>
    wip.wip_details.map((d) => ({
      wip_detail_id: d.wip_detail_id,
      product_id: d.product_id,
      packing_detail_qty: 0, // default, user edit di table
      packing_detail_price: d.so_detail_unit_price ?? 0, // bisa pakai default harga
      packing_detail_remarks: null,
      static_payload: {
        product_code: d.product_code,
        product_name: d.product_name,
        unit_name: d.unit_name,
        so_detail_print_info: d.so_detail_print_info,
        plastic_type_name: d.plastic_type_name,
        so_detail_thick: d.so_detail_thick,
        so_detail_width: d.so_detail_width,
        so_detail_gusset: d.so_detail_gusset,
        so_detail_length: d.so_detail_length,
        so_detail_flap: d.so_detail_flap,
        so_detail_under_gusset: d.so_detail_under_gusset,
        so_detail_seal_tape: d.so_detail_seal_tape,
        so_detail_print: d.so_detail_print,
        so_detail_qty: d.so_detail_qty,
        so_detail_buyer_style: d.so_detail_buyer_style,
        so_customer_po_number: wipResponses[0].so_customer_po_number,
        reff_number: wipResponses[0].wip_number,
        hs_code: d.product_hs_code,
        wip_process_sealing_qty: d.wip_process_sealing_qty,
      },
    }))
  );

  // masukkan ke payload utama
  packingPayload.value.packing_details.push(...details);

  wipModal.value = false;
};

const removeDetail = (i: number) => {
  packingPayload.value.packing_details.splice(i, 1);
};

const duplicateDetail = (i: number) => {
  if (packingPayload.value.wip_id) {
    toast.warning("Duplicate", "Cant duplicate when WIP selected");
    return;
  }
  const detail = packingPayload.value.packing_details[i];
  if (detail) {
    packingPayload.value.packing_details.splice(i + 1, 0, {
      ...detail,
      wip_detail_id: null, // duplikat dianggap baru
    });
  }
};

watch(
  () =>
    packingPayload.value.packing_details.map(
      (d) => d.static_payload?.wip_process_sealing_qty
    ),
  (newVals) => {
    packingPayload.value.packing_details.forEach((d, i) => {
      d.packing_detail_qty = newVals[i] ?? 0;
    });
  },
  { immediate: true, deep: true }
);

const selectedWorkInProgress = computed(() => {
  return Array.from(
    new Set(
      packingPayload.value.packing_details
        .map((d) => d.wip_detail_id)
        .filter((id): id is number => !!id) // hanya ambil id valid
    )
  );
});
</script>
