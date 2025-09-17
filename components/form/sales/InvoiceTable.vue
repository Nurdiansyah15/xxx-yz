<template>
  <div>
    <y-card title="Invoice Information" class="mt-[-10px]">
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
                  @click="packingModal = true"
                  :disabled="
                    salesInvoicePayload.sales_invoice_details.length > 0
                  "
                >
                  Packing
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
                  @click="salesModal = true"
                  :disabled="
                    salesInvoicePayload.sales_invoice_details.some(
                      (d) =>
                        d.sales_invoice_id !== null &&
                        d.sales_invoice_id !== undefined
                    )
                  "
                >
                  Sales Order
                </v-btn>
              </div>
            </div>
          </y-col>
          <y-col cols="12">
            <v-data-table
              density="compact"
              hover
              :headers="headers"
              :items="salesInvoicePayload.sales_invoice_details"
              item-value="sales_invoice_id"
              :header-props="{
                class:
                  'bg-primary !whitespace-nowrap text-zinc-100 border border-zinc-300',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hide-default-footer
              class="mb-2 rounded"
              style="min-height: 200px; max-height: 60vh; height: auto"
            >
              <!-- Static payload -->
              <template #item.reference="{ item }">
                {{ item.static_payload?.reff_number || "-" }}
              </template>
              <template #item.so_customer_po_number="{ item }">
                {{ item.static_payload?.so_customer_po_number || "-" }}
              </template>
              <template #item.so_detail_buyer_style="{ item }">
                {{ item.static_payload?.so_detail_buyer_style || "-" }}
              </template>
              <template #item.product_code="{ item }">
                {{ item.static_payload?.product_code || "-" }}
              </template>
              <template #item.product_name="{ item }">
                {{ item.static_payload?.product_name || "-" }}
              </template>
              <template #item.unit_name="{ item }">
                {{ item.static_payload?.unit_name || "-" }}
              </template>
              <template #item.so_detail_print_info="{ item }">
                {{ item.static_payload?.so_detail_print_info }}
              </template>
              <template #item.so_detail_thick="{ item }">
                {{ item.static_payload?.so_detail_thick || "-" }}
              </template>
              <template #item.so_detail_width="{ item }">
                {{ item.static_payload?.so_detail_width || "-" }}
              </template>
              <template #item.so_detail_gusset="{ item }">
                {{ item.static_payload?.so_detail_gusset || "-" }}
              </template>
              <template #item.so_detail_length="{ item }">
                {{ item.static_payload?.so_detail_length || "-" }}
              </template>
              <template #item.so_detail_flap="{ item }">
                {{ item.static_payload?.so_detail_flap || "-" }}
              </template>
              <template #item.so_detail_under_gusset="{ item }">
                {{ item.static_payload?.so_detail_under_gusset || "-" }}
              </template>
              <template #item.so_detail_seal_tape="{ item }">
                {{ item.static_payload?.so_detail_seal_tape ? "Yes" : "No" }}
              </template>
              <template #item.so_detail_print="{ item }">
                {{ item.static_payload?.so_detail_print || "-" }}
              </template>
              <template #item.so_detail_qty="{ item }">
                {{ item.static_payload?.so_detail_qty || "-" }}
              </template>
              <template #item.packing_number="{ item }">
                {{ item.static_payload?.packing_number || "-" }}
              </template>
              <template #item.packing_date="{ item }">
                {{ item.static_payload?.packing_date || "-" }}
              </template>
              <template #item.packing_detail_qty="{ item }">
                {{ item.static_payload?.packing_detail_qty || "-" }}
              </template>
              <template #item.so_detail_price_sales="{ item }">
                {{ item.static_payload?.so_detail_price_sales || "-" }}
              </template>

              <!-- Editable fields -->
              <template #item.sales_invoice_detail_qty="{ item }">
                <div style="min-width: 130px">
                  <y-currency
                    v-model="item.sales_invoice_detail_qty"
                    placeholder="Out Qty"
                    :precision="0"
                  />
                </div>
              </template>
              <template #item.sales_invoice_detail_price="{ item }">
                <div style="min-width: 130px">
                  <y-currency
                    v-model="item.sales_invoice_detail_price"
                    placeholder="Price"
                    :precision="3"
                    class="w-full"
                  />
                </div>
              </template>

              <!-- Calculated -->
              <template #item.total="{ item }">
                <div style="min-width: 130px">
                  {{
                    formatNumber(
                      item.sales_invoice_detail_qty *
                        item.sales_invoice_detail_price
                    )
                  }}
                </div>
              </template>

              <!-- Remark -->
              <template #item.sales_invoice_detail_remarks="{ item }">
                <div style="min-width: 140px">
                  <y-input
                    v-model="item.sales_invoice_detail_remarks"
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
      :show-modal="packingModal"
      title="Packing List"
      icon="mdi-package"
      @close-modal="packingModal = false"
    >
      <template #content>
        <!-- :selected-work-in-progress="selectedWorkInProgress" -->
        <modal-packing @add-selected="selectPacking" />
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
          :selected-sales="Array.from(new Set(salesInvoicePayload.sales_invoice_details?.map((m:any) => m?.so_detail_id || 0)))"
          @add-selected="addSelectedSales"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useProductStore } from "~/stores/master/product.store";
import type { PackingResponse } from "~/types/delivery/packing.type";
import { usePackingStore } from "~/stores/delivery/packing.store";
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";
import type { SalesInvoiceDetailPayload } from "~/types/sales/invoice.type";
import { useSalesStore } from "~/stores/order/sales.store";
import type { SalesOrder } from "~/types/order/sales.types";

const packingStore = usePackingStore();
const salesStore = useSalesStore();
const salesInvoiceStore = useSalesInvoiceStore();
const productStore = useProductStore();
const { salesInvoicePayload } = storeToRefs(salesInvoiceStore);
const packingModal = ref(false);
const salesModal = ref(false);
const theme = useTheme();
const toast = useToast();
const headers = ref([
  {
    title: "Reference No.",
    key: "reference",
    align: "center",
    sortable: false,
  },
  {
    title: "Customer PO No.",
    key: "so_customer_po_number",
    align: "center",
    sortable: false,
  },
  {
    title: "Customer Style",
    key: "so_detail_buyer_style",
    align: "center",
    sortable: false,
  },
  {
    title: "Product Information",
    align: "center",
    sortable: false,
    children: [
      { title: "Product Code", key: "product_code", align: "center" },
      { title: "Product Name", key: "product_name", align: "center" },
      { title: "Unit", key: "unit_name", align: "center" },
    ],
  },
  { title: "Print Info", key: "so_detail_print_info", align: "center" },
  {
    title: "Specification",
    align: "center",
    children: [
      { title: "Thick", key: "so_detail_thick", align: "center" },
      { title: "Width", key: "so_detail_width", align: "center" },
      { title: "Gusset", key: "so_detail_gusset", align: "center" },
      { title: "Length", key: "so_detail_length", align: "center" },
      { title: "Flap", key: "so_detail_flap", align: "center" },
      { title: "Under Gusset", key: "so_detail_under_gusset", align: "center" },
      { title: "Tape", key: "so_detail_seal_tape", align: "center" },
      { title: "Print", key: "so_detail_print", align: "center" },
    ],
  },
  {
    title: "Order Information",
    align: "center",
    sortable: false,
    children: [
      { title: "Qty", key: "so_detail_qty", align: "center", sortable: false },
      {
        title: "Price Sales",
        key: "so_detail_price_sales",
        align: "center",
        sortable: false,
      },
    ],
  },
  {
    title: "Packing /DO Information",
    align: "center",
    sortable: false,
    children: [
      {
        title: "Packing/DO No.",
        key: "packing_number",
        align: "center",
        sortable: false,
      },
      { title: "Date", key: "packing_date", align: "center", sortable: false },
      {
        title: "Qty Packing",
        key: "packing_detail_qty",
        align: "center",
        sortable: false,
      },
    ],
  },
  {
    title: "Invoice Information",
    align: "center",
    sortable: false,
    children: [
      {
        title: "Qty Invoice",
        key: "sales_invoice_detail_qty",
        align: "center",
        sortable: false,
      },
      {
        title: "Price Sales",
        key: "sales_invoice_detail_price",
        align: "center",
        sortable: false,
      },
      {
        title: "Total",
        key: "total",
        align: "center",
        sortable: false,
      },
    ],
  },
  {
    title: "Remark",
    key: "sales_invoice_detail_remarks",
    align: "center",
    sortable: false,
  },
  { title: "Action", key: "action", align: "center", sortable: false },
]);

const addSelectedSales = async (ids: number[]) => {
  const existingIds = new Set(
    salesInvoicePayload.value.sales_invoice_details.map(
      (d) => d.sales_invoice_id
    )
  );

  // Filter hanya ID yang belum ada
  const newIds = ids.filter((id) => !existingIds.has(id));

  if (newIds.length === 0) {
    salesModal.value = false;
    return;
  }
  const promises = newIds.map((id) => salesStore.getByIdData(id));
  const salesResponses: SalesOrder[] = await Promise.all(promises);

  console.log("packingResponses", salesResponses);

  if (salesResponses.length > 0) {
    const firstPacking = salesResponses[0];

    salesInvoicePayload.value.customer_id = firstPacking.buyer_id;
    salesInvoicePayload.value.brand_id = firstPacking.brand_id ?? null;
    salesInvoicePayload.value.work_place_id = firstPacking.work_place_id;
    salesInvoicePayload.value.sales_order_id = firstPacking.sales_order_id;
    salesInvoicePayload.value.pph_id = firstPacking.pph_id ?? null;
    salesInvoicePayload.value.packing_id = null;
  }

  const details: SalesInvoiceDetailPayload[] = [];
  for (const sales of salesResponses) {
    for (const d of sales.sales_order_details) {
      // ambil product data dari productStore
      const product = await productStore.getProductByIdData(d.product_id);
      console.log("product", product);

      details.push({
        sales_invoice_id: 0, // default 0, akan diisi backend
        packing_detail_id: null,
        so_detail_id: d.so_detail_id ?? 0,
        sales_invoice_detail_qty: d.so_detail_qty ?? 0,
        sales_invoice_detail_price: d.so_detail_price_sales ?? 0,
        sales_invoice_detail_remarks: d.so_detail_remark ?? null,
        static_payload: {
          product_code: product.product_code,
          product_name: product.product_name,
          unit_name: product.unit?.common_code_name || "-",
          so_detail_print_info: d.so_detail_print_info,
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
          so_customer_po_number: sales.sales_order_customer_po_number,
          reff_number: sales.sales_order_number,
          so_detail_price_sales: d.so_detail_price_sales ?? 0,
        },
      });
    }
  }

  // masukkan ke payload utama
  salesInvoicePayload.value.sales_invoice_details.push(...details);

  await nextTick();

  salesModal.value = false;
};

const selectPacking = async (ids: number[]) => {
  // Ambil ID lama yang sudah ada di payload
  const existingIds = new Set(
    salesInvoicePayload.value.sales_invoice_details.map(
      (d) => d.sales_invoice_id
    )
  );

  // Filter hanya ID yang belum ada
  const newIds = ids.filter((id) => !existingIds.has(id));

  if (newIds.length === 0) {
    packingModal.value = false;
    return;
  }
  const promises = newIds.map((id) => packingStore.getPackingByIdData(id));
  const packingResponses: PackingResponse[] = await Promise.all(promises);

  console.log("packingResponses", packingResponses);

  if (packingResponses.length > 0) {
    const firstPacking = packingResponses[0];

    salesInvoicePayload.value.customer_id = firstPacking.so_customer_id;
    salesInvoicePayload.value.brand_id = firstPacking.so_brand_id ?? null;
    salesInvoicePayload.value.work_place_id = firstPacking.so_work_place_id;
    salesInvoicePayload.value.sales_order_id = firstPacking.so_id;
    salesInvoicePayload.value.pph_id = firstPacking.pph_id ?? null;
    salesInvoicePayload.value.packing_id =
      newIds.length === 1 ? newIds[0] : null;
  }

  const details = packingResponses.flatMap((packing) =>
    packing.packing_details.map(
      (d): SalesInvoiceDetailPayload => ({
        sales_invoice_id: 0, // default 0, akan diisi backend ketika insert
        packing_detail_id: d.packing_detail_id,
        so_detail_id: d.so_detail_id ?? 0,
        sales_invoice_detail_qty: d.packing_detail_qty ?? 0, // default ambil dari packing qty
        sales_invoice_detail_price: d.packing_detail_price ?? 0,
        sales_invoice_detail_remarks: d.packing_detail_remarks ?? null,
        static_payload: {
          product_code: d.product_code,
          product_name: d.product_name,
          unit_name: d.product_unit ?? "-",
          so_detail_print_info: d.so_detail_print_info,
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
          so_customer_po_number: packingResponses[0].so_customer_po_number,
          reff_number: packingResponses[0].packing_number,
          packing_number: packingResponses[0].packing_number,
          packing_date: packingResponses[0].packing_date,
          packing_detail_qty: d.packing_detail_qty ?? 0,
          so_detail_price_sales: d.so_detail_price_sales ?? 0,
        },
      })
    )
  );

  // masukkan ke payload utama
  salesInvoicePayload.value.sales_invoice_details.push(...details);

  packingModal.value = false;
};

const removeDetail = (i: number) => {
  salesInvoicePayload.value.sales_invoice_details.splice(i, 1);
};

const duplicateDetail = (i: number) => {
  if (salesInvoicePayload.value.packing_id) {
    toast.warning("Duplicate", "Cant duplicate when packing selected");
    return;
  }
  const detail = salesInvoicePayload.value.sales_invoice_details[i];
  if (detail) {
    salesInvoicePayload.value.sales_invoice_details.splice(i + 1, 0, {
      ...detail,
      sales_invoice_id: 0, // duplikat dianggap baru
    });
  }
};

const selectedWorkInProgress = computed(() => {
  return Array.from(
    new Set(
      salesInvoicePayload.value.sales_invoice_details
        .map((d) => d.sales_invoice_id)
        .filter((id): id is number => !!id) // hanya ambil id valid
    )
  );
});
</script>
