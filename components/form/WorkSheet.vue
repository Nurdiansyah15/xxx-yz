<template>
  <y-card
    title="WorkSheet Information"
    class="mb-6"
  >
    <template #content>
      <v-row dense>
        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.customerName"
            label="Customer Name"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.brandName"
            label="Brand Name"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.customerPONo"
            label="Customer PO No."
          />
        </v-col>

        <v-col
          cols="12"
          md="4"
        >
          <y-date-picker
            v-model="form.orderDate"
            label="Order Date"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-date-picker
            v-model="form.deliveryDate"
            label="Delivery Date"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.orderType"
            label="Order Type"
          />
        </v-col>

        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.woNo"
            label="WO No."
            readonly
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-date-picker
            v-model="form.woDate"
            label="WO Date"
          />
        </v-col>

        <v-col
          cols="12"
          md="4"
        >
          <dropdown-common-code
            v-model="form.workplace"
            label="Workplace"
            category-code="WORKPLACE"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-input
            v-model="form.machineNo"
            label="Machine No."
          />
        </v-col>

        <v-col
          cols="12"
          md="4"
        >
          <y-date-picker
            v-model="form.scheduleStart"
            label="Schedule Start Date"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <y-date-picker
            v-model="form.scheduleEnd"
            label="Schedule End Date"
          />
        </v-col>

        <v-col
          cols="12"
          md="4"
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
        density="comfortable"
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
        <template #item.action="{ item }">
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
</template>

<script setup>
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
  // Logic to remove item from the list
  console.log('Remove item:', item)
}
</script>

<style></style>
