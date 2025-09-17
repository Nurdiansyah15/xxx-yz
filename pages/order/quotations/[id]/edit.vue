<template>
  <main>
    <page-header
      title="Update Quotation"
      subtitle="Fill all quotation information data"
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

const route = useRoute();
const id = Number(route.params?.id || 0);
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

    await quoStore.update(id);
  } else {
    toast.error("Validation", "Please input all required fields");
  }
};

onMounted(async () => {
  formRef.value?.resetValidation();

  await quoStore.getById(id);
});
</script>
