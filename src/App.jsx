import { Header } from './components/Header'
import { UserList } from './components/UserList'
import { ProductFilter } from './components/ProductFilter'
import { LoginForm } from './components/LoginForm'
import { useAuth } from './context/AuthContext'
import './index.css'

export default function App() {
    const { login } = useAuth()

    return (
        <div className="app-wrapper">

            <Header />

            {/* ── Hero ── */}
            <div className="hero">
                <div className="hero-tag">⚛ Práctica 7 — Semana 7</div>
                <h1 className="hero-title">React Hooks en acción</h1>
                <p className="hero-sub">
                    useEffect · useContext · useMemo · useCallback · useRef · Custom Hooks
                </p>
            </div>

            {/* ── Paso 3: useContext ── */}
            <div className="section-card">
                <p className="section-title">Paso 3 · useContext</p>
                <h2 className="section-heading">Estado global sin prop drilling</h2>
                <p style={{ fontSize: '0.875rem', color: 'var(--text2)', marginBottom: '1rem' }}>
                    El Header consume <code style={{ color: 'var(--accent)', fontFamily: 'Fira Code, monospace' }}>ThemeContext</code> y{' '}
                    <code style={{ color: 'var(--accent)', fontFamily: 'Fira Code, monospace' }}>AuthContext</code> directamente.
                    Prueba el toggle de tema y simula una sesión.
                </p>
                <button className="btn btn-primary" onClick={() => login('Ana García')}>
                    ▶ Simular login como Ana García
                </button>
            </div>

            {/* ── Paso 2: useEffect + fetch ── */}
            <div className="section-card">
                <p className="section-title">Paso 2 · useEffect + AbortController</p>
                <h2 className="section-heading">Fetch de API con limpieza</h2>
                <UserList />
            </div>

            {/* ── Paso 4: useMemo + useCallback + useRef ── */}
            <div className="section-card">
                <p className="section-title">Paso 4 · useMemo · useCallback · useRef</p>
                <h2 className="section-heading">Filtro optimizado de 5,000 productos</h2>
                <ProductFilter />
            </div>

            {/* ── Paso 5: Custom Hook ── */}
            <div className="section-card">
                <p className="section-title">Paso 5 · Custom Hook — useForm</p>
                <h2 className="section-heading">Formulario con validación reutilizable</h2>
                <LoginForm />
            </div>

        </div>
    )
}
