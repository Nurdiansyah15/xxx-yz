<template>
  <main>
    <page-header
      title="Update Sales"
      subtitle="Fill all sales information data"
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
import { useSalesStore } from "~/stores/order/sales.store";

const route = useRoute();
const id = Number(route.params?.id || 0);
const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const salesStore = useSalesStore();
const toast = useToast();
const { payload, loading } = storeToRefs(salesStore);

const onSave = async () => {
  if (payload.value.sales_order_details.length == 0) {
    toast.error("Error", "Please add at least one product");
    return;
  }

  if (payload.value.sales_order_details.every((d) => d.so_detail_qty <= 0)) {
    toast.error("Error", "Please add at least one quantity");
    return;
  }

  await salesStore.update(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();

  await salesStore.getById(id);
});
</script>
