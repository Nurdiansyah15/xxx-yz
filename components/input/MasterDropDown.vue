<template>
  <v-autocomplete
    v-model="model"
    :label="label"
    :placeholder="placeholder"
    :items="items"
    :item-title="itemTitle"
    :item-value="itemValue"
    :clearable="clearable"
    :hide-details="hideDetails"
    :loading="loading"
    :density="'compact'"
    :variant="'outlined'"
    :rules="rules" />
</template>

<script lang="ts" setup>
type Item = Record<string, unknown>;

type RuleFn = (value: unknown) => true | string;

const props = defineProps({
  modelValue: {
    type: [String, Number, Object, null] as PropType<
      string | number | Item | null
    >,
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
    default: "",
  },
  placeholder: {
    type: String,
    default: "",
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
}>();

const model = computed({
  get: () => props.modelValue,
  set: (val: string | number | Item | null) => emit("update:modelValue", val),
});
</script>
