<template>
  <main>
    <master-tab />
    <!-- <common-tab /> -->

    <page-header
      :title="`Edit ${selectedCategory?.name || ''}`"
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

    <form-master-common-code
      ref="formRef"
      disabled-category
      :model-value="commonData"
    />
  </main>
</template>

<script lang="ts" setup>
import { useCommonCategoryStore } from '@/stores/master/common-category.store'
import { useCommonCodeStore } from '@/stores/master/common-code.store'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import type { CommonCodePayload } from '~/types/master/common-code.types'

const formRef = ref()
const loading = ref(false)

const commonCategoryStore = useCommonCategoryStore()
const { selectedCategory } = storeToRefs(commonCategoryStore)
const commonCodeStore = useCommonCodeStore()
const commonId = Number(useRoute().params.id)
const commonData = ref<Partial<CommonCodePayload>>({})

onMounted(async () => {
  try {
    const data = await commonCodeStore.getCommonCodeById(commonId)
    commonData.value = {
      categoryId: data?.categoryId ?? 0,
      name: data?.name ?? '',
      description: data?.desc ?? '',
      isActive: data?.isActive ?? false,
      stringValue1: data?.stringValue1 ?? '',
      //   stringValue2: data?.stringValue2 ?? '',
      //   stringValue3: data?.stringValue3 ?? '',
      //   numberValue1: data?.numberValue1 ?? undefined,
      //   numberValue2: data?.numberValue2 ?? undefined,
      //   numberValue3: data?.numberValue3 ?? undefined,
      //   sortOrder: data?.sortOrder ?? undefined
    }
  }
  catch (error) {
    console.error('Get Common Code failed:', error)
  }
})
const onSave = async () => {
  const formData = formRef.value.getFormData()
  loading.value = true

  try {
    await commonCodeStore.updateCommonCode(commonId, formData)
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
