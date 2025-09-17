<template>
  <main>
    <page-header
      title="Edit Invoice"
      subtitle="Fill all invoice information data"
      :actions="[
        {
          label: 'Update',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          disabled: !formValid,
          loading: loading,
          type: 'submit',
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/delivery',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-sales-invoice />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";

const salesInvoiceStore = useSalesInvoiceStore();
const { loading, salesInvoicePayload } = storeToRefs(salesInvoiceStore);

const route = useRoute();
const id = Number(route.params?.id || 0);
const toast = useToast();
const formRef = ref<VForm>();
const formValid = ref(false);

const onSave = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (salesInvoicePayload.value.sales_invoice_details.length == 0) {
    toast.error("Validation", "Please add at least one item");
    return;
  }

  if (
    salesInvoicePayload.value.sales_invoice_details.every(
      (d) => d.sales_invoice_detail_qty <= 0
    )
  ) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await salesInvoiceStore.updateSalesInvoice(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await salesInvoiceStore.getSalesInvoiceById(id);
});
</script>
