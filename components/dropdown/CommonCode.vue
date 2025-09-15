<template>
  <v-autocomplete
    v-model="internalValue"
    :label="compLabel"
    :items="options"
    :loading="loading"
    :item-value="itemValue"
    :item-title="itemTitle"
    :clearable="clearable"
    :return-object="returnObject"
    :disabled="disabled"
    hide-details="auto"
    :density="'compact'"
    :variant="'outlined'"
    :rules="rules"
    aria-autocomplete="none"
    :placeholder="placeholder"
    autocomplete="off"
    :required="required"
  />
</template>

<script setup lang="ts">
import { commonCodeMapper } from "@/utils/mappers/common-code.mappers";
import type { ApiResponse } from "~/types";
type RuleFn = (value: unknown) => true | string;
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
    type: [String, Number, Object, null] as PropType<
      string | number | Record<string, any> | null
    >,
    default: null,
  },
  returnObject: {
    type: Boolean,
    default: true,
  },
  itemValue: {
    type: String,
    default: "id",
  },
  itemTitle: {
    type: String,
    default: "name",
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
});

// defineEmits(['update:modelValue'])
const emit = defineEmits<{
  (
    e: "update:modelValue",
    value: string | number | Record<string, any> | null
  ): void;
  (e: "update-id", id: number | null): void;
}>();

const api = useApi();
const options = ref<unknown[]>([]);
const loading = ref(false);
// const search = ref('')
// let timeout: ReturnType<typeof setTimeout>
const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const fetchOptions = async (keyword?: string) => {
  loading.value = true;
  try {
    const params = {
      common_code_name: keyword || undefined,
      common_category_code: props.categoryCode?.toUpperCase(),
      limit: 100,
      page: 1,
    };
    const res = await api.get<ApiResponse<unknown[]>>(
      "/api/v1/master/common-codes",
      params
    );
    options.value = res.data.map(commonCodeMapper);

    if (!props.returnObject && props.modelValue) {
      const selected = (options.value as any[]).find(
        (o) => o[props.itemTitle] === props.modelValue
      );
      if (selected) {
        emit("update-id", selected[props.itemValue]);
      }
    } else if (props.returnObject && props.modelValue) {
      emit("update-id", (props.modelValue as any)[props.itemValue] ?? null);
    }
  } catch (err) {
    console.error("Failed fetching options", err);
  } finally {
    loading.value = false;
  }
};

watch(internalValue, (val) => {
  if (props.returnObject) {
    emit("update-id", val ? (val as any)[props.itemValue] ?? null : null);
  } else {
    const selected = (options.value as any[]).find(
      (o) => o[props.itemTitle] === val
    );
    emit("update-id", selected ? selected[props.itemValue] : null);
  }
});

// const onSearch = (val: string) => {
//   search.value = val
// }

// watch(search, (val) => {
//   if (timeout) clearTimeout(timeout)
//   timeout = setTimeout(() => {
//     fetchOptions(val)
//   }, props.debounce)
// })

// watch(
//   () => props.categoryCode,
//   () => fetchOptions(),
//   { immediate: true },
// )
// watch(
//   () => props.modelValue,
//   async (val) => {
//     // Cek jika returnObject = false dan modelValue tidak kosong
//     if (!val || props.returnObject) return
//     const exist = options.value.find((opt: any) => opt[props.itemValue] === val)
//     if (exist) return

//     loading.value = true
//     try {
//       const res = await api.get<ApiResponse<unknown>>(
//         `/api/v1/master/common-codes/${val}`, // endpoint get by ID
//       )
//       const mapped = commonCodeMapper(res.data)
//       options.value = [...options.value, mapped]
//     }
//     catch (err) {
//       console.error('Failed fetching single data by ID', err)
//     }
//     finally {
//       loading.value = false
//     }
//   },
//   { immediate: true },
// )

const compLabel = computed(() => {
  if (!props.label) return "";

  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`;
  }

  return props.label;
});

onMounted(() => {
  fetchOptions();
});
</script>

<style>
.v-input__details,
.v-messages,
.v-messages__message {
  @apply !p-0  !my-[-4px];
}
</style>
