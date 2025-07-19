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
                  {{ company }}
                </v-col>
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
                    v-model="company.company_name"
                    label="Company Name"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_city"
                    label="City"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_phone"
                    label="Phone 1"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_phone2"
                    label="Phone 2"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_email"
                    label="Email"
                    type="email"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_npwp"
                    label="NPWP"
                    type="number"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_president"
                    label="President Name"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_president_mail"
                    label="President Mail"
                  />
                </y-col>
                <y-col
                  cols="3"
                >
                  <y-input
                    v-model="company.company_website"
                    label="Website"
                  />
                </y-col>
                <y-col
                  cols="9"
                >
                  <y-input
                    v-model="company.company_address"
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
                    @click="addBank"
                  >
                    Add Bank
                  </v-btn>
                </div>
                <y-table
                  class="mt-2 mb-3"
                  :thead="['#', 'Bank Name', 'Bank Book Number', 'Bank Book Name', 'Currency', 'Swift Code', 'Action']"
                >
                  <template #tbody>
                    <template v-if="companyBanks.length > 0">
                      <tr
                        v-for="(b, i) in companyBanks"
                        :key="i"
                      >
                        <td>{{ i + 1 }}</td>
                        <td>
                          <y-autocomplete
                            v-model="b.bank_id"
                            :items="listBank"
                            item-title="name"
                            item-value="id"
                            class="my-2"
                          />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_book_name" />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_book_no" />
                        </td>
                        <td>
                          <y-autocomplete
                            v-model="b.currency_id"
                            :items="listCurrency"
                            item-title="name"
                            item-value="id"
                          />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_swift" />
                        </td>
                        <td>
                          <v-btn
                            icon="mdi-close"
                            size="small"
                            elevation="0"
                            @click="removeBank(i)"
                          />
                        </td>
                      </tr>
                    </template>
                    <template v-else>
                      <tr>
                        <td colspan="7">
                          No Data
                        </td>
                      </tr>
                    </template>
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
                      <y-input
                        v-model="company.company_ceisa_nib"
                        label="NIB"
                      />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-input
                        v-model="company.company_ceisa_user_name"
                        label="Username"
                      />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-password
                        v-model="company.company_ceisa_password"
                        label="Password"
                      />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-password
                        v-model="company.company_ceisa_api_key"
                        label="API Key"
                      />
                    </y-col>
                    <y-col
                      cols="3"
                    >
                      <y-input
                        v-model="company.company_ceisa_prefix"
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
import { useCommonCodeStore } from '~/stores/master/common-code.store'
import { useCompanyStore } from '~/stores/master/company.store'
import type { CommonCode } from '~/types/master/common-code.types'

const tabDetail = ref<'bank' | 'branch' | 'ceisa'>('bank')
const companyStore = useCompanyStore()
const commonCodeStore = useCommonCodeStore()
const theme = useTheme()
const listCurrency = ref<CommonCode[]>([])
const listBank = ref<CommonCode[]>([])

const { company, companyBanks, deletedCompanyBankIds } = storeToRefs(companyStore)
const onSave = async () => {
  await companyStore.updateCompany()

  if (companyBanks.value.length > 0) {
    companyBanks.value.forEach(async (b) => {
      if (b.bank_id) {
        if (b.currency_id !== null) {
          await companyStore.updateCompanyBank(b.bank_id, {
            bank_id: b.bank_id,
            company_bank_book_name: b.company_bank_book_name,
            company_bank_book_no: b.company_bank_book_no,
            company_bank_swift: b.company_bank_swift,
            currency_id: b.currency_id,
            is_company_bank_active: true,
          })
        }
        else {
          console.error('currency_id is null')
        }
      }
      else {
        await companyStore.saveCompanyBank({
          bank_id: b?.bank_id || 0,
          company_bank_book_name: b.company_bank_book_name,
          company_bank_book_no: b.company_bank_book_no,
          company_bank_swift: b.company_bank_swift,
          currency_id: b?.currency_id || 0,
          is_company_bank_active: true,
        })
      }
    })
  }

  if (deletedCompanyBankIds.value.length > 0) {
    deletedCompanyBankIds.value.forEach(async (id) => {
      await companyStore.deleteCompanyBank(id)
    })
  }
}

const addBank = () => {
  companyBanks.value.push({
    company_bank_id: null,
    company_id: company.value.company_id,
    bank_id: null,
    company_bank_book_no: '',
    company_bank_book_name: '',
    currency_id: null,
    company_bank_swift: '',
    is_company_bank_active: true,
  })
}

const removeBank = (i: number) => {
  if (companyBanks.value[i]?.bank_id) {
    deletedCompanyBankIds.value.push(companyBanks.value[i].bank_id)
  }
  companyBanks.value.splice(i, 1)
}

function onCancel() {
  console.log('cancel')
}

onMounted(async () => {
  companyBanks.value = []
  deletedCompanyBankIds.value = []

  await Promise.all([
    companyStore.getCompany(),
    companyStore.getCompanyBank(),
  ])

  commonCodeStore.filter.common_category_code = 'CURRENCY'
  await commonCodeStore.getCommonCodes()
  listCurrency.value = commonCodeStore.codes

  commonCodeStore.filter.common_category_code = 'BANK'
  await commonCodeStore.getCommonCodes()
  listBank.value = commonCodeStore.codes
})
</script>
