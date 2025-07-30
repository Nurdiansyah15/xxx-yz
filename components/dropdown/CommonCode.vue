<template>
  <v-autocomplete
    v-model:search-input="search"
    :label="compLabel"
    :items="options"
    :loading="loading"
    :item-value="itemValue"
    :item-title="itemTitle"
    :clearable="clearable"
    :return-object="returnObject"
    :disabled="disabled"
    :model-value="modelValue"
    hide-details="auto"
    :density="'compact'"
    :variant="'outlined'"
    :rules="rules"
    aria-autocomplete="none"
    :placeholder="placeholder"
    autocomplete="off"
    :required="required"
    @update:search="onSearch"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>

<script setup lang="ts">
import { useApi } from '@/composables/useApi'
import { commonCodeMapper } from '@/utils/mappers/common-code.mappers'
import { ref, watch } from 'vue'
import type { ApiResponse } from '~/types'

type RuleFn = (value: unknown) => true | string
// Langsung define props
const props = defineProps({
  label: {
    type: String,
    default: undefined,
  },
  categoryCode: {
    type: String,
    required: true,
  },
  modelValue: {
    type: null,
    required: false,
  },
  returnObject: {
    type: Boolean,
    default: true,
  },
  itemValue: {
    type: String,
    default: 'id',
  },
  itemTitle: {
    type: String,
    default: 'name',
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  debounce: {
    type: Number,
    default: 500,
  },
  rules: {
    type: Array as PropType<RuleFn[]>,
    default: () => [],
  },
  required: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: undefined,
  },
})

defineEmits(['update:modelValue'])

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
    const res = await api.get<ApiResponse<unknown[]>>(
      '/api/v1/master/common-codes',
      params,
    )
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
watch(
  () => props.modelValue,
  async (val) => {
    // Cek jika returnObject = false dan modelValue tidak kosong
    if (!val || props.returnObject) return
    const exist = options.value.find((opt: any) => opt[props.itemValue] === val)
    if (exist) return

    loading.value = true
    try {
      const res = await api.get<ApiResponse<unknown>>(
        `/api/v1/master/common-codes/${val}`, // endpoint get by ID
      )
      const mapped = commonCodeMapper(res.data)
      options.value = [...options.value, mapped]
    }
    catch (err) {
      console.error('Failed fetching single data by ID', err)
    }
    finally {
      loading.value = false
    }
  },
  { immediate: true },
)

const compLabel = computed(() => {
  if (!props.label) return ''

  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`
  }

  return props.label
})
</script>

<style>
.v-input__details, .v-messages, .v-messages__message {
  @apply !p-0  !my-[-4px];
}
</style>
