<template>
  <div
    class="bg-gray-200 rounded mt-2 flex items-center justify-start overflow-hidden border-b shadow-sm"
  >
    <div class="bg-blue-800 py-2 px-4 text-white w-auto rounded-l hover:bg-blue-700">
      <nuxt-link to="/user">Company Profile</nuxt-link>
    </div>

    <div class="py-2 px-4 text-zinc-700 w-auto hover:bg-gray-300">
      <nuxt-link
        to="/user"
        class="hover:underline"
      >User</nuxt-link>
    </div>

    <div class="py-2 px-4 text-zinc-700 w-auto hover:bg-gray-300">
      <nuxt-link
        to="/user"
        class="hover:underline"
      >User</nuxt-link>
    </div>

    <div class="py-2 px-4 text-zinc-700 w-auto rounded-r hover:bg-gray-300">
      <nuxt-link
        to="/user"
        class="hover:underline"
      >User</nuxt-link>
    </div>
  </div>
</template>
