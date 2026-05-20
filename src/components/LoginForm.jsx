import { useState, useCallback } from 'react'
import { useForm } from '../hooks/useForm'

const validate = (values) => {
    const errors = {}
    if (!values.email.includes('@')) errors.email = 'Ingresa un email válido'
    if (values.password.length < 6) errors.password = 'Mínimo 6 caracteres'
    return errors
}

export function LoginForm() {
    const [toast, setToast] = useState(false)

    const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset }
        = useForm({ email: '', password: '' }, validate)

    const onSubmit = useCallback((data) => {
        console.log('Formulario enviado:', data)
        reset()
        setToast(true)
        setTimeout(() => setToast(false), 3000)
    }, [reset])

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                        id="email"
                        className={`form-input ${touched.email && errors.email ? 'error' : ''}`}
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="tu@email.com"
                        autoComplete="email"
                    />
                    {touched.email && errors.email && (
                        <span className="form-error">⚠ {errors.email}</span>
                    )}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        className={`form-input ${touched.password && errors.password ? 'error' : ''}`}
                        type="password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Mínimo 6 caracteres"
                        autoComplete="current-password"
                    />
                    {touched.password && errors.password && (
                        <span className="form-error">⚠ {errors.password}</span>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                        Iniciar sesión
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={reset}>
                        Limpiar
                    </button>
                </div>
            </form>

            {/* Toast de éxito */}
            {toast && (
                <div className="toast">
                    ✓ Formulario enviado correctamente
                </div>
            )}
        </div>
    )
}
