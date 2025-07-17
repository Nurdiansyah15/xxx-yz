<template>
  <v-form>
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
              v-model="avatar"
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
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-input
          v-model="username"
          label="Username"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-input
          v-model="email"
          label="Email"
        />
      </y-col>
      <y-col cols="3">
        <y-password
          v-model="password"
          label="Password"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-password
          v-model="passwordConfirmation"
          label="Password Confirmation"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <input-master-drop-down
          v-model="role"
          :items="roleOptions"
          item-title="role_name"
          item-value="role_id"
          label="Role"
          :rules="[(v: any) => !!v || 'Role wajib diisi']"
        />
      </y-col>
      <y-col cols="3">
        <dropdown-common-code
          v-model="workplace"
          label="Workplace"
          item-value="id"
          category-code="WORKPLACE"
          :return-object="false"
        />
        {{ workplace }}
      </y-col>
      <y-col cols="3">
        <y-date-picker
          v-model="registrationDate"
          label="Registration Date"
        />
      </y-col>
      <y-col cols="3">
        <y-date-picker
          v-model="expiredDate"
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
const role = ref('')
const workplace = ref('')
const registrationDate = ref('')
const expiredDate = ref('')
const isActive = ref(true)
const avatar = ref<File | null>(null)
const avatarPreview = ref(
  'https://cdn.vuetifyjs.com/images/parallax/material.jpg',
)

// When editing existing user
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    name.value = val.name || ''
    username.value = val.username || ''
    email.value = val.email || ''
    role.value = val.role || ''
    workplace.value = val.workplace || ''
    registrationDate.value = val.registration_date || ''
    expiredDate.value = val.expiration_date || ''
    isActive.value = val.is_active ?? true
    if (val.avatar_preview) avatarPreview.value = val.avatar_preview
  },
  { immediate: true },
)
onMounted(() => {
  if (!roleStore.roles.length) roleStore.getRoles()
})
// File input
const onFileChange = (file: File | File[] | Event) => {
  if (file instanceof Event) {
    const target = file.target as HTMLInputElement
    const selectedFile = target?.files?.[0]
    if (selectedFile) {
      avatar.value = selectedFile
      avatarPreview.value = URL.createObjectURL(selectedFile)
    }
  }
  else if (file instanceof File || Array.isArray(file)) {
    const selected = Array.isArray(file) ? file[0] : file
    avatar.value = selected
    avatarPreview.value = URL.createObjectURL(selected)
  }
}

// Form data to submit
const getFormData = () => ({
  name: name.value,
  username: username.value,
  email: email.value,
  password: password.value,
  password_confirmation: passwordConfirmation.value,
  role: role.value,
  workplace: workplace.value,
  registration_date: registrationDate.value,
  expiration_date: expiredDate.value,
  is_active: isActive.value,
  avatar: avatar.value,
})

defineExpose({
  getFormData,
})
</script>
