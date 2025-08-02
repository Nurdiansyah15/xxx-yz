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

  const toFormData = <T extends Record<string, unknown>>(data: T): FormData => {
    const formData = new FormData()

    for (const key in data) {
      const value = data[key]

      if (value === undefined || value === null) {
        continue
      }

      if (Array.isArray(value)) {
        value.forEach((v, i) => {
          if (v instanceof File || v instanceof Blob) {
            formData.append(`${key}[${i}]`, v)
          }
          else {
            formData.append(`${key}[${i}]`, String(v))
          }
        })
        continue
      }

      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value)
        continue
      }

      formData.append(key, String(value))
    }

    return formData
  }

  const get = async <T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'GET',
        headers: buildHeaders(),
        params,
      })
    }
    catch (error) {
      console.error(`[GET] ${url} failed:`, error)
      // if error is 401, redirect to login
      if (error?.response?.status === 401) {
        await navigateTo('/auth')
      }
      throw error
    }
  }

  const post = async <
    T = unknown,
    D extends Record<string, unknown> = Record<string, unknown>,
  >(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: D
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
    }
    catch (error) {
      handleApiError(error, 'POST', url)
      throw error // Ensure function always returns/rejects a Promise
    }
  }

  const put = async <
    T = unknown,
    D extends Record<string, unknown> = Record<string, unknown>,
  >(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: D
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
    }
    catch (error) {
      handleApiError(error, 'PUT', url)
      throw error
    }
  }

  const patch = async <
    T = unknown,
    D extends Record<string, unknown> = Record<string, unknown>,
  >(
    url: string,
    {
      data,
      isMultipart = false,
    }: {
      data: D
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
    }
    catch (error) {
      handleApiError(error, 'PATCH', url)
      throw error
    }
  }

  const del = async <T = unknown>(url: string): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        baseURL,
        method: 'DELETE',
        headers: buildHeaders(),
      })
    }
    catch (error) {
      handleApiError(error, 'DELETE', url)
      throw error
    }
  }

  const download = async (
    url: string,
    params?: Record<string, unknown>,
    filename?: string, // optional custom filename
  ) => {
    try {
      const stringParams = params
        ? Object.fromEntries(
            Object.entries(params).map(([key, value]) => [key, String(value)]),
          )
        : undefined
      const response = await fetch(
        `${baseURL}${url}${
          stringParams ? '?' + new URLSearchParams(stringParams).toString() : ''
        }`,
        {
          method: 'GET',
          headers: buildHeaders(),
        },
      )

      if (!response.ok)
        throw new Error(`Failed to download: ${response.statusText}`)

      const blob = await response.blob()

      const disposition = response.headers.get('content-disposition')
      let inferredFilename = filename ?? 'file'

      if (disposition && disposition.includes('filename=')) {
        const match = disposition.match(/filename="?(.+?)"?($|;)/)
        if (match) {
          inferredFilename = decodeURIComponent(match[1])
        }
      }

      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = inferredFilename
      document.body.appendChild(link)
      link.click()
      link.remove()
    }
    catch (error) {
      handleApiError(error, 'GET', url)
      throw error
    }
  }

  function handleApiError(error: unknown, method: string, url: string) {
    console.error(`[${method}] ${url} failed:`, error)

    if (error?.data?.errors && typeof error?.data?.errors === 'string') {
      throw new Error(error?.data?.errors)
    }
    if (error?.data?.errors && typeof error?.data?.errors === 'object') {
      const messages = Object.entries(error?.data?.errors)
        .map(([field, msg]) => `${field}: ${msg}`)
        .join('\n')

      throw new Error(messages)
    }

    if (error?.data?.message) {
      throw new Error(error?.data?.message)
    }

    throw error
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
