<template>
  <main>
    <page-header
      title="Edit Inventory In"
      subtitle="Fill all inventory in information data"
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
          to: '/inventories/ins',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-inventory-in />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

const invInStore = useInventoryInStore();
const { loading, inventoryInPayload } = storeToRefs(invInStore);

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

  if (inventoryInPayload.value.inv_in_detail.length == 0) {
    toast.error("Validation", "Please add at least one item");
    return;
  }

  if (
    inventoryInPayload.value.inv_in_detail.every(
      (d) => d.inv_in_detail_qty <= 0
    )
  ) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await invInStore.update(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await invInStore.getById(id);
});
</script>
