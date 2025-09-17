<template>
  <main>
    <page-header
      class="sticky -top-5 z-50 bg-white dark:bg-zinc-800"
      title="REGISTER INVOICE"
      subtitle="Fill All Invoice Information Data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'primary',
          click: save,
        },
        {
          label: 'View List',
          icon: 'mdi-view-list',
          color: 'secondary',
          to: '/sales/invoice/',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-sales-invoice />
    </v-form>
  </main>
</template>

<script setup lang="ts">
import type { VForm } from "vuetify/components";
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";

const formRef = ref<InstanceType<typeof VForm>>();
const toast = useToast();
const formValid = ref(false);
const salesInvoiceStore = useSalesInvoiceStore();
const { salesInvoicePayload } = storeToRefs(salesInvoiceStore);
const save = async () => {
  const result = await formRef.value?.validate();

  if (result?.valid) {
    const detailLength = salesInvoicePayload.value.sales_invoice_details.length;

    const hasQty = salesInvoicePayload.value.sales_invoice_details.every(
      (d) => d.sales_invoice_detail_qty > 0
    );

    if (detailLength == 0) {
      toast.error("Validation", "Please add at least one product");
      return;
    }

    if (!hasQty) {
      toast.error("Validation", "Please add at least one quantity");
      return;
    }

    await salesInvoiceStore.saveSalesInvoice();
  } else {
    toast.error("Validation", "Please input all required fields");
  }
};

onMounted(() => {
  salesInvoicePayload.value.sales_invoice_exchange_rate = 0;
  salesInvoicePayload.value.sales_invoice_details = [];
  formRef.value?.resetValidation();
  formRef.value?.reset();
});
</script>
