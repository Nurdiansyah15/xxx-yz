export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('token')
  const isLoggedIn = !!token.value
  // const isLoggedIn = true
  const publicPages = ['/auth']

  if (!isLoggedIn && !publicPages.includes(to.path)) {
    // return navigateTo('/auth')
  }

  if (isLoggedIn && to.path === '/auth') {
    // return navigateTo('/')
  }
})
