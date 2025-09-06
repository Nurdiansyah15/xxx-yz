<template>
  <main>
    <page-header
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          disabled: !formValid,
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

<script setup lang="ts">
import { VForm } from "vuetify/components";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";
const toast = useToast();

const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const invInStore = useInventoryInStore();
const { inventoryInPayload } = storeToRefs(invInStore);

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

  await invInStore.save();
};

onMounted(() => {
  inventoryInPayload.value.inv_in_detail = [];
  formRef.value?.resetValidation();
  formRef.value?.reset();
});
</script>
