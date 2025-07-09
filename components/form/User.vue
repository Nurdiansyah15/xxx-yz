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
              src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
            />
          </y-col>
          <y-col cols="5">
            <y-file-input
              label="Photo Profile"
              class="mt-2"
            />
          </y-col>
        </y-row>
      </v-col>
      <y-col cols="3">
        <y-input
          label="Name"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-input
          label="Username"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-input label="Email" />
      </y-col>
      <y-col cols="3">
        <y-password
          label="Password"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-password
          label="Password Confirmation"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-autocomplete
          label="Role"
          :items="[]"
          :required="true"
        />
      </y-col>
      <y-col cols="3">
        <y-autocomplete
          label="Workplace"
          :items="['CURUG', 'KBN']"
        />
      </y-col>
      <y-col cols="3">
        <y-date-picker
          label="Registration Date"
        />
      </y-col>
      <y-col cols="3">
        <y-date-picker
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
const isActive = ref(true)
</script>
