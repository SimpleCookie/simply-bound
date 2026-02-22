import type { ApiError } from '@simply-bound/shared'

export class ApiClientResponseError extends Error {
  readonly apiError: ApiError

  constructor(apiError: ApiError) {
    super(apiError.message)
    this.name = 'ApiClientResponseError'
    this.apiError = apiError
  }
}

export type ApiClientConfig = {
  readonly baseUrl: string
  readonly getAccessToken?: () => string | null
}

const parseApiError = async (response: Response): Promise<ApiError> => {
  try {
    const data = (await response.json()) as ApiError
    return data
  } catch {
    return {
      type: 'Unknown',
      message: response.statusText || 'Unknown API error',
    }
  }
}

export const createHttpClient = (config: ApiClientConfig) => {
  const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
    const headers = new Headers(init.headers)
    headers.set('Content-Type', 'application/json')

    const token = config.getAccessToken?.()
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

    const response = await fetch(`${config.baseUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers,
    })

    if (!response.ok) {
      throw new ApiClientResponseError(await parseApiError(response))
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await response.json()) as T
  }

  return {
    get: <T>(path: string): Promise<T> => request<T>(path),
    post: <T>(path: string, body?: unknown): Promise<T> =>
      request<T>(path, {
        method: 'POST',
        body: body ? JSON.stringify(body) : null,
      }),
    patch: <T>(path: string, body?: unknown): Promise<T> =>
      request<T>(path, {
        method: 'PATCH',
        body: body ? JSON.stringify(body) : null,
      }),
    put: <T>(path: string, body?: unknown): Promise<T> =>
      request<T>(path, {
        method: 'PUT',
        body: body ? JSON.stringify(body) : null,
      }),
    delete: <T>(path: string): Promise<T> =>
      request<T>(path, {
        method: 'DELETE',
      }),
  }
}
