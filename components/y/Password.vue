<template>
  <v-text-field
    variant="outlined"
    density="compact"
    :append-inner-icon="passwordVisible ? 'mdi-eye' : 'mdi-eye-off'"
    :type="passwordVisible ? 'text' : 'password'"
    :clearable="clearable"
    :hide-details="hideDetails"
    :label="compLabel"
    :placeholder="placeholder"
    :rules="rules"
    @click:append-inner="passwordVisible = !passwordVisible"
  />
</template>

<script setup lang="ts">
const props = defineProps({
  label: {
    type: String as PropType<string>,
    default: null,
  },
  placeholder: {
    type: String as PropType<string>,
    default: null,
  },
  clearable: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  hideDetails: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  required: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  rules: {
    type: Array as PropType<Array<(v: any) => true | string>>,
    default: () => [],
  },
})

const compLabel = computed(() => {
  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`
  }

  return props.label
})

const passwordVisible = ref(false)
</script>
