<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<template>
  <v-autocomplete
    v-model:search-input="search"
    :label="label"
    :items="options"
    :loading="loading"
    :item-value="itemValue"
    :item-title="itemTitle"
    :clearable="clearable"
    :return-object="returnObject"
    :disabled="disabled"
    :model-value="modelValue"
    :density="'compact'"
    :variant="'outlined'"
    @update:search="onSearch"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>

<script setup lang="ts">
import { useApi } from '@/composables/useApi'
import { commonCodeMapper } from '@/utils/mappers/common-code.mappers'
import { ref, watch } from 'vue'
import type { ApiResponse } from '~/types'

interface Props {
  label?: string
  categoryCode: string
  modelValue: any
  returnObject?: boolean
  itemValue?: string
  itemTitle?: string
  clearable?: boolean
  disabled?: boolean
  debounce?: number
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Select option',
  returnObject: true,
  itemValue: 'id',
  itemTitle: 'name',
  clearable: true,
  disabled: false,
  debounce: 500,
})

const emit = defineEmits(['update:modelValue'])

const api = useApi()
const options = ref<unknown[]>([])
const loading = ref(false)
const search = ref('')
let timeout: ReturnType<typeof setTimeout>

const fetchOptions = async (keyword?: string) => {
  loading.value = true
  try {
    const params = {
      common_code_name: keyword || undefined,
      common_category_code: props.categoryCode,
      limit: 5,
      page: 1,
    }
    const res = await api.get<ApiResponse<unknown[]>>('/api/v1/master/common-codes', params)
    options.value = res.data.map(commonCodeMapper)
  }
  catch (err) {
    console.error('Failed fetching options', err)
  }
  finally {
    loading.value = false
  }
}

const onSearch = (val: string) => {
  search.value = val
}

watch(search, (val) => {
  if (timeout) clearTimeout(timeout)
  timeout = setTimeout(() => {
    fetchOptions(val)
  }, props.debounce)
})

watch(
  () => props.categoryCode,
  () => fetchOptions(),
  { immediate: true },
)
</script>
