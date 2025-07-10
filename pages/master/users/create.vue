<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register User"
      subtitle="Complete all fields in the user information"
      @on-save="onSave"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="User Information"
          class="mt-2"
        >
          <template #content>
            <form-master-user />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
