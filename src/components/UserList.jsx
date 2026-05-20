import { useState, useEffect } from 'react'

export function UserList() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        async function fetchUsers() {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(
                    'https://jsonplaceholder.typicode.com/users',
                    { signal: controller.signal }
                )
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                const data = await res.json()
                // Pequeño delay para apreciar el skeleton
                await new Promise(r => setTimeout(r, 600))
                setUsers(data)
            } catch (err) {
                if (err.name !== 'AbortError') setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
        return () => controller.abort()
    }, [])

    if (loading) return (
        <div>
            {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
            <div className="loading-wrap">
                <div className="spinner" />
                <span className="loading-text">Cargando usuarios desde API...</span>
            </div>
        </div>
    )

    if (error) return (
        <div className="error-state">
            ⚠ Error al cargar: {error}
        </div>
    )

    return (
        <ul className="user-list">
            {users.map((u, i) => (
                <li
                    key={u.id}
                    className="user-item"
                    style={{ animationDelay: `${i * 0.06}s` }}
                >
                    <div className="user-avatar">
                        {u.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                        <p className="user-name">{u.name}</p>
                        <p className="user-email">{u.email}</p>
                    </div>
                </li>
            ))}
        </ul>
    )
}
