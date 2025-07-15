<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Warehouse Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="3">
                <y-input
                  label="Name"
                  :required="true"
                  v-model="name"
                />
              </y-col>

              <y-col cols="3">
                <y-autocomplete
                  label="Work Place"
                  :required="true"
                  v-model="workplace"
                  :items="['KBN', 'Curug']"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="exim"
                  
                  :required="true"
                  label="Exim Report"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="isActive"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import type { WarehousePayload } from '@/types/master/warehouse.types'
import type { PropType } from 'vue'
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<WarehousePayload>>,
    default: () => ({}),
  },
})

// Field form
const name = ref('')
const workplace = ref('')
const isActive = ref(true)
const exim = ref(false)

// Prefill saat edit
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    name.value = val.name || ''
    workplace.value = val.workplace || ''
    isActive.value = val.is_active ?? true
    exim.value = val.useEximReport ?? false
  },
  { immediate: true }
)

// Submit ke parent
const getFormData = (): WarehousePayload => ({
  name: name.value,
  workplace: workplace.value,
  is_active: isActive.value,
  useEximReport: exim.value,
})

defineExpose({ getFormData })
</script>