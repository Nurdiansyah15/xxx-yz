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
          label: 'Back',
          icon: 'mdi-arrow-left',
          color: 'grey',
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          to: '/production/worksheet',
        },
      ]"
    />
    <form-production-work-sheet />
  </main>
</template>
