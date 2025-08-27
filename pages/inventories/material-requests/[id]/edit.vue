<template>
  <main>
    <page-header
      title="Edit Material Request"
      subtitle="Fill all material request information data"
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

const route = useRoute();
const id = Number(route.params?.id || 0);
const materialRequestStore = useMaterialRequestStore();
const { payload, loading } = storeToRefs(materialRequestStore);
const toast = useToast();
const formRef = ref<VForm>();
const formValid = ref(false);

const onSave = async () => {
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

  await materialRequestStore.update(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await materialRequestStore.getById(id);
});
</script>
