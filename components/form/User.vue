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
          :items="[]"
          :required="true"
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
        <!-- <div class="flex justify-start gap-2 items-center">
                    <v-switch density="compact" id="is-active" inset hide-details color="blue-darken-3" />
                    <label for="is-active" class="text-sm text-zinc-500 font-thin">Is Active</label>
                  </div> -->

        <!-- <p class="text-sm text-zinc-600">Is Active</p> -->
        <!-- <v-radio-group
                    inline
                    density="compact"
                    hide-details
                  >
                    <v-radio
                      label="Yes"
                      color="blue-darken-3"
                      density="compact"
                      class="mr-2"
                      hide-details
                      :value="true"
                    />
                    <v-radio
                      label="No"
                      color="blue-darken-3"
                      density="compact"
                      hide-details
                      :value="false"
                    />
                  </v-radio-group>
                  <p class="text-xs text-zinc-500 font-thin">
                    You can choose whetever is use it or not.
                  </p> -->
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
