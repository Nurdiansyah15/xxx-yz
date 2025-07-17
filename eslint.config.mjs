// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'vue/multi-word-component-names': 'off',
    'tailwindcss/no-custom-classname': 'off',
    'vue/no-v-html': 'off',
  },
  // plugins: {
  //   // tailwindcss: require('eslint-plugin-tailwindcss'),
  // },
  // extends: [
  //   'plugin:tailwindcss/recommended',
  // ],
})
