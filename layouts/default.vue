<template>
  <v-layout>
    <toast-wrapper />

    <v-main>
      <v-app-bar
        color="primary"
        elevation="1"
        scroll-behavior="collapse hide elevate"
        scroll-threshold="1000"
      >
        <!-- <v-app-bar-nav-icon>
          <v-img
            aspect-ratio="1/1"
            cover
            class="rounded"
            src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
          />
        </v-app-bar-nav-icon> -->

        <v-toolbar-title class="!ml-3">
          <v-img
            aspect-ratio="1/1"
            class="rounded-lg float-left ml-[-10px] mr-6"
            :width="50"
            :height="50"
            src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
          />
          <div class="flex flex-col gap-0">
            <p class="text-lg font-semibold">
              {{ navbarStore.title }}
            </p>
            <span class="text-sm mt-[-2px] p-0">
              {{ navbarStore.subtitle }}
            </span>
          </div>
        </v-toolbar-title>
        <!-- <v-toolbar-subtitle>Company Profile</v-toolbar-subtitle> -->

        <!-- <template v-if="$vuetify.display.mdAndUp">
          <v-btn
            icon="mdi-magnify"
            variant="text"
          />

          <v-btn
            icon="mdi-filter"
            variant="text"
          />
        </template> -->

        <v-btn
          icon="mdi-theme-light-dark"
          variant="tonal"
          @click="toggleTheme"
        />
      </v-app-bar>

      <v-navigation-drawer
        left
        class="transition delay-75 ease-in-out"
        elevation="0"
        rail
        expand-on-hover
        temporary
        permanent
      >
        <v-list
          density="compact"
          nav
          color="primary"
          :lines="false"
        >
          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->

          <v-list-item
            to="/"
            color="primary"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-gauge
              </v-icon>
            </template>
            <v-list-item-title class="!text-sm">
              Dashboard
            </v-list-item-title>
          </v-list-item>

          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->

          <v-list-subheader>
            <h5 class="text-xl font-semibold text-zinc-600 text-center">
              ....
            </h5>
          </v-list-subheader>

          <v-list-item
            to="/master/company"
            color="primary"
            :active="route.path.includes('/master')"
            :exact="false"
            active-class="v-list-item--active"
          >
            <template #prepend>
              <v-icon class="text-center ml-[-1px]">
                mdi-database
              </v-icon>
            </template>
            <v-list-item-title class="!text-sm">
              Master Data
            </v-list-item-title>
          </v-list-item>

          <v-list-subheader>
            <h5 class="text-xl font-semibold text-zinc-600 text-center">
              ....
            </h5>
          </v-list-subheader>

          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->
        </v-list>
      </v-navigation-drawer>

      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
const route = useRoute()
const theme = useTheme()
const navbarStore = useNavbarStore()

function toggleTheme() {
  const newTheme = theme.global.current.value.dark ? 'light' : 'dark'
  theme.global.name.value = newTheme

  document.documentElement.setAttribute('data-theme', newTheme)
  localStorage.setItem('theme', newTheme)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')

  if (savedTheme === 'dark' || savedTheme === 'light') {
    theme.global.name.value = savedTheme
    document.documentElement.setAttribute('data-theme', savedTheme)
  }
  else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const defaultTheme = prefersDark ? 'dark' : 'light'

    theme.global.name.value = defaultTheme
    document.documentElement.setAttribute('data-theme', defaultTheme)
    localStorage.setItem('theme', defaultTheme)
  }
})
</script>

<style scoped>
.v-list-item--active {
  @apply !bg-blue-800 !text-white;
}
</style>
