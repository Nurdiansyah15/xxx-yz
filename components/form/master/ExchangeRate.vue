<template>
  <v-form ref="form">
    <v-row>
      <v-col cols="12">
        <y-card
          title="Exchange Rate Information"
          class="mt-2"
        >
          <template #content>
            <div class="flex flex-row flex-wrap gap-2">
              <dropdown-common-code
                v-model="currency"
                label="Currency"
                item-value="id"
                category-code="CURRENCY"
                :rules="currencyRules"
                :return-object="true"
              />
              <y-date-picker
                v-model="date"
                label="Date"
                :rules="dateRules"
                :required="true"
              />
              <y-input
                v-model="rate"
                type="number"
                label="Rate"
                :rules="rateRules"
              />
              <!-- <y-radio
                v-model="isActive"
                :required="true"
              /> -->
            </div>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import { VForm } from 'vuetify/components'
import type { CommonCode } from '~/types/master/common-code.types'
import type { ExchangeRate } from '~/types/master/exchange-rate.types'

const { required, numeric } = useValidationRules()
const rateRules = [required('Rate'), numeric('Rate')]
const dateRules = [required('Date')]
const currencyRules = [required('Currency')]

const form = ref<InstanceType<typeof VForm>>()
const isActive = ref(true)
const date = ref('')
const currency = ref<CommonCode | null>(null)
const rate = ref(0)

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<ExchangeRate>>,
    default: () => ({}),
  },
})

watch(
  () => props.modelValue,
  (value) => {
    if (value) {
      isActive.value = value.isActive ?? true
      date.value = value.date ?? ''
      currency.value = value.currency ?? null
      rate.value = value.rate ?? 0
    }
  },
)

const getFormData = () => {
  return {
    isActive: isActive.value,
    date: date.value,
    currency: currency.value?.id,
    rate: rate.value,
  }
}
const resetForm = () => {
  form.value?.reset()
}
const validate = async () => {
  const valid = await form.value?.validate()
  if (!valid) return

  return valid
}
defineExpose({
  getFormData,
  resetForm,
  validate,
})
</script>
