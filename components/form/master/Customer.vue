<template>
  <v-form>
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
                <y-autocomplete
                  v-model="customerType"
                  label="Customer Type"
                  :items="['Agent', 'Buyer']"
                  :required="true"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="name"
                  label="Name"
                  :required="true"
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
                  v-model="email"
                  label="Email"
                  type="email"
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
                  v-model="picMail"
                  label="PIC Email"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="city"
                  label="City"
                />
              </y-col>
              <y-col cols="3">
                <y-input
                  v-model="address"
                  label="Address"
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

<script lang="ts" setup>
import type { CustomerPayload } from '~/types'

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<CustomerPayload>>,
    default: () => ({}),
  },
})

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
const picMail = ref('')
const isActive = ref(true)
const customerType = ref('')
const photo = ref<File | string | null>(null)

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

// Expose form data to parent
const getFormData = (): CustomerPayload => ({
  name: name.value,
  short_name: shortName.value,
  email: email.value,
  phone_1: phone1.value,
  phone_2: phone2.value,
  address: address.value,
  city: city.value,
  company_name: companyName.value,
  npwp: npwp.value,
  pic_name: picName.value,
  pic_phone: picPhone.value,
  pic_mail: picMail.value,
  is_active: isActive.value,
  photo: photo.value ?? '',
})

defineExpose({ getFormData })

// Prefill for update
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    name.value = val.name || ''
    shortName.value = val.short_name || ''
    email.value = val.email || ''
    phone1.value = val.phone_1 || ''
    phone2.value = val.phone_2 || ''
    address.value = val.address || ''
    city.value = val.city || ''
    companyName.value = val.company_name || ''
    npwp.value = val.npwp || ''
    picName.value = val.pic_name || ''
    picPhone.value = val.pic_phone || ''
    picMail.value = val.pic_mail || ''
    isActive.value = val.is_active ?? true
    photo.value = val.photo || null
  },
  { immediate: true },
)
</script>
