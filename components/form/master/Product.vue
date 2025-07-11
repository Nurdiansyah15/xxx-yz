<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Product Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Category"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Type"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Group"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Subgroup"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="HS Code"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Unit"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Currency"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Product Name"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  :required="true"
                  label="Product Code"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Description"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Basic Price"
                  :required="true"
                  :min="0"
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

      <v-col
        cols="12"
        class="mt-[-15px]"
      >
        <y-card
          title="Product Setting"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Plastic Type"
                  :required="true"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Plastic Type Price"
                  :required="true"
                  :min="0"
                />
              </y-col>
              <y-col cols="2">
                <y-number-input
                  label="Tape Price"
                  :required="true"
                  :min="0"
                />
              </y-col>
              <y-col
                cols="6"
                class="flex items-center justify-start gap-6"
              >
                <y-radio
                  label="Use Tape"
                  :required="true"
                />

                <y-radio
                  label="Sheet 1/Double"
                  :required="true"
                />

                <y-radio
                  label="Use Zipper"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-15px]"
      >
        <y-card
          title="Detail Information"
          class="mt-2"
        >
          <template #content>
            <div
              class="bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-start overflow-hidden border-b dark:border-zinc-500 shadow-sm"
            >
              <div
                class="py-2 px-4 w-auto text-zinc-700 dark:text-zinc-200"
                :class="{
                  'bg-blue-700 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-l': tabDetail === 'material',
                  'hover:bg-gray-300 dark:hover:bg-gray-600': tabDetail !== 'material',
                }"
              >
                <button
                  type="button"
                  class="cursor-pointer"
                  @click="tabDetail = 'material'"
                >
                  Material
                </button>
              </div>
              <div
                class="py-2 px-4 w-auto text-zinc-700 dark:text-zinc-200"
                :class="{
                  'bg-blue-700 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-l': tabDetail === 'conversion',
                  'hover:bg-gray-300 dark:hover:bg-gray-600': tabDetail !== 'conversion',
                }"
              >
                <button
                  type="button"
                  class="cursor-pointer"
                  @click="tabDetail = 'conversion'"
                >
                  Conversion
                </button>
              </div>
            </div>

            <template v-if="tabDetail === 'material'">
              <div>
                <h5 class="text-base my-2 text-zinc-600 dark:text-zinc-300">
                  Material Information
                </h5>
                <y-row>
                  <y-col
                    cols="12"
                  >
                    <y-table
                      :thead="['Item Code', 'Item Name', 'Description', 'Unit', 'Price Buy', 'Percentage', 'Action']"
                      height="28vh"
                    >
                      <template #tbody>
                        <tr
                          v-for="n in 10"
                          :key="n"
                        >
                          <td>{{ n }}</td>
                          <td>{{ n }}</td>
                          <td>{{ n }}</td>
                          <td>{{ n }}</td>
                          <td align="right">
                            {{ n }}
                          </td>
                          <td>
                            <y-number-input
                              width="150"
                              :min="0"
                              :required="true"
                              class="my-1"
                              size="x-small"
                            />
                          </td>
                          <td>
                            <button
                              type="button"
                              @click="removeMaterial(n)"
                            >
                              <v-icon size="small">
                                mdi-close
                              </v-icon>
                            </button>
                          </td>
                        </tr>
                      </template>
                    </y-table>
                  </y-col>
                </y-row>
              </div>
            </template>

            <template v-if="tabDetail === 'conversion'">
              <div>
                <h5 class="text-base my-2 text-zinc-600 dark:text-zinc-300">
                  Conversion Information
                </h5>
                <y-row>
                  <y-col
                    cols="2"
                  >
                    <y-autocomplete
                      :items="[]"
                      label="Unit"
                    />
                  </y-col>
                  <y-col
                    cols="2"
                  >
                    <y-autocomplete
                      :items="[]"
                      label="Unit Conversion"
                    />
                  </y-col>
                </y-row>
              </div>
            </template>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
const isActive = ref(true)

const tabDetail = ref<'material' | 'conversion'>('material')

const removeMaterial = (n: number) => {
  console.log(n)
}
</script>
