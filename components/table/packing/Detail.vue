<template>
  <v-data-table-server
    class="mb-2 border border-zinc-300"
    density="compact"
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
    @update:items-per-page="(n) => {}"
  />
</template>

<script setup lang="ts">
const headers = [
  { title: '#', key: 'no', align: 'center' },
  { title: 'Status', key: 'status', align: 'center' },
  { title: 'Packing No.', key: 'packingNo' },
  { title: 'Customer', key: 'customer' },
  { title: 'Brand Name', key: 'brandName' },
  { title: 'Customer PO No.', key: 'customerPoNo' },
  { title: 'Packing Date', key: 'packingDate' },
  { title: 'Workplace', key: 'workplace' },
  { title: 'Warehouse', key: 'warehouse' },
  { title: 'Currency', key: 'currency' },
  { title: 'Exchange Rate', key: 'exchangeRate' },
  { title: 'No', key: 'itemNo' },
  { title: 'Buyer Style', key: 'buyerStyle' },
  { title: 'HS Code', key: 'hsCode' },
  {
    title: 'Product Information',
    key: 'productInfo',
    align: 'center',
    children: [
      { title: 'Product Code', key: 'productCode' },
      { title: 'Product Name', key: 'productName' },
      { title: 'Units', key: 'units' },
      { title: 'Print Info', key: 'printInfo' },
      { title: 'Mono Plastic', key: 'monoPlastic' },
    ],
  },
  {
    title: 'Specification',
    key: 'specification',
    align: 'center',
    children: [
      { title: 'Thick', key: 'thick' },
      { title: 'Width', key: 'width' },
      { title: 'Gusset', key: 'gusset' },
      { title: 'Length', key: 'length' },
      { title: 'Flap', key: 'flap' },
      { title: 'Under Gusset', key: 'underGusset' },
      { title: 'Tape', key: 'tape' },
      { title: 'Print', key: 'print' },
    ],
  },
  { title: 'Unit Price', key: 'unitPrice' },
  { title: 'Reference Qty', key: 'referenceQty' },
  { title: 'Out Qty', key: 'outQty' },
  { title: 'Balance Qty', key: 'balanceQty' },
  { title: 'Grand Total (Currency)', key: 'grandTotalCurrency' },
  { title: 'Grand Total (IDR)', key: 'grandTotalIdr' },
  { title: 'Reference No.', key: 'referenceNo' },
  { title: 'Action', key: 'action' },
]
</script>

<style></style>
