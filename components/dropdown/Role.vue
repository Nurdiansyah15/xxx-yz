<script setup lang="ts">
import { useRoleStore } from "@/stores/master/role.store";
import type { RuleFn } from "../y/Input.vue";
import type { Role } from "~/types/master/role.types";

const props = defineProps<{
  modelValue: string | number | null | Role;
  rules?: RuleFn[];
  returnObject?: boolean;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string | number | null): void;
}>();

const roleStore = useRoleStore();
const { roles, loading } = storeToRefs(roleStore);

const search = ref("");
const timeout = ref<ReturnType<typeof setTimeout> | null>(null);

onMounted(async () => {
  if (!roles.value.length) {
    await roleStore.getRoles();
  }
});

const updateValue = (val: string | number | null) => {
  if (props.returnObject) {
    emit("update:modelValue", val);
  } else {
    const value =
      typeof val === "object" && val !== null
        ? (val as { id: string | number }).id
        : val;
    emit("update:modelValue", value);
  }
};

const onSearch = (val: string) => {
  search.value = val;
};

// Watch search and debounce API call
// watch(search, (val) => {
//   if (timeout.value) clearTimeout(timeout.value);

//   timeout.value = setTimeout(() => {
//     roleStore.filter.search = val;
//     console.log("Searching roles with:", val);

//     roleStore.getRoles();
//   }, 300);
// });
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
    @update:model-value="updateValue"
    @search="onSearch"
  />
</template>
