const API_URL = import.meta.env.VITE_API_URL

export async function apiGet<T>(endpoint: string): Promise<T> {
  if (!API_URL) {
    throw new Error('VITE_API_URL is not configured.')
  }

  const response = await fetch(
    `${API_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`
  )

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}