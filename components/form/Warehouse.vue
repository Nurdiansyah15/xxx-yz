<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Warehouse Information"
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

              <y-col cols="3">
                <y-autocomplete
                  label="Work Place"
                  :required="true"
                  :items="['KBN', 'Curug']"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="exim"
                  :required="true"
                  label="Exim Report"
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
const exim = ref(true)
</script>
