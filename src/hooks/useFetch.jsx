import { useState, useEffect } from 'react'

const DEFAULT_HEADERS = {
  accept: 'application/json',
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
}
export default function useFetch(
  { url = '', method = 'GET', headers = {} },
  { enabled } = { enabled: true },
) {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (enabled) {
      setIsLoading(true)
      fetch(`${import.meta.env.VITE_API_HOST}${url}`, {
        method: method,
        headers: {
          ...DEFAULT_HEADERS,
          ...headers,
        },
      })
        .then(async (res) => {
          const data = await res.json()

          setData(data)
        })
        .catch((err) => {
          console.error(err)
        })
        .finally(() => {
          setIsLoading(false)
        })
    }
  }, [url, method, JSON.stringify(headers), enabled])

  return { data, isLoading }
}
