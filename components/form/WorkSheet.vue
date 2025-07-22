<template>
  <y-card title="WorkSheet Information" class="mb-6">
    <template #content>
      <v-row dense>
        <v-col cols="12" md="4">
          <y-input label="Customer Name" v-model="form.customerName" />
        </v-col>
        <v-col cols="12" md="4">
          <y-input label="Brand Name" v-model="form.brandName" />
        </v-col>
        <v-col cols="12" md="4">
          <y-input label="Customer PO No." v-model="form.customerPONo" />
        </v-col>

        <v-col cols="12" md="4">
          <y-date-picker label="Order Date" v-model="form.orderDate" />
        </v-col>
        <v-col cols="12" md="4">
          <y-date-picker label="Delivery Date" v-model="form.deliveryDate" />
        </v-col>
        <v-col cols="12" md="4">
          <y-input label="Order Type" v-model="form.orderType" />
        </v-col>

        <v-col cols="12" md="4">
          <y-input label="WO No." v-model="form.woNo" readonly />
        </v-col>
        <v-col cols="12" md="4">
          <y-date-picker label="WO Date" v-model="form.woDate" />
        </v-col>

        <v-col cols="12" md="4">
          <dropdown-common-code
            label="Workplace"
            v-model="form.workplace"
            category-code="WORKPLACE" />
        </v-col>
        <v-col cols="12" md="4">
          <y-input label="Machine No." v-model="form.machineNo" />
        </v-col>

        <v-col cols="12" md="4">
          <y-date-picker
            label="Schedule Start Date"
            v-model="form.scheduleStart" />
        </v-col>
        <v-col cols="12" md="4">
          <y-date-picker label="Schedule End Date" v-model="form.scheduleEnd" />
        </v-col>

        <v-col cols="12" md="4">
          <y-input label="Shift" v-model="form.shift" />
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
        <template #item.action="{item}">
          <v-btn icon @click="removeItem(item)">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </template>
      </v-data-table-server>
    </template>
  </y-card>
</template>
<script setup>
const form = ref({
  customerName: "",
  brandName: "",
  customerPONo: "",
  orderDate: "",
  deliveryDate: "",
  orderType: "",
  woNo: "",
  woDate: "",
  workplace: "",
  machineNo: "",
  scheduleStart: "",
  scheduleEnd: "",
  shift: "",
});
const productHeaders = ref([
  {title: "No.", key: "no", align: "center", width: "50px"},
  {title: "Buyer Style", key: "buyerStyle"},

  {
    title: "Product Information",
    align: "center",
    children: [
      {title: "Product Code", key: "productCode"},
      {title: "Product Name", key: "productName"},
      {title: "Unit", key: "unit"},
    ],
  },

  {title: "Print Info", key: "printInfo"},
  {title: "Plastic Type", key: "plasticType"},

  {
    title: "Specification",
    align: "center",
    children: [
      {title: "Thick", key: "thick"},
      {title: "Width", key: "width"},
      {title: "Gusset", key: "gusset"},
      {title: "Length", key: "length"},
      {title: "Flap", key: "flap"},
      {title: "Under Gusset", key: "underGusset"},
      {title: "Tape", key: "tape"},
      {title: "Print", key: "specPrint"}, // beda dari Print Info
    ],
  },

  {title: "Con / Kg", key: "conPerKg"},
  {title: "Qty Order", key: "qtyOrder"},
  {title: "Upload Attachment", key: "attachment"},
  {title: "Remark", key: "remark"},
  {title: "Action", key: "action", align: "center", sortable: false},
]);
const removeItem = (item) => {
  // Logic to remove item from the list
  console.log("Remove item:", item);
};
</script>
<style></style>
