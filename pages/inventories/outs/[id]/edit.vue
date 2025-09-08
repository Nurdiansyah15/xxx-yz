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

          loading: loading,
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
    <v-form ref="formRef" v-model="formValid">
      <form-inventory-out />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useInventoryOutStore } from "~/stores/inventory/inventory-out.store";

const invOutStore = useInventoryOutStore();
const { loading, inventoryOutPayload } = storeToRefs(invOutStore);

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

  await invOutStore.update(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await invOutStore.getById(id);
});
</script>
