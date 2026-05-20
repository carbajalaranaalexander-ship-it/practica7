// src/hooks/useFetch.js  ← encapsula la lógica del Paso 2
import { useState, useEffect } from 'react'

export function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!url) return
        const controller = new AbortController()

        async function fetchData() {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(url, { signal: controller.signal })
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                setData(await res.json())
            } catch (err) {
                if (err.name !== 'AbortError') setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
        return () => controller.abort()
    }, [url]) // se vuelve a ejecutar si cambia la URL

    return { data, loading, error }
}

// Uso — limpio y reutilizable:
// const { data: users, loading, error } = useFetch('/api/users')
// const { data: posts }                 = useFetch('/api/posts')