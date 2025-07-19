<template>
  <v-form ref="form">
    <y-row>
      <v-col cols="12">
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
              label="Photo Profile"
              class="mt-2"
              @change="onFileChange"
            />
          </y-col>
        </y-row>
      </v-col>

      <y-col cols="3">
        <y-input
          v-model="name"
          label="Name"
          :rules="nameRules"
        />
      </y-col>
      <y-col cols="3">
        <y-input
          v-model="username"
          label="Username"
          :rules="usernameRules"
        />
      </y-col>
      <y-col cols="3">
        <y-input
          v-model="email"
          label="Email"
          :rules="emailRules"
        />
      </y-col>
      <y-col cols="3">
        <y-password
          v-model="password"
          label="Password"
          :required="true"
          :rules="passwordRules"
        />
      </y-col>
      <y-col cols="3">
        <y-password
          v-model="passwordConfirmation"
          label="Password Confirmation"
          :required="true"
          :rules="passwordConfirmationRules"
        />
      </y-col>
      <y-col cols="3">
        <input-master-drop-down
          v-model="roleId"
          :items="roleOptions"
          item-title="name"
          item-value="id"
          label="Role"
          :return-object="false"
          :rules="roleRules"
        />
      </y-col>
      <y-col cols="3">
        <dropdown-common-code
          v-model="workplaceId"
          label="Workplace"
          item-value="id"
          category-code="WORKPLACE"
          :return-object="false"
          :rules="workplaceRules"
        />
      </y-col>
      <y-col cols="3">
        <y-date-picker
          v-model="registrationDate"
          label="Registration Date"
        />
      </y-col>
      <y-col cols="3">
        <y-date-picker
          v-model="expirationDate"
          label="Expired Date"
        />
      </y-col>
      <y-col cols="3">
        <y-radio
          v-model="isActive"
          :required="true"
        />
      </y-col>
    </y-row>
  </v-form>
</template>

<script lang="ts" setup>
import { useRoleStore } from '@/stores/master/role.store'
import type { UserPayload } from '~/types/master/user.types'

const { required, minLength, validEmail, match } = useValidationRules()
const nameRules = [required('Name'), minLength(3, 'Name')]
const usernameRules = [required('Username'), minLength(3, 'Username')]
const emailRules = [required('Email'), validEmail]
const passwordRules = [required('Password'), minLength(6, 'Password')]
const passwordConfirmationRules = [
  required('Password Confirmation'),
  (v: string) => match(password.value, 'Password')(v),
]
const roleRules = [required('Role')]
const workplaceRules = [required('Workplace')]

const roleStore = useRoleStore()
const roleOptions = computed(() => roleStore.roles)

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<UserPayload>>,
    default: () => ({}),
  },
})

// Form fields
const name = ref('')
const username = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const roleId = ref('')
const workplaceId = ref('')
const registrationDate = ref('')
const expirationDate = ref('')
const isActive = ref(true)
const photo = ref<File | null>(null)
const avatarPreview = ref('https://cdn.vuetifyjs.com/images/parallax/material.jpg')

// Sync form with modelValue (edit mode)
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    name.value = val.name || ''
    username.value = val.username || ''
    email.value = val.email || ''
    password.value = ''
    passwordConfirmation.value = ''
    roleId.value = val.roleId || ''
    workplaceId.value = val.workplaceId || ''
    registrationDate.value = val.registrationDate || ''
    expirationDate.value = val.expirationDate || ''
    isActive.value = val.isActive ?? true
    if (val.avatar) {
      avatarPreview.value = val.avatar
    }
  },
  { immediate: true },
)

onMounted(() => {
  if (!roleStore.roles.length) roleStore.getRoles()
})

// Handle file input
const onFileChange = (file: File | File[] | Event) => {
  if (file instanceof Event) {
    const input = file.target as HTMLInputElement
    const f = input?.files?.[0]
    if (f) {
      photo.value = f
      avatarPreview.value = URL.createObjectURL(f)
    }
  }
  else {
    const f = Array.isArray(file) ? file[0] : file
    photo.value = f
    avatarPreview.value = URL.createObjectURL(f)
  }
}

// Final payload getter
const getFormData = (): UserPayload => ({
  name: name.value,
  username: username.value,
  email: email.value,
  password: password.value,
  passwordConfirmation: passwordConfirmation.value,
  roleId: roleId.value,
  workplaceId: workplaceId.value || undefined,
  registrationDate: registrationDate.value || undefined,
  expirationDate: expirationDate.value || undefined,
  isActive: isActive.value,
  avatar: avatarPreview.value,
  photo: photo.value || null,
})
const form = ref() // untuk referensi ke v-form

const validate = async () => {
  const { valid } = await form.value?.validate()
  return valid
}
defineExpose({ getFormData, validate })
</script>
