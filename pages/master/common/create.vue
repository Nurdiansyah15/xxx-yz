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
          loading: loading,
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

const commonCategoryStore = useCommonCategoryStore()
const { selectedCategory } = storeToRefs(commonCategoryStore)

const commonCodeStore = useCommonCodeStore()
const { loading } = storeToRefs(commonCodeStore)

const onSave = async () => {
  const valid = await formRef.value?.validate()

  if (!valid) return
  const formData = formRef.value.getFormData()

  try {
    await commonCodeStore.createCommonCode(formData)
    navigateTo('/master/common')
  }
  catch (error) {
    console.error('Create Common Code failed:', error)
  }
  finally {
  }
}
</script>
