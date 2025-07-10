export const useNavbarStore = defineStore('navbarStore', () => {
  const title = ref('Home')
  const subtitle = ref('Home')

  return {
    title,
    subtitle,
  }
})
