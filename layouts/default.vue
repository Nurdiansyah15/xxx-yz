<template>
  <v-layout>
    <global-toaster />

    <v-main>
      <v-app-bar color="primary">
        <v-app-bar-nav-icon variant="text" />

        <v-toolbar-title>Master Management</v-toolbar-title>
        <!-- <v-toolbar-subtitle>Company Profile</v-toolbar-subtitle> -->

        <template v-if="$vuetify.display.mdAndUp">
          <v-btn
            icon="mdi-magnify"
            variant="text"
          />

          <v-btn
            icon="mdi-filter"
            variant="text"
          />
        </template>

        <v-btn
          icon="mdi-dots-vertical"
          variant="text"
        />
      </v-app-bar>

      <v-navigation-drawer
        left
        class="leftSidebar transition delay-75 ease-in-out"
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
          <v-divider
            :thickness="10"
            color="gray"
          />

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

          <v-divider
            :thickness="5"
            color="gray"
          />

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

          <v-divider
            :thickness="5"
            color="gray"
          />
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
</script>

<style scoped>
.v-list-item--active {
  @apply !bg-blue-800 !text-white;
}
</style>
