<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Exchange Rate Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Currency"
                  :required="true"
                  :items="['IDR', 'USD']"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker
                  label="Date"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  type="number"
                  label="Rate"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="isActive"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
const isActive = ref(true)
</script>
