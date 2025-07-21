<template>
  <v-autocomplete
    v-model="model"
    v-model:search="search"
    :label="label"
    :placeholder="placeholder"
    :items="props.items"
    :item-title="itemTitle"
    :item-value="itemValue"
    :clearable="clearable"
    hide-details="auto"
    :loading="loading"
    density="compact"
    variant="outlined"
    :rules="rules"
    :return-object="returnObject"
    @update:model-value="$emit('update:modelValue', $event)"
    @click:clear="onClear"
    @update:search="onSearch"
    @update:search-input="onSearch"
  />
</template>

<script lang="ts" setup>
import type { PropType } from "vue";
import { computed, ref } from "vue";

type Item = Record<string, unknown>;
type RuleFn = (value: unknown) => true | string;

const props = defineProps({
  modelValue: {
    type: [String, Number, Object, null] as PropType<string | number | Item | null>,
    default: null,
  },
  items: {
    type: Array as PropType<Item[]>,
    default: () => [],
  },
  itemTitle: {
    type: String,
    default: "name",
  },
  returnObject: {
    type: Boolean,
    default: true,
  },
  itemValue: {
    type: String,
    default: "id",
  },
  loading: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: "Role",
  },
  placeholder: {
    type: String,
    default: "Select Role",
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  hideDetails: {
    type: Boolean,
    default: true,
  },
  rules: {
    type: Array as PropType<RuleFn[]>,
    default: () => [],
  },
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number | Item | null): void;
  (e: "search", keyword: string): void;
}>();

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const search = ref("");

const onSearch = (val: string) => {
  search.value = val
  emit("search", val)
}

const onClear = () => {
  emit('update:modelValue', null)
  emit('search', '')
}
</script>
