export function useApi() {
  const config = useRuntimeConfig()
  const token = useCookie('token')

 const baseURL: string = config.public.baseApi as string


  const buildHeaders = (isMultipart = false) => {
    const headers: Record<string, string> = {}

    if (token.value) {
      headers['Authorization'] = `Bearer ${token.value}`
    }

    if (!isMultipart) {
      headers['Content-Type'] = 'application/json'
    }

    return headers
  }

  const toFormData = (data: Record<string, any>): FormData => {
    const formData = new FormData()
    for (const key in data) {
      const value = data[key]
      if (Array.isArray(value)) {
        value.forEach((v, i) => {
          formData.append(`${key}[${i}]`, v)
        })
      } else if (value !== undefined && value !== null) {
        formData.append(key, value)
      }
    }
    return formData
  }

  const get = async <T = any>(url: string, params?: Record<string, any>): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'GET',
        headers: buildHeaders(),
        params,
      })
    } catch (error) {
      console.error(`[GET] ${url} failed:`, error)
      throw error
    }
  }

  const post = async <T = any>(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: any
      isMultipart?: boolean
    },
  ): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'POST',
        headers: buildHeaders(isMultipart),
        body: isMultipart ? toFormData(data) : data,
      })
    } catch (error) {
      console.error(`[POST] ${url} failed:`, error)
      throw error
    }
  }

  const put = async <T = any>(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: any
      isMultipart?: boolean
    },
  ): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'PUT',
        headers: buildHeaders(isMultipart),
        body: isMultipart ? toFormData(data) : data,
      })
    } catch (error) {
      console.error(`[PUT] ${url} failed:`, error)
      throw error
    }
  }

  const patch = async <T = any>(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: any
      isMultipart?: boolean
    },
  ): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'PATCH',
        headers: buildHeaders(isMultipart),
        body: isMultipart ? toFormData(data) : data,
      })
    } catch (error) {
      console.error(`[PATCH] ${url} failed:`, error)
      throw error
    }
  }

  const del = async <T = any>(url: string): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'DELETE',
        headers: buildHeaders(),
      })
    } catch (error) {
      console.error(`[DELETE] ${url} failed:`, error)
      throw error
    }
  }

  const download = async (url: string, params?: Record<string, any>) => {
    try {
      const blob = await $fetch<Blob>(url, {
        baseURL,
        method: 'GET',
        headers: buildHeaders(),
        params,
        responseType: 'blob',
      })

      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'file'
      link.click()
    } catch (error) {
      console.error(`[DOWNLOAD] ${url} failed:`, error)
      throw error
    }
  }

  return {
    get,
    post,
    put,
    patch,
    del,
    download,
  }
}
