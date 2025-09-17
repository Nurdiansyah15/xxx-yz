<template>
  <main>
    <page-header
      title="Register Quotation"
      subtitle="Fill all quotation information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          loading: loading,
          disabled: !formValid,
        },
        {
          label: 'Go To List',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/order/quotations',
        },
      ]"
    />

    <v-form ref="formRef" v-model="formValid" @submit.prevent>
      <form-quotation />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useQuotationStore } from "~/stores/order/quotation.store";

const quoStore = useQuotationStore();
const { payload, loading } = storeToRefs(quoStore);
const formRef = ref<InstanceType<typeof VForm>>();
const formValid = ref(false);
const toast = useToast();

const onSave = async () => {
  const result = await formRef.value?.validate();

  if (result?.valid) {
    const detailLength = payload.value.quotation_details.length;
    const hasQty = payload.value.quotation_details.every(
      (d) => d.quo_detail_qty > 0
    );

    if (detailLength == 0) {
      toast.error("Validation", "Please add at least one product");
      return;
    }

    if (!hasQty) {
      toast.error("Validation", "Please add at least one quantity");
      return;
    }

    await quoStore.save();
  } else {
    toast.error("Validation", "Please input all required fields");
  }
};

onMounted(() => {
  formRef.value?.resetValidation();

  payload.value = {
    quo_no: null,
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    quo_buyer_style: null,
    quo_date: null,
    quo_expired: null,
    quo_markup_percent: 1,
    quo_exchange_rate: 0,
    quo_remarks: null,
    quotation_details: [],
    vat_id: null,
    quo_use_vat: false,
    status_id: null,
  };
});
</script>
