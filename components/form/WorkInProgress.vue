import { useWorkInProgressStore } from '../../stores/work-in-progress.store';
<template>
  <main>
    <v-form
      ref="form"
      lazy-validation
    >
      <y-card
        title="WORK IN PROGRESS INFORMATION"
        class="mb-6"
      >
        <template #content>
          <v-row dense>
            <!-- 🟦 WIP INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.woNo"
                label="WIP No."
                readonly
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-date-picker
                v-model="form.woDate"
                label="WIP Date"
              />
            </v-col>

            <!-- 🟩 CUSTOMER INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.customerName"
                label="Customer Name"
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.brandName"
                label="Brand Name"
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.customerPONo"
                label="Customer PO No."
              />
            </v-col>

            <!-- 🟨 WORKPLACE INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <dropdown-common-code
                v-model="form.workplace"
                label="Workplace"
                category-code="WORKPLACE"
              />
            </v-col>

            <!-- 🟥 ORDER INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-date-picker
                v-model="form.orderDate"
                label="Order Date"
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-date-picker
                v-model="form.deliveryDate"
                label="Delivery Date"
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.orderType"
                label="Order Type"
              />
            </v-col>

            <!-- 🟫 SCHEDULE INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-date-picker
                v-model="form.scheduleStart"
                label="Schedule Start Date"
              />
            </v-col>
            <v-col
              cols="12"
              md="3"
            >
              <y-date-picker
                v-model="form.scheduleEnd"
                label="Schedule End Date"
              />
            </v-col>

            <!-- 🟪 MACHINE INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.machineNo"
                label="Machine No."
              />
            </v-col>

            <!-- ⬜ SHIFT INFORMATION -->
            <v-col
              cols="12"
              md="3"
            >
              <y-input
                v-model="form.shift"
                label="Shift"
              />
            </v-col>
          </v-row>
        </template>
      </y-card>

      <y-card title="Product Information">
        <template #content>
          <v-data-table-server
            class="mb-2 border border-zinc-300"
            density="compact"
            sticky
            :header-props="{
              class:
                'bg-primary text-white whitespace-nowrap border border-zinc-30 h-12',
            }"
            :row-props="{
              class: 'whitespace-nowrap border-b border-zinc-200',
            }"
            :cell-props="{
              class: 'border-x border-zinc-200 px-2 py-2',
            }"
            fixed-header
            :headers="productHeaders"
            :items="[]"
          >
            <template #[`item.action`]="{ item }">
              <v-btn
                icon
                @click="removeItem(item)"
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </template>
          </v-data-table-server>
        </template>
      </y-card>

      <y-card
        title="WIP Process"
        class="mt-4"
      >
        <template #content>
          <div class="text-sm text-gray-500 mb-2">
            WIP PROCESS INFORMATION
          </div>
          <div
            class="flex justify-between items-center border p-2 rounded mb-2 bg-gray-50"
          >
            <div class="text-base font-semibold flex items-center gap-2">
              <v-icon
                color="primary"
                @click="addWIPProcess"
              >
                mdi-plus-box
              </v-icon>
              ADD WIP PROCESS
            </div>
          </div>
          <v-data-table-server
            class="mb-2 border border-zinc-300"
            density="compact"
            sticky
            :header-props="{
              class:
                'bg-primary text-white whitespace-nowrap border border-zinc-30 h-12',
            }"
            :row-props="{
              class: 'whitespace-nowrap border-b border-zinc-200',
            }"
            :cell-props="{
              class: 'border-x border-zinc-200 px-2 py-2',
            }"
            fixed-header
            :headers="wipProcessHeaders"
            :items-length="wipProcessList.length"
            :items="wipProcessList"
            :items-per-page="10"
          >
            <template #[`item.no`]="{ index }">
              {{ index + 1 }}
            </template>
            <template #[`item.date`]="{ item }">
              <y-date-picker v-model="item.date" />
            </template>
            <template #[`item.productionType`]="{ item }">
              <dropdown-common-code
                v-model="item.productionType"
                category-code="IOTYPE"
                label="Production Type"
              />
            </template>
            <template #[`item.qty`]="{ item }">
              <y-input
                v-model="item.qty"
                type="number"
              />
            </template>
            <template #[`item.unit`]="{ item }">
              <dropdown-common-code
                v-model="item.unit"
                category-code="UNIT"
                label="Unit"
              />
            </template>
            <template #[`item.action`]="{ index }">
              <v-btn
                density="compact"
                size="x-small"
                icon
                @click="removeWIPProcess(index)"
              >
                <v-icon color="red">
                  mdi-close
                </v-icon>
              </v-btn>
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-form>
  </main>
</template>

<script setup>
import { useWorkInProgressStore } from '@/stores/work-in-progress.store'

const workInProgressStore = useWorkInProgressStore()
const { wipProcessList } = storeToRefs(workInProgressStore)
const addWIPProcess = () => {
  workInProgressStore.addWIPProcess()
}
const removeWIPProcess = (index) => {
  workInProgressStore.removeWIPProcess(index)
}
const form = ref({
  customerName: '',
  brandName: '',
  customerPONo: '',
  orderDate: '',
  deliveryDate: '',
  orderType: '',
  woNo: '',
  woDate: '',
  workplace: '',
  machineNo: '',
  scheduleStart: '',
  scheduleEnd: '',
  shift: '',
})
const wipProcessHeaders = ref([
  { title: 'No.', key: 'no', align: 'center', width: '50px' },
  { title: 'WIP Date', key: 'date' },
  { title: 'Production Type', key: 'productionType' },
  { title: 'Qty', key: 'qty' },
  { title: 'Unit', key: 'unit' },
  { title: 'Action', key: 'action', align: 'center' },
])
const productHeaders = ref([
  { title: 'No.', key: 'no', align: 'center', width: '50px' },
  { title: 'Buyer Style', key: 'buyerStyle' },

  {
    title: 'Product Information',
    align: 'center',
    children: [
      { title: 'Product Code', key: 'productCode' },
      { title: 'Product Name', key: 'productName' },
      { title: 'Unit', key: 'unit' },
    ],
  },

  { title: 'Print Info', key: 'printInfo' },
  { title: 'Plastic Type', key: 'plasticType' },

  {
    title: 'Specification',
    align: 'center',
    children: [
      { title: 'Thick', key: 'thick' },
      { title: 'Width', key: 'width' },
      { title: 'Gusset', key: 'gusset' },
      { title: 'Length', key: 'length' },
      { title: 'Flap', key: 'flap' },
      { title: 'Under Gusset', key: 'underGusset' },
      { title: 'Tape', key: 'tape' },
      { title: 'Print', key: 'specPrint' }, // beda dari Print Info
    ],
  },

  { title: 'Con / Kg', key: 'conPerKg' },
  { title: 'Qty Order', key: 'qtyOrder' },
  { title: 'Upload Attachment', key: 'attachment' },
  { title: 'Remark', key: 'remark' },
  { title: 'Action', key: 'action', align: 'center', sortable: false },
])
const removeItem = (item) => {
  console.log('Remove item:', item)
}
</script>

<style></style>
