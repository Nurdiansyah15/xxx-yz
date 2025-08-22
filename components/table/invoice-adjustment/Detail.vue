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
  { title: '#', key: 'no' },
  { title: 'Purchase Invoice Adjustment No.', key: 'invoiceAdjustmentNo' },
  { title: 'Supplier Name', key: 'supplierName' },
  { title: 'Purchase Invoice No.', key: 'purchaseInvoiceNo' },
  { title: 'Invoice Date', key: 'invoiceDate' },
  { title: 'Payment Date', key: 'paymentDate' },
  { title: 'Currency', key: 'currency' },
  { title: 'Exc. Rate', key: 'exchangeRate' },
  {
    title: 'Invoice Amount',
    align: 'center',
    children: [
      { title: 'Currency', key: 'invoiceCurrency' },
      { title: 'IDR', key: 'invoiceIdr' },
    ],
  },
    {
    title: 'Adjustment Amount',
    align: 'center',
    children: [
      { title: 'Currency', key: 'adjustCurrency' },
      { title: 'IDR', key: 'adjustIdr' },
    ],
  },
  { title: 'Bank Charge', key: 'bankCharge' },
  { title: 'Gain (IDR)', key: 'gainIdr' },
  { title: 'Loss (IDR)', key: 'lossIdr' },
  {
    title: 'Balance Amount',
    align: 'center',
    children: [
      { title: 'Currency', key: 'balanceCurrency' },
      { title: 'IDR', key: 'balanceIdr' },
    ],
  },
  {
    title: 'Balance Amount',
    align: 'center',
    children: [
      { title: 'Bank', key: 'balanceBank' },
      { title: 'Bank Book Name', key: 'balanceBankBook' },
      { title: 'Bank Book No.', key: 'balanceBankBookNo' },
    ],
  },
  { title: 'Voucher No.', key: 'voucherNo' },
]
</script>

<style></style>
