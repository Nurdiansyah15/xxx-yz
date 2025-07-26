<template>
  <v-dialog
    v-model="internalShowModal"
    :max-width="width"
    persistent
    transition="dialog-top-transition"
    class="backdrop-blur dark:backdrop-blur-lg dark:backdrop-brightness-50 dark:backdrop-grayscale-100"
    @keydown.esc="closeModal"
  >
    <v-card :prepend-icon="icon || 'mdi-table'">
      <template #title>
        <div class="d-flex justify-between">
          <p class="!m-0 !p-0">
            {{ title || 'Product' }}
          </p>
          <v-btn
            density="compact"
            color="red-lighten-2"
            variant="outlined"
            @click="closeModal"
          >
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </div>
      </template>
      <v-card-text>
        <slot name="content" />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
const props = defineProps({
  showModal: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  title: {
    type: String as PropType<string>,
    default: '',
  },
  icon: {
    type: String as PropType<string>,
    default: '',
  },
  width: {
    type: [String, Number] as PropType<string | number>,
    default: '1000',
  },
})

const emit = defineEmits(['closeModal'])

const internalShowModal = ref(props.showModal)

watch(() => props.showModal, (val) => {
  internalShowModal.value = val
})

watch(internalShowModal, (val) => {
  if (!val) emit('closeModal', false)
})

const closeModal = () => {
  internalShowModal.value = false
}
</script>
