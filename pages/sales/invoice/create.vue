<template>
  <main>
    <page-header
      class="sticky -top-5 z-50 bg-white dark:bg-zinc-800"
      title="REGISTER PACKING/DELIVERY ORDER"
      subtitle="Packing and Delivery Order"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'primary',
          to: '/packing/create',
        },
        {
          label: 'Clear',
          icon: 'mdi-delete',
          color: 'gray',
          to: '/packing',
        },
        {
          label: 'Export',
          icon: 'mdi-download',
          color: 'info',
          to: '/packing',
        },
        {
          label: 'View List',
          icon: 'mdi-view-list',
          color: 'secondary',
          to: '/packing',
        },
      ]"
    />
    <y-card title="Packing / Delivery Order Information">
      <template #content>
        <v-row dense>
          <!-- Packing / Delivery Order Information -->
          <v-col
            cols="12"
            md="3"
          >
            <y-input
              v-model="form.invoiceNO"
              label="Invoice Np."
              readonly
            />
          </v-col>
          <v-col
            cols="12"
            md="3"
          >
            <y-date-picker
              v-model="form.packingDate"
              label="Packing Date"
            />
          </v-col>

          <!-- Customer Information -->
          <v-col
            cols="12"
            md="3"
          >
            <dropdown-customer
              v-model="form.customer"
              label="Customer Name"
            />
          </v-col>
          <v-col
            cols="12"
            md="3"
          >
            <dropdown-common-code
              v-model="form.brand"
              category-code="BRAND"
              label="Brand Name"
            />
          </v-col>

          <!-- Workplace Information -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="form.workplace"
              label="Workplace"
              category-code="WORKPLACE"
            />
          </v-col>

          <!-- Warehouse Information -->
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="form.warehouse"
              label="Warehouse"
              category-code="WAREHOUSE"
            />
          </v-col>

          <v-col
            cols="12"
            md="2"
          >
            <dropdown-common-code
              v-model="form.currency"
              label="Currency"
              category-code="CURRENCY"
            />
          </v-col>
          <v-col
            cols="12"
            md="2"
          >
            <dropdown-exchange-rate
              v-model="form.exchangeRate"
              label="Exchange Rate"
            />
          </v-col>
          <v-col
            cols="12"
            md="2"
          >
            <v-select
              :items="[
                'Invoiced',
                'In Progress',
                'Delivered',
                'Completed',
                'Cancelled',
              ]"
              label="Status"
              density="compact"
              variant="outlined"
              dense
            />
          </v-col>
        </v-row>
      </template>
    </y-card>
    <modal-invoice-packing v-model:is-open="showPackingModal" />
    <modal-invoice-sales-order v-model:is-open="showSalesOrderModal" />
    <y-card
      title="Product Information"
      class="mt-4"
    >
      <template #content>
        <div class="d-flex flex-column gap-2 mb-4">
          <div class="d-flex ga-2">
            <v-btn
              variant="outlined"
              prepend-icon="mdi-file-document-outline"
              @click="toggleModalWIP"
            >
              SALES ORDER
            </v-btn>
            <v-btn
              variant="outlined"
              prepend-icon="mdi-truck-delivery-outline"
              @click="toggleModalProduct"
            >
              PACKING / DO
            </v-btn>
          </div>
        </div>
        <v-data-table-server
          class="mb-2 border border-zinc-300"
          density="compact"
          sticky
          :header-props="{
            class:
              'bg-primary text-white whitespace-nowrap border border-zinc-300',
          }"
          :row-props="{
            class: 'whitespace-nowrap border-b border-zinc-200',
          }"
          :cell-props="{
            class: 'border-x border-zinc-200 px-2 py-2',
          }"
          :headers="productHeaders"
          :items="[]"
          :items-length="0"
          :loading="false"
          :item-value="'id'"
          :items-per-page-options="[10, 20, 50, 100]"
          loading-text="Loading... Please wait"
          @update:page="(page) => {}"
          @update:items-per-page="(n) => {}"
        />
      </template>
    </y-card>

    <v-container fluid>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <v-textarea
            v-model="remarks"
            label="Remarks"
            variant="outlined"
            rows="4"
          />
        </v-col>

        <!-- Summary -->
        <v-col
          cols="12"
          md="6"
        >
          <v-card flat>
            <v-row align="end">
              <!-- USD Section -->
              <v-col cols="6">
                <div class="text-subtitle2 font-weight-bold mb-2">
                  SUMMARY INFORMATION
                </div>

                <v-row>
                  <v-col cols="7">
                    Total Qty
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ totalQty }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7">
                    Sub Total (USD)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ subTotalUSD }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7">
                    Discount (USD)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ discountUSD }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7">
                    VAT (USD)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ vatUSD }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="7">
                    PPH (USD)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ vatUSD }}
                  </v-col>
                </v-row>
                <v-btn
                  block
                  color="primary"
                  class="mt-2"
                >
                  Grand Total (USD) {{ grandTotalUSD }}
                </v-btn>
              </v-col>

              <v-col cols="6">
                <!-- <div class="text-subtitle2 font-weight-bold mb-6">
&nbsp
                </div> -->
                <v-row>
                  <v-col cols="7">
                    Sub Total (IDR)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ subTotalIDR }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7">
                    Discount (IDR)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ discountIDR }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="7">
                    VAT (IDR)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ vatIDR }}
                  </v-col>
                </v-row>
                <v-row>
                  <v-col cols="7">
                    PPH (USD)
                  </v-col>
                  <v-col
                    cols="5"
                    class="text-right"
                  >
                    {{ vatUSD }}
                  </v-col>
                </v-row>
                <v-btn
                  block
                  color="primary"
                  class="mt-2"
                >
                  Grand Total (IDR) {{ grandTotalIDR }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </main>
</template>

<script setup lang="ts">
const form = reactive({
  invoiceNO: 'PACKING-0102030405',
  packingDate: '',
  customer: '',
  brand: '',
  workplace: '',
  warehouse: '',
  currency: '',
  exchangeRate: '',
})

const productHeaders = [
  { title: 'No.', key: 'no', align: 'start', sortable: false },
  { title: 'Reference No.', key: 'referenceNo', align: 'start', sortable: false },
  {
    title: 'Customer PO No.',
    key: 'customerPoNo',
    align: 'start',
    sortable: false,
  },
  { title: 'Buyer Style', key: 'buyerStyle', align: 'start', sortable: false },
  { title: 'HS Code', key: 'hsCode', align: 'start', sortable: false },
  {
    title: 'Product Information',
    align: 'center',
    sortable: false,
    children: [
      {
        title: 'Product Code',
        key: 'productCode',
        align: 'start',
        sortable: false,
      },
      {
        title: 'Product Name',
        key: 'productName',
        align: 'start',
        sortable: false,
      },
      { title: 'Unit', key: 'unit', align: 'start', sortable: false },
    ],
  },
  { title: 'Print Info', key: 'printInfo', align: 'start', sortable: false },
  { title: 'Plastic Type', key: 'plasticType', align: 'start', sortable: false },
  {
    title: 'Specification',
    align: 'center',
    sortable: false,
    children: [
      { title: 'Thick', key: 'thick', align: 'start', sortable: false },
      { title: 'Width', key: 'width', align: 'start', sortable: false },
      { title: 'Gusset', key: 'gusset', align: 'start', sortable: false },
      { title: 'Length', key: 'length', align: 'start', sortable: false },
      { title: 'Flap', key: 'flap', align: 'start', sortable: false },
      {
        title: 'Under Gusset',
        key: 'underGusset',
        align: 'start',
        sortable: false,
      },
      { title: 'Tape', key: 'tape', align: 'start', sortable: false },
      { title: 'Print', key: 'print', align: 'start', sortable: false },
    ],
  },
  {
    title: 'Reference Qty',
    key: 'referenceQty',
    align: 'start',
    sortable: false,
  },
  { title: 'Out Qty', key: 'outQty', align: 'start', sortable: false },
  { title: 'Balance Qty', key: 'balanceQty', align: 'start', sortable: false },
  { title: 'Price', key: 'price', align: 'start', sortable: false },
  { title: 'Total', key: 'total', align: 'start', sortable: false },
  { title: 'Remark', key: 'remark', align: 'start', sortable: false },
  { title: 'Action', key: 'action', align: 'start', sortable: false },
]
const remarks = ref('')
const showPackingModal = ref(false)
const showSalesOrderModal = ref(false)
const totalQty = ref(0)
const subTotalUSD = ref(0)
const discountUSD = ref(0)
const vatUSD = ref(0)
const grandTotalUSD = ref(0)

const subTotalIDR = ref(0)
const discountIDR = ref(0)
const vatIDR = ref(0)
const grandTotalIDR = ref(0)
const toggleModalProduct = () => {
  showPackingModal.value = !showPackingModal.value
}
const toggleModalWIP = () => {
  showSalesOrderModal.value = !showSalesOrderModal.value
}
</script>
