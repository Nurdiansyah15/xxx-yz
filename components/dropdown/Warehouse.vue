<template>
  <v-autocomplete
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
  // modelValue: {
  //   type: null,
  //   required: false,
  // },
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

const api = useApi();
const options = ref<unknown[]>([]);
const loading = ref(false);
// const search = ref('')
// let timeout: ReturnType<typeof setTimeout>

const fetchOptions = async (keyword?: string) => {
  loading.value = true;
  try {
    const params = {
      warehouse_name: keyword || undefined,
      // common_category_code: props.categoryCode?.toUpperCase(),
      limit: 100,
      page: 1,
    };
    const res = await api.get<ApiResponse<unknown[]>>(
      "/api/v1/master/warehouses",
      params
    );

    options.value = res.data;
    console.log("options", options.value[0]);
    
  } catch (err) {
    console.error("Failed fetching options", err);
  } finally {
    loading.value = false;
  }
};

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
