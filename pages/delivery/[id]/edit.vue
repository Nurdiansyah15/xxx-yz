<template>
  <main>
    <page-header
      title="Edit Packing / Delivery Order"
      subtitle="Fill all packign information data"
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
      <form-delivery-packing />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { usePackingStore } from "~/stores/delivery/packing.store";

const packingStore = usePackingStore();
const { loading, packingPayload } = storeToRefs(packingStore);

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

  if (packingPayload.value.packing_details.length == 0) {
    toast.error("Validation", "Please add at least one item");
    return;
  }

  if (
    packingPayload.value.packing_details.every((d) => d.packing_detail_qty <= 0)
  ) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await packingStore.updatePacking(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await packingStore.getPackingById(id);
});
</script>
