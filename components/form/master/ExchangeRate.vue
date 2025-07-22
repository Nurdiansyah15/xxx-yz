<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Exchange Rate Information"
          class="mt-2"
        >
          <template #content>
            <div class="flex flex-row flex-wrap gap-2">
              <y-autocomplete
                v-model="currency"
                label="Currency"
                :required="true"
                hide-details
                :items="['IDR', 'USD']"
              />
              <y-date-picker
                v-model="date"
                label="Date"
                hide-details
                :required="true"
              />
              <y-input
                v-model="rate"
                type="number"
                label="Rate"
                :required="true"
              />
              <y-radio
                v-model="isActive"
                :required="true"
              />
            </div>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import type { ExchangeRatePayload } from '~/types'

const isActive = ref(true)
const date = ref('')
const currency = ref('IDR')
const rate = ref(0)

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<ExchangeRatePayload>>,
  },
})

watch(
  () => props.modelValue,
  (value) => {
    if (value) {
      isActive.value = value.is_active ?? true
      date.value = value.date ?? ''
      currency.value = value.currency ?? 'IDR'
      rate.value = value.rate ?? 0
    }
  },
)

const getFormData = () => {
  return {
    isActive: isActive.value,
    date: date.value,
    currency: currency.value,
    rate: rate.value,
  }
}

defineExpose({
  getFormData,
})
</script>
