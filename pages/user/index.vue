<template>
  <main>
    <y-master-tab />

    <y-breadcrumb
      title="Company Profile"
      subtitle="Fill all company profile Information data"
      @on-save="onSave"
      @on-cancel="onCancel"
    />

    <v-row>
      <v-col cols="12">
        <y-card title="Company Profile">
          <template #content>
            <v-form>
              <v-row no-gutters>
                <v-col cols="12">
                  <v-row no-gutters>
                    <v-col
                      cols="1"
                      class="pb-3 pr-3"
                    >
                      <v-img
                        aspect-ratio="1/1"
                        cover
                        class="rounded"
                        src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
                      />
                    </v-col>
                    <v-col
                      cols="5"
                      class="pb-3 pr-3"
                    >
                      <y-file-input
                        label="Company Logo"
                        class="mt-2"
                      />
                    </v-col>
                  </v-row>
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input
                    v-model="companyName"
                    label="Company Name"
                  />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="City" />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="Phone 1" />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="Phone 2" />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input
                    label="Email"
                    type="email"
                  />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input
                    label="NPWP"
                    type="number"
                  />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="President Name" />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="President Mail" />
                </v-col>
                <v-col
                  cols="3"
                  class="pb-3 pr-3"
                >
                  <y-input label="Website" />
                </v-col>
                <v-col
                  cols="6"
                  class="pb-3 pr-3"
                >
                  <y-input label="Address" />
                </v-col>
              </v-row>
            </v-form>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <v-card
          variant="outlined"
          class="mx-auto border-2 !border-gray-300"
        >
          <template #title>
            <div
              class="flex justify-start items-center text-zinc-700 gap-2 mb-0"
            >
              <button
                class="hover:bg-gray-200 rounded px-1"
                @click="showDetailCard = !showDetailCard"
              >
                <v-icon size="17">
                  mdi-eye
                </v-icon>
              </button>
              <h5 class="text-base text-zinc-600">
                Detail Information
              </h5>
            </div>
          </template>
          <v-card-text
            v-if="showDetailCard"
            class="transition-all duration-300 ease-in-out"
          >
            <div
              class="bg-gray-200 rounded flex items-center justify-start overflow-hidden border-b shadow-sm"
            >
              <div
                class="py-2 px-4 w-auto text-zinc-700"
                :class="{
                  'bg-blue-800 text-white rounded-l': tabDetail === 'bank',
                }"
              >
                <button
                  class="cursor-pointer"
                  @click="tabDetail = 'bank'"
                >
                  Bank
                </button>
              </div>
              <div
                class="py-2 px-4 text-zinc-700 w-auto"
                :class="{
                  'bg-blue-800 text-white': tabDetail === 'branch',
                }"
              >
                <button
                  class="cursor-pointer"
                  @click="tabDetail = 'branch'"
                >
                  Branch
                </button>
              </div>
              <div
                class="py-2 px-4 text-zinc-700 w-auto"
                :class="{
                  'bg-blue-800 text-white rounded-r': tabDetail === 'ceisa',
                }"
              >
                <button
                  class="cursor-pointer"
                  @click="tabDetail = 'ceisa'"
                >
                  Ceisa
                </button>
              </div>
            </div>

            <div class="mt-3">
              <template v-if="tabDetail === 'bank'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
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
                <v-table
                  density="compact"
                  fixed-header
                  class="mt-3"
                >
                  <thead>
                    <tr>
                      <th class="!bg-blue-800 text-zinc-100 rounded-l">
                        #
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Bank Name
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Number
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Book Name
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Currency
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Swift Code
                      </th>
                      <th class="!bg-blue-800 text-zinc-100 rounded-r">
                        Action
                      </th>
                    </tr>
                  </thead>
                </v-table>
              </template>

              <template v-if="tabDetail === 'branch'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
                  <h5 class="text-base text-zinc-600">
                    Branch Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-source-branch-plus"
                    density="compact"
                    color="grey-lighten-2"
                    elevation="0"
                  >
                    Add Branch
                  </v-btn>
                </div>
                <v-table
                  density="compact"
                  fixed-header
                  class="mt-3"
                >
                  <thead>
                    <tr>
                      <th class="!bg-blue-800 text-zinc-100 rounded-l">
                        #
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Branch Name
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Address
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        City
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Phone 1
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Phone 2
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Email
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        NPWP
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Website
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        PIC Name
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        PIC Phone
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        PIC Mail
                      </th>
                      <th class="!bg-blue-800 text-zinc-100">
                        Workplace
                      </th>
                      <th class="!bg-blue-800 text-zinc-100 rounded-r">
                        Action
                      </th>
                    </tr>
                  </thead>
                </v-table>
              </template>

              <template v-if="tabDetail === 'ceisa'">
                <div>
                  <h5 class="text-base mb-3 text-zinc-600">
                    Ceisa Information
                  </h5>

                  <v-row no-gutters>
                    <v-col
                      cols="3"
                      class="pb-3 pr-3"
                    >
                      <v-text-field
                        label="NIB"
                        density="compact"
                        hide-details
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      cols="3"
                      class="pb-3 pr-3"
                    >
                      <v-text-field
                        label="Username"
                        density="compact"
                        hide-details
                        variant="outlined"
                      />
                    </v-col>
                    <v-col
                      cols="3"
                      class="pb-3 pr-3"
                    >
                      <v-text-field
                        variant="outlined"
                        density="compact"
                        :append-inner-icon="
                          passwordVisible ? 'mdi-eye' : 'mdi-eye-off'
                        "
                        :type="passwordVisible ? 'text' : 'password'"
                        clearable
                        hide-details
                        label="Password"
                        @click:append-inner="passwordVisible = !passwordVisible"
                      />
                    </v-col>
                    <v-col
                      cols="3"
                      class="pb-3 pr-3"
                    >
                      <v-text-field
                        variant="outlined"
                        density="compact"
                        :append-inner-icon="
                          apiKeyVisible ? 'mdi-eye' : 'mdi-eye-off'
                        "
                        :type="apiKeyVisible ? 'text' : 'password'"
                        clearable
                        hide-details
                        label="API Key"
                        @click:append-inner="apiKeyVisible = !apiKeyVisible"
                      />
                    </v-col>
                    <v-col
                      cols="3"
                      class="pb-3 pr-3"
                    >
                      <v-text-field
                        label="Prefix (4 digits)"
                        density="compact"
                        hide-details
                        variant="outlined"
                        maxlength="4"
                      />
                    </v-col>
                  </v-row>
                </div>
              </template>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </main>
</template>

<script setup lang="ts">
const tabDetail = ref<'bank' | 'branch' | 'ceisa'>('bank')

const showDetailCard = ref(false)

const passwordVisible = ref<boolean>(false)
const apiKeyVisible = ref<boolean>(false)
const companyName = ref<string>('')

function onSave() {
  console.log('save')
}

function onCancel() {
  console.log('cancel')
}
</script>
