'use client'
import { useState } from 'react'
import { calcFare, Slab, SLAB_COLORS, MIN_FARE_3W, MIN_FARE_4W } from '@/lib/slabs'

interface Props {
  slabs3: Slab[]
  slabs4: Slab[]
}

const LOADING_OPTIONS = [
  { value: 0,   label: "Bakingo's person loads (₹0)" },
  { value: 100, label: 'Our driver loads — standard (₹100)' },
  { value: 150, label: 'Our driver loads — heavy goods (₹150)' },
]

export default function Calculator({ slabs3, slabs4 }: Props) {
  const [vtype, setVtype] = useState<'3' | '4'>('3')
  const [km, setKm] = useState(12)
  const [loading, setLoading] = useState(0)

  const slabs = vtype === '3' ? slabs3 : slabs4
  const minFare = vtype === '3' ? MIN_FARE_3W : MIN_FARE_4W
  const parts = calcFare(slabs, km)
  const subtotal = parts.reduce((a, b) => a + b.cost, 0) + loading
  const total = Math.max(subtotal, minFare)
  const minApplied = subtotal < minFare

  const MAX_KM = 35
  const segments = slabs.map((s, i) => ({
    from: s.from,
    to: Math.min(s.to === 999 ? MAX_KM : s.to, MAX_KM),
    color: SLAB_COLORS[i],
    rate: s.rate,
  })).filter(s => s.from < MAX_KM)

  return (
    <div className="fade-up fade-up-1">
      {/* Vehicle selector */}
      <div className="flex gap-3 mb-6">
        {(['3', '4'] as const).map(v => (
          <button
            key={v}
            onClick={() => setVtype(v)}
            style={{
              background: vtype === v ? 'var(--accent)' : 'var(--bg3)',
              color: vtype === v ? '#fff' : 'var(--muted)',
              border: `1px solid ${vtype === v ? 'var(--accent)' : 'var(--border2)'}`,
              borderRadius: 10,
              padding: '10px 24px',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {v === '3' ? '3-Wheeler (Auto)' : '4-Wheeler (Tempo/LCV)'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Distance slider */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Distance</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <input type="range" min={1} max={50} step={1} value={km} onChange={e => setKm(+e.target.value)} style={{ flex: 1 }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, color: 'var(--accent)', minWidth: 70, textAlign: 'right' }}>
              {km} km
            </span>
          </div>
          {/* visual bar */}
          <div style={{ marginTop: 12, position: 'relative', height: 8, borderRadius: 4, background: 'var(--bg3)' }}>
            {segments.map((s, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${(s.from / MAX_KM) * 100}%`,
                width: `${((s.to - s.from) / MAX_KM) * 100}%`,
                height: 8,
                background: s.color,
                opacity: 0.55,
                borderRadius: i === 0 ? '4px 0 0 4px' : i === segments.length - 1 ? '0 4px 4px 0' : 0,
              }} />
            ))}
            <div style={{
              position: 'absolute',
              left: `${Math.min(km / MAX_KM, 1) * 100}%`,
              top: -4,
              width: 4,
              height: 16,
              background: 'var(--text)',
              borderRadius: 2,
              transform: 'translateX(-50%)',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--muted2)', marginTop: 4 }}>
            <span>0</span><span>3</span><span>10</span><span>15</span><span>20</span><span>25+</span>
          </div>
        </div>

        {/* Loading option */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Loading charge</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {LOADING_OPTIONS.map(opt => (
              <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 13, color: loading === opt.value ? 'var(--text)' : 'var(--muted)' }}>
                <div style={{
                  width: 16, height: 16, borderRadius: '50%',
                  border: `2px solid ${loading === opt.value ? 'var(--accent)' : 'var(--border2)'}`,
                  background: loading === opt.value ? 'var(--accent)' : 'transparent',
                  flexShrink: 0, cursor: 'pointer',
                }} onClick={() => setLoading(opt.value)} />
                <span onClick={() => setLoading(opt.value)}>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Slabs grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 20 }}>
        {slabs.map((s, i) => {
          const isActive = parts.some(p => p.label.startsWith(s.from.toString()))
          return (
            <div key={i} style={{
              background: isActive ? `${SLAB_COLORS[i]}15` : 'var(--bg2)',
              border: `1px solid ${isActive ? SLAB_COLORS[i] + '55' : 'var(--border)'}`,
              borderRadius: 10,
              padding: '10px 12px',
              transition: 'all 0.2s',
            }}>
              <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>
                {s.to === 999 ? `${s.from}+ km` : `${s.from}–${s.to} km`}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: isActive ? SLAB_COLORS[i] : 'var(--muted)' }}>
                ₹{s.rate}
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted2)' }}>per km</div>
            </div>
          )
        })}
      </div>

      {/* Fare breakdown */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px' }}>
        <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>Fare breakdown</div>
        {parts.map((p, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
            <span>{p.label} &nbsp;×&nbsp; ₹{p.rate}/km &nbsp;×&nbsp; {p.km.toFixed(1)} km</span>
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>₹{p.cost.toFixed(0)}</span>
          </div>
        ))}
        {loading > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
            <span>Loading charge</span>
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>₹{loading}</span>
          </div>
        )}
        {minApplied && (
          <div style={{ fontSize: 12, color: 'var(--yellow)', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
            ⚠ Minimum fare applied (₹{minFare})
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14, marginTop: 4 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Total Fare</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--accent)' }}>₹{total.toFixed(0)}</span>
        </div>
        <div style={{ textAlign: 'right', fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          ₹{(total / km).toFixed(1)}/km effective rate
        </div>
      </div>
    </div>
  )
}
