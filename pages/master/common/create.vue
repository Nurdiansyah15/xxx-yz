<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      class="mb-4"
      :title="`Register ${selectedCategory?.name || ''}`"
      subtitle="Fill all HS code information data"
      @on-save="onSave"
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
