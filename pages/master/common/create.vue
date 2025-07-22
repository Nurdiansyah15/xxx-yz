<template>
  <main>
    <master-tab />

    <common-tab />

    <page-header
      :title="`Register ${selectedCategory?.name || ''}`"
      :subtitle="`Fill all ${selectedCategory?.name || ''} information data`"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/common',
        },
      ]"
    />

    <v-progress-linear
      v-if="loading"
      indeterminate
      color="primary"
      class="mb-2"
      height="3"
    />

    <form-master-common-code ref="formRef" />
  </main>
</template>

<script lang="ts" setup>
import { useCommonCategoryStore } from '@/stores/master/common-category.store'
import { useCommonCodeStore } from '@/stores/master/common-code.store'
import { storeToRefs } from 'pinia'

const formRef = ref()
const loading = ref(false)

const commonCategoryStore = useCommonCategoryStore()
const { selectedCategory } = storeToRefs(commonCategoryStore)

const commonCodeStore = useCommonCodeStore()

const onSave = async () => {
  const formData = formRef.value.getFormData()
  loading.value = true

  try {
    await commonCodeStore.createCommonCode(formData)
    navigateTo('/master/common')
  }
  catch (error) {
    console.error('Create Common Code failed:', error)
  }
  finally {
    loading.value = false
  }
}
</script>
