<template>
  <v-form ref="form">
    <v-row>
      <v-col cols="12">
        <y-card
          title="Customer Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="12">
                <y-row>
                  <y-col cols="1">
                    <v-img
                      aspect-ratio="1/1"
                      cover
                      class="rounded"
                      :src="avatarPreview"
                    />
                  </y-col>
                  <y-col cols="5">
                    <y-file-input
                      v-model="photo"
                      label="Photo"
                      class="mt-2"
                      @change="onFileChange"
                    />
                  </y-col>
                </y-row>
              </y-col>

              <y-col cols="3">
                <dropdown-common-code
                  v-model="customerType"
                  label="Customer Type"
                  item-value="id"
                  category-code="CUSTOMERTYPE"
                  :rules="customerTypeRules"
                  :return-object="true"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="name"
                  label="Name"
                  :rules="nameRules"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="shortName"
                  label="Short Name"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="companyName"
                  label="Company Name"
                  :rules="companyNameRules"
                />
              </y-col>

              <y-col cols="3">
                <y-input
                  v-model="email"
                  label="Email"
                  type="email"
                  :rules="emailRules"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="phone1"
                  label="Phone 1"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="phone2"
                  label="Phone 2"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="npwp"
                  label="NPWP"
                />
              </y-col>

              <y-col cols="3">
                <y-input
                  v-model="picName"
                  label="PIC Name"
                  :rules="picNameRules"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="picPhone"
                  label="PIC Phone"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="picEmail"
                  label="PIC Email"
                  :rules="emailRules"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="city"
                  label="City"
                />
              </y-col>
              <y-col cols="6">
                <y-input
                  v-model="address"
                  label="Address"
                />
              </y-col>

              <y-col cols="3">
                <dropdown-common-code
                  v-model="bank"
                  label="Bank"
                  category-code="BANK"
                  item-value="id"
                  :return-object="true"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="bankNo"
                  label="Bank No"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="bankName"
                  label="Bank Name"
                />
              </y-col>

              <y-col cols="3">
                <dropdown-common-code
                  v-model="currency"
                  label="Currency"
                  category-code="CURRENCY"
                  item-value="id"
                  :return-object="true"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="swift"
                  label="Swift"
                />
              </y-col>
              <y-col cols="3">
                <y-radio
                  v-model="isActive"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card title="Bank Information">
          <template #content>
            <div class="flex justify-between gap-2">
              <h5 class="text-base text-zinc-600">
                Bank Information
              </h5>
              <v-btn
                prepend-icon="mdi-bank"
                density="compact"
                color="grey-lighten-2"
                elevation="0"
              >
                Add Bank
              </v-btn>
            </div>
            <y-table
              class="mt-2"
              :thead="[
                '#',
                'Bank Name',
                'Number',
                'Book Name',
                'Currency',
                'Swift Code',
                'Action',
              ]"
            >
              <template #tbody>
                <tr>
                  <td>1</td>
                  <!-- Dummy row -->
                </tr>
              </template>
            </y-table>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script setup lang="ts">
import { VForm } from 'vuetify/components'
import type { Customer, CustomerPayload } from '@/types'
import type { CommonCode } from '~/types/master/common-code.types'

const form = ref<InstanceType<typeof VForm>>()
const { required, validEmail } = useValidationRules()
const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<Customer>>,
    default: () => ({}),
  },
})
// const picEmailRules = [required('PIC Email'), validEmail]
const nameRules = [required('Name')]
const companyNameRules = [required('Company Name')]
const customerTypeRules = [required('Customer Type')]
const picNameRules = [required('PIC Name')]

const emailRules = [required('Email'), validEmail]
// Form fields
const name = ref('')
const shortName = ref('')
const email = ref('')
const phone1 = ref('')
const phone2 = ref('')
const address = ref('')
const city = ref('')
const companyName = ref('')
const npwp = ref('')
const picName = ref('')
const picPhone = ref('')
const picEmail = ref('')
const isActive = ref(true)
const customerType = ref<CommonCode | null>(null)
const bank = ref<CommonCode | null>(null)
const bankNo = ref('')
const bankName = ref('')
const currency = ref<CommonCode | null>(null)
const photo = ref<File | string | null>(null)
const swift = ref('')

// Avatar preview
const avatarPreview = computed(() => {
  if (photo.value instanceof File) {
    return URL.createObjectURL(photo.value)
  }
  if (typeof photo.value === 'string' && photo.value !== '') {
    return photo.value
  }
  return 'https://cdn.vuetifyjs.com/images/parallax/material.jpg'
})

const onFileChange = (file: File | File[] | Event) => {
  if (file instanceof Event) {
    const target = file.target as HTMLInputElement
    const selectedFile = target?.files?.[0]
    if (selectedFile) {
      photo.value = selectedFile
    }
  }
  else if (file instanceof File || Array.isArray(file)) {
    const selected = Array.isArray(file) ? file[0] : file
    photo.value = selected
  }
}

// Expose data to parent
const getFormData = (): CustomerPayload => ({
  name: name.value,
  shortName: shortName.value,
  email: email.value,
  phone1: phone1.value,
  phone2: phone2.value,
  address: address.value,
  city: city.value,
  companyName: companyName.value,
  npwp: npwp.value,
  picName: picName.value,
  picPhone: picPhone.value,
  picEmail: picEmail.value,
  isActive: isActive.value,
  photo: photo.value,
  typeId: `${customerType.value?.id}`,
  bankId: `${bank.value?.id}`,
  bankNo: bankNo.value,
  bankName: bankName.value,
  currencyId: `${currency.value?.id}`,
  swift: swift.value,
})

const validate = async () => {
  const valid = await form.value?.validate()
  if (!valid) return

  return valid
}

defineExpose({ getFormData, validate })

// Prefill (for edit)
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    name.value = val.name || ''
    shortName.value = val.shortName || ''
    email.value = val.email || ''
    phone1.value = val.phone1 || ''
    phone2.value = val.phone2 || ''
    address.value = val.address || ''
    city.value = val.city || ''
    companyName.value = val.companyName || ''
    npwp.value = val.npwp || ''
    picName.value = val.picName || ''
    picPhone.value = val.picPhone || ''
    picEmail.value = val.picEmail || ''
    isActive.value = val.isActive ?? true
    photo.value = val.photo || null
    customerType.value = val.type || null
    bank.value = val.bank || null
    bankNo.value = val.bankNo || ''
    bankName.value = val.bankName || ''
    currency.value = val.currency || null
    swift.value = val.swift || ''
  },
  { immediate: true },
)
</script>
