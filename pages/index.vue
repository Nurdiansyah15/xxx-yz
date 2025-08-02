<template>
  <v-container>
    <v-row>
      <!-- Profile Card -->
      <v-col
        cols="12"
        md="6"
      >
        <v-card
          elevation="2"
          class="pa-4"
        >
          <v-card-title class="text-h6 font-weight-bold">
            👤 User Info
          </v-card-title>
          <v-divider class="mb-3" />
          <v-list density="compact">
            <v-list-item>
              <v-list-item-title>ID</v-list-item-title>
              <v-list-item-subtitle>{{ user?.user_id }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Username</v-list-item-title>
              <v-list-item-subtitle>{{ user?.user_name }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Email</v-list-item-title>
              <v-list-item-subtitle>
                {{
                  user?.user_email
                }}
              </v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Role</v-list-item-title>
              <v-list-item-subtitle>{{ user?.user_role }}</v-list-item-subtitle>
            </v-list-item>
            <v-list-item v-if="user?.user_work_place">
              <v-list-item-title>Work Place</v-list-item-title>
              <v-list-item-subtitle>
                {{
                  user?.user_work_place
                }}
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>

      <!-- Permissions Table -->
      <v-col
        cols="12"
        md="6"
      >
        <v-card
          elevation="2"
          class="pa-4"
        >
          <v-card-title class="text-h6 font-weight-bold">
            🔐 Permissions
          </v-card-title>
          <v-divider class="mb-3" />
          <v-table dense>
            <thead>
              <tr>
                <th>Module</th>
                <th class="text-center">
                  Create
                </th>
                <th class="text-center">
                  Read
                </th>
                <th class="text-center">
                  Update
                </th>
                <th class="text-center">
                  Delete
                </th>
                <th class="text-center">
                  Print
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(permission, index) in user?.user_permissions || []"
                :key="index"
              >
                <td>{{ permission.module }}</td>
                <td class="text-center">
                  <v-icon :color="permission.create ? 'green' : 'red'">
                    {{ permission.create ? "mdi-check" : "mdi-close" }}
                  </v-icon>
                </td>
                <td class="text-center">
                  <v-icon :color="permission.read ? 'green' : 'red'">
                    {{ permission.read ? "mdi-check" : "mdi-close" }}
                  </v-icon>
                </td>
                <td class="text-center">
                  <v-icon :color="permission.update ? 'green' : 'red'">
                    {{ permission.update ? "mdi-check" : "mdi-close" }}
                  </v-icon>
                </td>
                <td class="text-center">
                  <v-icon :color="permission.delete ? 'green' : 'red'">
                    {{ permission.delete ? "mdi-check" : "mdi-close" }}
                  </v-icon>
                </td>
                <td class="text-center">
                  <v-icon :color="permission.print ? 'green' : 'red'">
                    {{ permission.print ? "mdi-check" : "mdi-close" }}
                  </v-icon>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth/auth.store'

const auth = useAuthStore()
const { user } = storeToRefs(auth) // <-- sekarang reactive
</script>
