<template>
  <main>
    <page-header
      title="Work In Progress"
      subtitle="Manage your work in progress"
      :actions="[
        {
          label: 'Export Excel',
          icon: 'mdi-file-export',
          color: 'secondary',
        },
      ]"
    />

    <y-card title="Filter Search">
      <template #content>
        <div class="grid grid-cols-12 gap-4">
          <!-- Baris 1 -->
          <y-autocomplete
            label="Date Type"
            clear
            :items="[
              'Order Date',
              'Delivery Date',
              'Schedule Start Date',
              'Schedule End Date',
            ]"
            class="col-span-2"
          />
          <y-date-picker
            label="Start Date"
            class="col-span-2"
          />
          <y-date-picker
            label="End Date"
            class="col-span-2"
          />
          <y-input
            label="Customer PO No."
            class="col-span-3"
          />
          <y-input
            label="Customer Name"
            class="col-span-3"
          />

          <!-- Baris 2 -->
          <y-input
            label="Product Code"
            class="col-span-2"
          />
          <y-input
            label="Product Name"
            class="col-span-2"
          />
          <y-autocomplete
            label="Unit"
            clear
            :items="['Pcs', 'Pack', 'Kg']"
            class="col-span-2"
          />
          <y-autocomplete
            label="Status"
            clear
            :items="['Open', 'In Progress', 'Completed', 'Canceled']"
            class="col-span-2"
          />
          <y-input
            label="Global Search"
            class="col-span-4"
          />

          <!-- Tombol -->
          <div class="col-span-12 flex justify-end gap-2">
            <v-btn
              color="grey-lighten-2"
              prepend-icon="mdi-magnify"
              elevation="0"
            >
              Search
            </v-btn>
            <v-btn
              color="grey-darken-1"
              prepend-icon="mdi-refresh"
              elevation="0"
            >
              Clear
            </v-btn>
          </div>
        </div>
      </template>
    </y-card>

    <y-card
      title="List Work In Progress"
      class="mt-2"
    >
      <template #content>
        <v-data-table-server
          class="mb-2 border-none"
          density="comfortable"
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
          sticky
          hover
          height="53vh"
          :headers="headers"
          :items="items"
          :items-length="items.length"
          :loading="false"
          :item-value="'id'"
          :items-per-page-options="[10, 20, 50, 100]"
          loading-text="Loading... Please wait"
          @update:page="(page) => {}"
          @click:row="(item) => goToDetail(item)"
          @update:items-per-page="(n) => {}"
        >
          <template #item.status="{ item }">
            <div class="text-center">
              <v-chip
                density="comfortable"
                size="small"
                :color="item.status === 'Completed' ? 'green' : 'orange'"
                variant="flat"
              >
                {{ item.status }}
              </v-chip>
            </div>
          </template>
        </v-data-table-server>
      </template>
    </y-card>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const headers = ref<any>([
  { title: '#', key: 'no', align: 'center' },
  { title: 'WO No.', key: 'woNo' },
  { title: 'Schedule Start Date', key: 'scheduleStartDate' },
  { title: 'Schedule End Date', key: 'scheduleEndDate' },
  { title: 'Order Date', key: 'orderDate' },
  { title: 'Delivery Date', key: 'deliveryDate' },
  { title: 'Customer PO No.', key: 'customerPoNo' },
  { title: 'Customer Name', key: 'customerName' },
  { title: 'Product Code', key: 'productCode' },
  { title: 'Product Name', key: 'productName' },
  { title: 'Unit', key: 'unit' },
  { title: 'Qty Order', key: 'qtyOrder' },
  { title: 'Status', key: 'status' },
  { title: 'Action', key: 'action', sortable: false, align: 'center' },
])

const onDelete = (id: number) => {}
const goToDetail = (item: any) => {
  navigateTo(`/product-management/work-in-progress/${item.id}`)
}
const items = ref([
  {
    id: 1,
    no: 1,
    woNo: 'WO-001',
    scheduleStartDate: '2025-07-01',
    scheduleEndDate: '2025-07-05',
    orderDate: '2025-06-25',
    deliveryDate: '2025-07-10',
    customerPoNo: 'PO-1001',
    customerName: 'PT. Sinar Abadi',
    productCode: 'P-001',
    productName: 'Plastic Bottle',
    unit: 'Pcs',
    qtyOrder: 1000,
    status: 'Open',
  },
  {
    id: 2,
    no: 2,
    woNo: 'WO-002',
    scheduleStartDate: '2025-07-02',
    scheduleEndDate: '2025-07-06',
    orderDate: '2025-06-26',
    deliveryDate: '2025-07-11',
    customerPoNo: 'PO-1002',
    customerName: 'CV. Makmur Jaya',
    productCode: 'P-002',
    productName: 'Glass Jar',
    unit: 'Pack',
    qtyOrder: 500,
    status: 'In Progress',
  },
  {
    id: 3,
    no: 3,
    woNo: 'WO-003',
    scheduleStartDate: '2025-07-03',
    scheduleEndDate: '2025-07-07',
    orderDate: '2025-06-27',
    deliveryDate: '2025-07-12',
    customerPoNo: 'PO-1003',
    customerName: 'PT. Global Teknik',
    productCode: 'P-003',
    productName: 'Metal Cap',
    unit: 'Kg',
    qtyOrder: 250,
    status: 'Completed',
  },
  {
    id: 4,
    no: 4,
    woNo: 'WO-004',
    scheduleStartDate: '2025-07-04',
    scheduleEndDate: '2025-07-08',
    orderDate: '2025-06-28',
    deliveryDate: '2025-07-13',
    customerPoNo: 'PO-1004',
    customerName: 'UD. Sukses Selalu',
    productCode: 'P-004',
    productName: 'Plastic Lid',
    unit: 'Pcs',
    qtyOrder: 1200,
    status: 'Canceled',
  },
])
</script>
