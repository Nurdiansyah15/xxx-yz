// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxt/eslint',
    '@nuxt/test-utils',
    '@nuxt/image',
    '@nuxt/scripts',
    'vuetify-nuxt-module',
    '@nuxtjs/tailwindcss',
  ],
  devtools: { enabled: true }, runtimeConfig: {
    public: {
      baseApi: process.env.BASE_API_URL || 'http://localhost:3000',
    },
  },
  devServer: {
    host: '0.0.0.0',
    port: 5003,
  },
  compatibilityDate: '2025-05-15',
  eslint: {
    checker: true,
    config: {
      stylistic: true,
    },
  },
})
