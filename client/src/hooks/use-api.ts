import { useEffect, useState, useCallback } from "react"

type ApiFunction<T> = () => Promise<T>

export function useApi<T>(apiFunction: ApiFunction<T>) {
  const [data, setData] = useState<T | undefined>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<unknown>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const refetch = useCallback(() => {
    setRefreshKey((prev) => prev + 1)
  }, [])

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        const result = await apiFunction()

        if (isMounted) {
          setData(result)
        }
      } catch (error) {
        if (isMounted) {
          setError(error)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isMounted = false
    }
  }, [apiFunction, refreshKey])

  return {
    data,
    loading,
    error,
    refetch,
  }
}
