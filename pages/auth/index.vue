<template>
  <v-container
    fluid
    class="h-screen pa-0"
  >
    <v-row
      no-gutters
      class="fill-height"
    >
      <!-- 🔵 LEFT SIDE: Carousel -->
      <!-- LEFT SIDE: Carousel -->
      <v-col
        cols="12"
        md="6"
        class="pa-0"
        style="height: 100vh; overflow: hidden"
      >
        <v-carousel
          hide-delimiters
          cycle
          interval="5000"
          show-arrows="hover"
          height="100vh"
        >
          <v-carousel-item
            v-for="(image, i) in images"
            :key="i"
            :src="image"
            cover
          />
        </v-carousel>
      </v-col>

      <!-- 🟠 RIGHT SIDE: Login Form -->
      <v-col
        cols="12 d-flex align-center justify-center"
        md="6"
      >
        <div class="border border-zinc-300 rounded py-6">
          <div class="d-flex flex-column align-star px-6">
            <h2 class="text-h4 font-weight-bold mb-2">
              Dongjung ERP System
            </h2>
            <p class="text-body-1 text-grey-darken-1">
              Selamat datang di sistem manajemen pabrik polybag Dongjung.
            </p>
          </div>
          <v-form
            ref="form"
            class="p-6"
            @submit.prevent="handleLogin"
          >
            <v-text-field
              v-model="username"
              label="Username"
              prepend-inner-icon="mdi-account"
              :rules="usernameRules"
              required
            />

            <v-text-field
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              prepend-inner-icon="mdi-lock"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              :rules="passwordRules"
              required
              class="mb-4"
              @click:append-inner="togglePassword"
            />

            <v-btn
              color="primary"
              block
              type="submit"
              :loading="loading"
              elevation="1"
            >
              LOGIN
            </v-btn>
          </v-form>

          <div class="mt-6 text-caption text-center text-grey">
            &copy; {{ new Date().getFullYear() }} Yubi Technology
          </div>
        </div>

        <!-- 🔐 Login Form -->
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { VForm } from 'vuetify/components'
import { useAuthStore } from '@/stores/auth/auth.store'

const showPassword = ref(false)
const { required, minLength } = useValidationRules()
const username = ref('')
const togglePassword = () => {
  showPassword.value = !showPassword.value
}
const usernameRules = [required('Username'), minLength(3, 'Username')]
const passwordRules = [required('Password')]
const password = ref('')
const form = ref<InstanceType<typeof VForm>>()
const auth = useAuthStore()
const loading = computed(() => auth.isLoading)
const handleLogin = async () => {
  const isValid = await form.value?.validate()

  if (!isValid) return
  await auth.login(username.value, password.value)
}
// const resetForm = () => {
//   form.value?.reset()
//   form.value?.resetValidation()
//   password.value = ''
// }

definePageMeta({
  layout: 'auth',
})
const images = [
  'https://images.unsplash.com/photo-1722842895153-ba7bf9d53dfb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1730584475949-a01e4663003a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://plus.unsplash.com/premium_photo-1661963201441-412e4484f1e0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
]
</script>
