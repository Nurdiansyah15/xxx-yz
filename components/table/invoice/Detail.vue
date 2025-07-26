<template>
  <v-data-table-server
    class="mb-2 border border-zinc-300"
    density="comfortable"
    sticky
    :header-props="{
      class: 'bg-primary text-white whitespace-nowrap border border-zinc-300',
    }"
    :row-props="{
      class: 'whitespace-nowrap border-b border-zinc-200',
    }"
    :cell-props="{
      class: 'border-x border-zinc-200 px-2 py-2',
    }"
    height="47vh"
    :headers="headers"
    :items="[]"
    :items-length="0"
    :loading="false"
    :item-value="'id'"
    :items-per-page-options="[10, 20, 50, 100]"
    loading-text="Loading... Please wait"
    @update:page="(page) => {}"
    @update:items-per-page="(n) => {}">
  </v-data-table-server>
</template>
<script setup lang="ts">
const headers = <any>[
  {
    title: "Status",
    key: "status",
    align: "center",
  },
  //Packing NO, Customer, Brand, Packing Date, workplace, warehouse, currency, exc Rate, Vat, subtotal, Discount,PPhm Acttion
  {
    title: "Invoice No.",
    key: "packingNo",
  },
  {
    title: "Customer",
    key: "customer",
  },
  {
    title: "Brand Name",
    key: "brand",
  },
  {
    title: "Invoice Date",
    key: "packingDate",
  },
  {
    title: "Workplace",
    key: "workplace",
  },
  {
    title: "Shipping Address",
    key: "shippingAddress",
  },
  {
    title: "Currency",
    key: "currency",
  },
  {
    title: "Exc. Rate",
    key: "exchangeRate",
  },
  {
    title: "Vat",
    key: "vat",
  },
  {
    title: "Subtotal",
    key: "subtotal",
  },
  {
    title: "Discount",
    key: "discount",
  },
  {
    title: "Pph",
    key: "pph",
  },{
    title: "Total",
    key: "total",
  },
  {
    title: "Action",
    key: "action",
  },
];
</script>
<style></style>
