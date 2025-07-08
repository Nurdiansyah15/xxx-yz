<template>
  <div style="position: relative; overflow: visible;">
    <VueDatePicker
      v-model="model"
      :enable-time-picker="false"
      :format="formatDate"
      :text-input="true"
      :input-class="'v-input__control'"
      placeholder="YYYY-MM-DD"
      :auto-apply="true"
      @update:model-value="handleManualInput"
    >
      <template #input="slotProps">
        <v-text-field
          v-bind="slotProps"
          :model-value="inputValue"
          label="Date"
          variant="outlined"
          density="compact"
          hide-details
          :error="isInvalid"
          :error-messages="isInvalid ? 'Format tidak valid (yyyy-mm-dd)' : ''"
          @update:model-value="onInputChange"
        />
      </template>
    </VueDatePicker>
  </div>
</template>

<script setup lang="ts">
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

const model = ref<Date | string | null>(null)
const inputValue = ref<string | null>(null)
const isInvalid = ref(false)

// Format tampilan tanggal
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

// Cek apakah string berformat yyyy-mm-dd
function isValidDateString(val: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(val)
}

// Saat mengetik manual
function onInputChange(val: string) {
  inputValue.value = val

  if (isValidDateString(val)) {
    const parsed = new Date(val)
    if (!isNaN(parsed.getTime())) {
      model.value = parsed
      isInvalid.value = false
    }
    else {
      model.value = val
      isInvalid.value = true
    }
  }
  else {
    model.value = val
    isInvalid.value = true
  }
}

// Sinkronisasi model ke inputValue saat model berubah
watch(model, (val) => {
  if (val instanceof Date) {
    inputValue.value = formatDate(val)
    isInvalid.value = false
  }
  else if (typeof val === 'string') {
    inputValue.value = val
    isInvalid.value = !isValidDateString(val)
  }
})

// Saat memilih tanggal dari kalender
function handleManualInput(val: Date | string | null) {
  model.value = val
}
</script>
