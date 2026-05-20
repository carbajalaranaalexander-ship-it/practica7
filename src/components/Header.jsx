import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'

export function Header() {
    const { theme, toggleTheme } = useTheme()
    const { user, logout } = useAuth()

    // Aplica el atributo data-theme al <html> para que el CSS lo detecte
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    return (
        <header className="app-header">
            <span className="header-logo">⚛ React Hooks</span>

            <div className="header-actions">

                {/* Indicador de sesión */}
                {user ? (
                    <span className="auth-badge logged-in">
                        ● {user.name}
                    </span>
                ) : (
                    <span className="auth-badge logged-out">
                        ○ No autenticado
                    </span>
                )}

                {/* Botón cerrar sesión */}
                {user && (
                    <button className="btn btn-danger" onClick={logout}>
                        Cerrar sesión
                    </button>
                )}

                {/* Toggle de tema */}
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
                    title={`Tema actual: ${theme}`}
                />

            </div>
        </header>
    )
}
