export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('token')
//   const isLoggedIn = !!token.value
  const isLoggedIn = true
  const publicPages = ['/login', '/register']

  if (!isLoggedIn && !publicPages.includes(to.path)) {
    // return navigateTo('/login')
  }

  if (isLoggedIn && to.path === '/login') {
    // return navigateTo('/dashboard')
  }
})
