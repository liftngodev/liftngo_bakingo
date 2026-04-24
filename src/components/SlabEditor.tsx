'use client'
import { useState } from 'react'
import { Slab, SLAB_COLORS } from '@/lib/slabs'

interface Props {
  slabs3: Slab[]
  slabs4: Slab[]
  onChange: (slabs3: Slab[], slabs4: Slab[]) => void
}

export default function SlabEditor({ slabs3, slabs4, onChange }: Props) {
  const [local3, setLocal3] = useState(slabs3.map(s => ({ ...s })))
  const [local4, setLocal4] = useState(slabs4.map(s => ({ ...s })))
  const [saved, setSaved] = useState(false)

  const update3 = (i: number, val: number) => {
    const next = local3.map((s, j) => j === i ? { ...s, rate: val } : s)
    setLocal3(next)
  }
  const update4 = (i: number, val: number) => {
    const next = local4.map((s, j) => j === i ? { ...s, rate: val } : s)
    setLocal4(next)
  }

  const save = () => {
    onChange(local3, local4)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const auto4 = () => {
    const next = local3.map(s => ({ ...s, rate: Math.round(s.rate * 1.3) }))
    setLocal4(next)
  }

  const SlabRow = ({ s, i, value, onUpdate }: { s: Slab; i: number; value: number; onUpdate: (i: number, v: number) => void }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 90px', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: SLAB_COLORS[i], flexShrink: 0 }} />
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>
          {s.to === 999 ? `${s.from}+ km` : `${s.from}–${s.to} km`}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="range"
          min={5}
          max={250}
          step={1}
          value={value}
          onChange={e => onUpdate(i, +e.target.value)}
          style={{ flex: 1 }}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ color: 'var(--muted)', fontSize: 13 }}>₹</span>
        <input
          type="number"
          min={5}
          max={500}
          value={value}
          onChange={e => onUpdate(i, +e.target.value)}
          style={{ width: 70 }}
        />
      </div>
    </div>
  )

  return (
    <div className="fade-up fade-up-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 3W */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 16 }}>
            3-Wheeler (Auto)
          </div>
          {local3.map((s, i) => (
            <SlabRow key={i} s={s} i={i} value={s.rate} onUpdate={update3} />
          ))}
        </div>

        {/* 4W */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>
              4-Wheeler (Tempo/LCV)
            </div>
            <button
              onClick={auto4}
              style={{ fontSize: 11, color: 'var(--accent)', background: 'none', border: '1px solid var(--accent)', borderRadius: 6, padding: '4px 10px', cursor: 'pointer' }}
            >
              Auto (+30%)
            </button>
          </div>
          {local4.map((s, i) => (
            <SlabRow key={i} s={s} i={i} value={s.rate} onUpdate={update4} />
          ))}
        </div>
      </div>

      <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
        <button
          onClick={save}
          style={{
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            padding: '11px 28px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          Save Slabs
        </button>
        {saved && (
          <span style={{ color: 'var(--green)', fontSize: 13 }}>✓ Saved and applied!</span>
        )}
        <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 'auto' }}>
          Changes apply to Calculator & Quotation tabs
        </span>
      </div>
    </div>
  )
}
