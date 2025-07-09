<template>
  <v-card
    variant="outlined"
    class="mx-auto border-2 !border-gray-300"
  >
    <template #title>
      <slot name="header">
        <div class="flex justify-start items-center text-zinc-700 gap-2">
          <template v-if="showEyeIcon">
            <v-btn
              :icon="showContent ? 'mdi-eye-off' : 'mdi-eye'"
              variant="tonal"
              density="comfortable"
              size="small"
              color="grey-darken-2"
              @click="showContent = !showContent"
            />
          </template>
          <h5 class="text-base text-zinc-600">
            {{ title }}
          </h5>
        </div>
      </slot>
    </template>
    <v-card-text
      v-show="showContent"
      class="!pb-2"
    >
      <slot name="content" />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String as PropType<string>,
    required: true,
  },
  showEyeIcon: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  defaultShowContent: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
})

const showContent = ref(props.defaultShowContent)
</script>
