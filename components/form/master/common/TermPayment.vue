<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Term of Payment Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="3">
                <y-input
                  label="Name"
                  :required="true"
                />
              </y-col>
              <y-col cols="4">
                <y-input
                  label="Description"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  label="Sort"
                  :min="1"
                  :precision="0"
                />
              </y-col>
              <y-col cols="3">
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
