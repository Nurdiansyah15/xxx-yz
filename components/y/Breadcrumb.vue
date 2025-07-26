<template>
  <div class="flex justify-between">
    <div>
      <h5 class="text-base">
        {{ title }}
      </h5>
      <p class="text-sm text-zinc-500 dark:text-zinc-400">
        {{ subtitle }}.
      </p>
    </div>

    <div class="flex gap-2 mt-1">
      <slot name="prepend-button" />

      <template v-if="type == 'form'">
        <v-btn
          color="green-darken-2"
          prepend-icon="mdi-content-save"
          elevation="0"
          :disabled="disabled"
          @click="handleSaveClick"
        >
          {{ id ? 'Update' : 'Save' }}
        </v-btn>

        <v-btn
          color="grey-darken-1"
          prepend-icon="mdi-refresh"
          elevation="0"
          :to="backUrl || backToListPage"
        >
          Cancel
        </v-btn>
      </template>

      <!-- <template v-if="type == 'list'"> -->
      <!-- <v-btn color="grey-lighten-2" prepend-icon="mdi-magnify" elevation="0" @click="handleSearch">
          Search
        </v-btn>

        <v-btn color="grey-darken-1" prepend-icon="mdi-refresh" elevation="0" @click="handleClear">
          Clear
        </v-btn> -->

      <access-control
        :roles="['super_admin']"
        :permission="{ module: 'master', action: 'create' }"
      >
        <v-btn
          v-if="createPage"
          color="blue-darken-3"
          prepend-icon="mdi-plus"
          elevation="0"
          :to="createPage"
          :disabled="disabled"
        >
          Create
        </v-btn>
      </access-control>

      <!-- </template> -->

      <slot name="append-button" />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const id = Number(route.params?.id || 0)
const emit = defineEmits<{
  (e: 'onSave' | 'onCancel' | 'onSearch' | 'onClear'): void
}>()

defineProps({
  title: {
    type: String as PropType<string>,
    default: '',
  },
  subtitle: {
    type: String as PropType<string>,
    default: '',
  },
  type: {
    type: String as PropType<string>,
    default: 'form',
  },
  createPage: {
    type: String as PropType<string>,
    default: '',
  },
  backUrl: {
    type: String as PropType<string>,
    default: '',
  },
  disabled: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})

function handleSaveClick(e: MouseEvent) {
  e.stopPropagation()

  console.log('Save clicked')

  emit('onSave')
}

const backToListPage = computed(() => {
  // get route path and remove /create

  return route.path.split('/create')[0]
})

// const handleClear = (e: MouseEvent) => {
//   e.stopPropagation()

//   console.log('Clear clicked')

//   emit('onClear')
// }

// const handleSearch = (e: MouseEvent) => {
//   e.stopPropagation()

//   console.log('Search clicked')

//   emit('onSearch')
// }

// function handleCancelClick(e: MouseEvent) {
//   e.stopPropagation()

//   console.log('Cancel clicked')

//   emit('onCancel')
// }
</script>
