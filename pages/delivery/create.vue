<template>
  <main>
    <page-header
      class="sticky -top-10 z-50 bg-white dark:bg-zinc-800"
      title="REGISTER PACKING/DELIVERY ORDER"
      subtitle="Packing and Delivery Order"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: save,
          disabled: !formValid,
          type: 'submit',
        },
        {
          label: 'cancle',
          icon: 'mdi-plus',
          color: 'grey',
          to: '/delivery',
        },
      ]"
    />

    <v-form ref="formRef" v-model="formValid">
      <form-delivery-packing />
    </v-form>
  </main>
</template>

<script setup lang="ts">
import type { VForm } from "vuetify/components";
import { usePackingStore } from "~/stores/delivery/packing.store";

const formRef = ref<InstanceType<typeof VForm>>();
const toast = useToast();
const formValid = ref(false);
const packingStore = usePackingStore();
const { packingPayload } = storeToRefs(packingStore);
const save = async () => {
  const result = await formRef.value?.validate();

  if (result?.valid) {
    const detailLength = packingPayload.value.packing_details.length;

    const hasQty = packingPayload.value.packing_details.every(
      (d) => d.packing_detail_qty > 0
    );

    if (detailLength == 0) {
      toast.error("Validation", "Please add at least one product");
      return;
    }

    if (!hasQty) {
      toast.error("Validation", "Please add at least one quantity");
      return;
    }

    await packingStore.savePacking();
  } else {
    toast.error("Validation", "Please input all required fields");
  }
};

onMounted(() => {
  packingPayload.value.packing_exchange_rate = 0;
  packingPayload.value.packing_details = [];
  formRef.value?.resetValidation();
  formRef.value?.reset();
});
</script>
