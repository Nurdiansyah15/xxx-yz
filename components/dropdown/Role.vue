<script setup lang="ts">
import { useRoleStore } from '@/stores/master/role.store';
import { storeToRefs } from 'pinia';
import { onMounted, ref, watch } from 'vue';

const props = defineProps<{
  modelValue: string | number | any | null
  rules?: any[]
  returnObject?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
}>()

const roleStore = useRoleStore()
const { roles, loading } = storeToRefs(roleStore)

const search = ref('')
const timeout = ref<ReturnType<typeof setTimeout> | null>(null)

onMounted(async () => {
  if (!roles.value.length) {
    await roleStore.getRoles()
  }
})

const updateValue = (val: string | number | any | null) => {
  if (props.returnObject) {
    emit('update:modelValue', val)
  } else {
    const value = typeof val === 'object' && val !== null ? val.id : val
    emit('update:modelValue', value)
  }
}


const onSearch = (val: string) => {
  search.value = val
}

// Watch search and debounce API call
watch(search, (val) => {
  if (timeout.value) clearTimeout(timeout.value)

  timeout.value = setTimeout(() => {
    roleStore.filter.search = val
    roleStore.getRoles()
  }, 300)
})
</script>

<template>
  <input-master-drop-down
    :model-value="modelValue"
    :items="roles"
    item-title="name"
    item-value="id"
    label="Role"
    :return-object="returnObject"
    placeholder="Select Role"
    :rules="rules"
    :loading="loading"
    @update:modelValue="updateValue"
    @search="onSearch"
  />
</template>
