import { useState, useMemo, useCallback, useRef } from 'react'

const PRODUCTS = Array.from({ length: 5000 }, (_, i) => ({
    id: i,
    name: `Producto ${i}`,
    price: Math.random() * 1000,
    category: ['A', 'B', 'C'][i % 3],
}))

export function ProductFilter() {
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('all')
    const [count, setCount] = useState(0)
    const searchRef = useRef(null)

    const filtered = useMemo(() => {
        return PRODUCTS.filter(p => {
            const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
            const matchCat = category === 'all' || p.category === category
            return matchSearch && matchCat
        })
    }, [search, category])

    const handleClear = useCallback(() => {
        setSearch('')
        setCategory('all')
        searchRef.current?.focus()
    }, [])

    return (
        <div>
            <div className="filter-controls">
                <input
                    ref={searchRef}
                    className="filter-input"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="🔍 Buscar producto..."
                />
                <select
                    className="filter-select"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="all">Todas las categorías</option>
                    <option value="A">Categoría A</option>
                    <option value="B">Categoría B</option>
                    <option value="C">Categoría C</option>
                </select>
                <button className="btn btn-ghost" onClick={handleClear}>
                    ✕ Limpiar
                </button>
                <button
                    className="btn"
                    onClick={() => setCount(c => c + 1)}
                    style={{ fontFamily: 'Fira Code, monospace', fontSize: '0.8rem' }}
                >
                    count: {count}
                </button>
            </div>

            {/* Contador animado */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span
                    key={filtered.length}   // key cambia → re-monta → dispara animación
                    className="results-badge"
                >
                    {filtered.length.toLocaleString()} resultados
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text2)' }}>
                    {search || category !== 'all'
                        ? `Filtrando de ${PRODUCTS.length.toLocaleString()} productos`
                        : 'Escribe para filtrar · useMemo evita recálculo innecesario'}
                </span>
            </div>
        </div>
    )
}
