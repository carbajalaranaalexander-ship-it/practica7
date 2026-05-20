// src/components/RenderCounter.jsx
import { useState, useRef } from 'react'

export function RenderCounter({ label = 'Componente' }) {
    const renderCount = useRef(0)
    renderCount.current += 1

    return (
        <div style={{ padding: '8px', border: '1px dashed #ccc', margin: '4px' }}>
            <span style={{ fontSize: '12px', color: '#888' }}>
                {label} — renders: <strong>{renderCount.current}</strong>
            </span>
        </div>
    )
}