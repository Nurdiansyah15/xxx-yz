<template>
  <main>
    <page-header
      title="Register request material"
      subtitle="Fill all request material information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: save,
          disabled: !formValid,
          loading: loading,
          type: 'submit',
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/inventories/material-requests',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-inventory-material-request />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useMaterialRequestStore } from "~/stores/inventory/material-request.store";

const formRef = ref<InstanceType<typeof VForm>>();
const formValid = ref(false);
const materialRequestStore = useMaterialRequestStore();
const { payload, loading } = storeToRefs(materialRequestStore);
const toast = useToast();

const save = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (payload.value.req_material_detail.length == 0) {
    toast.error("Validation", "Please add at least one product");
    return;
  }

  if (
    payload.value.req_material_detail.every(
      (d) => d.req_material_detail_con_qty <= 0
    )
  ) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  if (
    payload.value.req_material_detail.every(
      (d) => d.req_material_detail_qty <= 0
    )
  ) {
    toast.error("Validation", "Please add at least one request quantity");
    return;
  }

  await materialRequestStore.save();
};

onMounted(() => {
  payload.value.req_material_detail = [];
  formRef.value?.resetValidation();
  formRef.value?.reset();
});
</script>
