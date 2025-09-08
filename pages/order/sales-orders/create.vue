<template>
  <main>
    <page-header
      title="Register Sales"
      subtitle="Fill all sales information data"
      :actions="[
        {
          label: 'Save',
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
          to: '/order/sales-orders',
        },
      ]"
    />

    <v-form ref="formRef" v-model="formValid">
      <form-sales />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useSalesStore } from "~/stores/sales/sales.store";

const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const salesStore = useSalesStore();
const toast = useToast();
const { payload, loading } = storeToRefs(salesStore);

const onSave = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (payload.value.sales_order_details.length == 0) {
    toast.error("Validation", "Please add at least one product");
    return;
  }

  if (payload.value.sales_order_details.every((d) => d.so_detail_qty <= 0)) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await salesStore.save();
};

onMounted(() => {
  formRef.value?.resetValidation();

  formRef.value?.reset();
  payload.value.quo_id = null;
  payload.value.sales_order_exchange_rate = 0;
  payload.value.sales_order_details = [];
});
</script>
