<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Company Profile"
      subtitle="Fill all company profile Information data"
      @on-save="onSave"
      @on-cancel="onCancel"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Company Profile"
          class="mt-2"
        >
          <template #content>
            <v-form>
              <y-row>
                <v-col cols="12">
                  <y-row>
                    <y-col
                      cols="1"
                    >
                      <v-img
                        aspect-ratio="1/1"
                        cover
                        class="rounded"
                        src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
                      />
                    </y-col>
                    <y-col
                      cols="5"
                    >
                      <y-file-input
                        label="Company Logo"
                        class="mt-2"
                      />
                    </y-col>
                  </y-row>
                </v-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.name"
                    label="Company Name"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.city"
                    label="City"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.phone"
                    label="Phone 1"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.phone2"
                    label="Phone 2"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.email"
                    label="Email"
                    type="email"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.npwp"
                    label="NPWP"
                    type="number"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.president"
                    label="President Name"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.presidentMail"
                    label="President Mail"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.website"
                    label="Website"
                  />
                </y-col>
                <y-col
                  cols="9"
                >
                  <y-input
                    v-model="company.address"
                    label="Address"
                  />
                </y-col>
              </y-row>
            </v-form>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card title="Detail Information">
          <template #content>
            <div
              class="bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-start overflow-hidden border-b dark:border-zinc-500 shadow-sm"
            >
              <div
                class="py-2 px-4 w-auto text-zinc-700 dark:text-zinc-200"
                :class="{
                  'bg-blue-700 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-l': tabDetail === 'bank',
                  'hover:bg-gray-300 dark:hover:bg-gray-600': tabDetail !== 'bank',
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
                class="py-2 px-4 text-zinc-700 dark:text-zinc-200 w-auto"
                :class="{
                  'bg-blue-700 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white': tabDetail === 'branch',
                  'hover:bg-gray-300 dark:hover:bg-gray-600': tabDetail !== 'branch',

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
                class="py-2 px-4 text-zinc-700 dark:text-zinc-200 w-auto"
                :class="{
                  'bg-blue-700 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-r': tabDetail === 'ceisa',
                  'hover:bg-gray-300 dark:hover:bg-gray-600': tabDetail !== 'ceisa',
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

            <div class="mt-2">
              <template v-if="tabDetail === 'bank'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
                  <h5 class="text-base text-zinc-600 dark:text-zinc-300">
                    Bank Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-bank"
                    density="compact"
                    :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                    elevation="0"
                  >
                    Add Bank
                  </v-btn>
                </div>
                <y-table
                  class="mt-2 mb-3"
                  :thead="['#', 'Bank Name', 'Bank Book Number', 'Bank Book Name', 'Currency', 'Swift Code', 'Action']"
                >
                  <template #tbody>
                    <tr
                      v-for="(b, i) in companyBanks"
                      :key="i"
                    >
                      <td>{{ i + 1 }}</td>
                      <td>{{ b.bankName }}</td>
                      <td>{{ b.bookNo }}</td>
                      <td>{{ b.bookName }}</td>
                      <td>{{ b.currencyName }}</td>
                      <td>{{ b.swift }}</td>
                      <td>
                        <v-btn
                          prepend-icon="mdi-trash-can-outline"
                          density="compact"
                          elevation="0"
                        />
                      </td>
                    </tr>
                  </template>
                </y-table>
              </template>

              <template v-if="tabDetail === 'branch'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
                  <h5 class="text-base text-zinc-600 dark:text-zinc-300">
                    Branch Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-source-branch-plus"
                    density="compact"
                    :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                    elevation="0"
                  >
                    Add Branch
                  </v-btn>
                </div>
                <y-table
                  class="mt-2 mb-3"
                  :thead="['#', 'Branch Name', 'Address', 'City', 'Phone 1', 'Phone 2', 'Email', 'NPWP', 'President Name', 'President Mail', 'Website', 'Action']"
                >
                  <template #tbody>
                    <tr>
                      <td>1</td>
                    </tr>
                  </template>
                </y-table>
              </template>

              <template v-if="tabDetail === 'ceisa'">
                <div>
                  <h5 class="text-base mb-3 text-zinc-600 dark:text-zinc-300">
                    Ceisa Information
                  </h5>

                  <y-row>
                    <y-col
                      cols="3"
                    >
                      <y-input label="NIB" />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-input label="Username" />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-password label="Password" />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-password label="API Key" />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-input
                        label="Prefix (4 digits)"
                        maxlength="4"
                      />
                    </y-col>
                  </y-row>
                </div>
              </template>
            </div>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script setup lang="ts">
import { useCompanyStore } from '~/stores/master/company.store'

const tabDetail = ref<'bank' | 'branch' | 'ceisa'>('bank')
const companyStore = useCompanyStore()
const theme = useTheme()

const { company, companyBanks } = storeToRefs(companyStore)
const onSave = async () => {
  await companyStore.updateCompany()
}

function onCancel() {
  console.log('cancel')
}

onMounted(async () => {
  companyBanks.value = []

  await Promise.all([
    companyStore.getCompany(),
    companyStore.getCompanyBank(),
  ])
})
</script>
