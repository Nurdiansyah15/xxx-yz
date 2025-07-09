<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Customer Information"
          class="mt-2"
        >
          <template #content>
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
                      label="Photo"
                      class="mt-2"
                    />
                  </y-col>
                </y-row>
              </v-col>
              <y-col cols="3">
                <y-autocomplete
                  label="Customer Type"
                  :items="['Agent', 'Buyer']"
                  :required="true"
                />
              </y-col>

              <y-col cols="3">
                <y-input
                  label="Name"
                  :required="true"
                />
              </y-col>
              <y-col cols="3">
                <y-input label="Short Name" />
              </y-col>
              <y-col cols="3">
                <y-input
                  label="Email"
                  type="email"
                />
              </y-col>

              <y-col cols="3">
                <y-input label="Phone 1" />
              </y-col>
              <y-col cols="3">
                <y-input label="Phone 2" />
              </y-col>
              <y-col cols="3">
                <y-input
                  label="NPWP"
                  type="number"
                />
              </y-col>
              <y-col cols="3">
                <y-input label="PIC Name" />
              </y-col>
              <y-col cols="3">
                <y-input label="PIC Phone" />
              </y-col>
              <y-col cols="3">
                <y-input label="PIC Email" />
              </y-col>
              <y-col cols="3">
                <y-input label="City" />
              </y-col>
              <y-col cols="3">
                <y-input label="Address" />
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

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card title="Bank Information">
          <template #content>
            <div class="flex justify-between gap-2 transition-all ease-in-out duration-500">
              <h5 class="text-base text-zinc-600">
                Bank Information
              </h5>
              <v-btn
                prepend-icon="mdi-bank"
                density="compact"
                color="grey-lighten-2"
                elevation="0"
              >
                Add Bank
              </v-btn>
            </div>
            <y-table
              class="mt-2"
              :thead="['#', 'Bank Name', 'Number', 'Book Name', 'Currency', 'Swift Code', 'Action']"
            >
              <template #tbody>
                <tr>
                  <td>1</td>
                </tr>
              </template>
            </y-table>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
const isActive = ref(true)
</script>
