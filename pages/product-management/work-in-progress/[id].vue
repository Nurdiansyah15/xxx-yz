import { FormWorkSheet } from '../../../.nuxt/components';
<template>
  <main>
    <page-header
      class="sticky top-0 z-10 bg-white dark:bg-zinc-800"
      title="Update Work In Progress"
      subtitle="Fill all worksheet information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        //export
        {
          label: 'Export Excel',
          icon: 'mdi-file-export',
          color: 'info',
        },
        //view list
        {
          label: 'View List',
          icon: 'mdi-file-export',
          color: 'secondary',
          to: '/product-management/worksheet',
        },

      ]"
    />
    <form-work-in-progress />
  </main>
</template>

<script setup lang="ts">
const onSave = () => {
  console.log('save')
}
</script>

<style></style>
