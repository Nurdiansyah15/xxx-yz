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
    title: "Packing No.",
    key: "packingNo",
  },
  {
    title: "Customer",
    key: "customer",
  },
  {
    title: "Brand",
    key: "brand",
  },
  {
    title: "Packing Date",
    key: "packingDate",
  },
  {
    title: "Workplace",
    key: "workplace",
  },
  {
    title: "Warehouse",
    key: "warehouse",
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
    title: "Action",
    key: "action",
  },
];
</script>
<style></style>
