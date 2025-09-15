<template>
  <main>
    <page-header
      title="Register Purchase Requisition"
      subtitle="Fill all purchase requisition information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: save,
          disabled: !formValid,
          // roles: ['super_admin'],
          // permission: { module: 'master', action: 'create' },
          loading: loading,
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/purchases/requisitions',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-purchase-requisition />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import type { VForm } from "vuetify/components";
import { usePurchaseRequestStore } from "~/stores/purchase/purchase-request.store";

const formRef = ref<InstanceType<typeof VForm>>();
const toast = useToast();
const formValid = ref(false);
const requestStore = usePurchaseRequestStore();
const { payload, loading } = storeToRefs(requestStore);

const save = async () => {
  const result = await formRef.value?.validate();

  if (result?.valid) {
    const detailLength = payload.value.request_details.length;
    console.log("detailLength", detailLength);

    const hasQty = payload.value.request_details.every(
      (d) => d.req_detail_qty > 0
    );

    if (detailLength == 0) {
      toast.error("Validation", "Please add at least one product");
      return;
    }

    if (!hasQty) {
      toast.error("Validation", "Please add at least one quantity");
      return;
    }

    await requestStore.save();
  } else {
    toast.error("Validation", "Please input all required fields");
  }
};

onMounted(() => {
  requestStore.clearPayload();
  nextTick(() => {
    formRef.value?.resetValidation();
    formRef.value?.reset();
  });
});

</script>
