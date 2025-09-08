<template>
  <main>
    <page-header
      title="Register inventory out"
      subtitle="Fill all inventory out information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'teal',
          click: onSave,
          type: 'submit',
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/inventories/outs',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Register inventory out"
      subtitle="Fill all inventory out information data"
      @on-save="onSave" /> -->
    <v-form ref="formRef" v-model="formValid">
      <form-inventory-out />
    </v-form>
  </main>
</template>

<script setup lang="ts">
import { VForm } from "vuetify/components";
import { useInventoryOutStore } from "~/stores/inventory/inventory-out.store";
const toast = useToast();

const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const invOutStore = useInventoryOutStore();
const { inventoryOutPayload } = storeToRefs(invOutStore);

const onSave = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (inventoryOutPayload.value.inv_out_detail.length == 0) {
    toast.error("Validation", "Please add at least one item");
    return;
  }

  if (
    inventoryOutPayload.value.inv_out_detail.every(
      (d) => d.inv_out_detail_qty <= 0
    )
  ) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await invOutStore.save();
};

onMounted(() => {
  inventoryOutPayload.value.inv_out_detail = [];
  formRef.value?.resetValidation();
  formRef.value?.reset();
});
</script>
