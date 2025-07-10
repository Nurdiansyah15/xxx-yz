<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Material Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Category"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Type"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Group"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Subgroup"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Maker"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Purchase Unit"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Inventory Unit"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="Conversion Unit"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="['IDR', 'USD']"
                  label="Currency"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  :items="[]"
                  label="HS Code"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Item Code"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Item Name"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Color"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Conversion Qty"
                  :min="1"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Price Buy"
                  :min="0"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Price Sales"
                  :min="0"
                />
              </y-col>
              <y-col cols="4">
                <y-input
                  label="Description"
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
