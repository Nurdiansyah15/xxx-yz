<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useWorksheetStore } from "~/stores/production/worksheet.store";

const route = useRoute();
const id = Number(route.params?.id || 0);
const worksheetStore = useWorksheetStore();
const { payload, loading } = storeToRefs(worksheetStore);
const toast = useToast();
const formRef = ref<VForm>();
const formValid = ref(false);

const onSave = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (payload.value.worksheet_details.length == 0) {
    toast.error("Validation", "Please add at least one product");
    return;
  }

  await worksheetStore.update(id);
};

onMounted(async () => {
  formRef.value?.resetValidation();
  await worksheetStore.getById(id);
});
</script>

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
          to: '/production/worksheet',
        },
      ]"
    />
    <v-form ref="formRef" v-model="formValid">
      <form-production-work-sheet />
    </v-form>
  </main>
</template>
