'use client'
import { useState } from 'react'
import { DEFAULT_SLABS_3W, DEFAULT_SLABS_4W, Slab } from '@/lib/slabs'
import Calculator from '@/components/Calculator'
import SlabEditor from '@/components/SlabEditor'
import MarketValidation from '@/components/MarketValidation'
import QuoteGenerator from '@/components/QuoteGenerator'

const TABS = [
  { id: 'calc',   label: 'Fare Calculator' },
  { id: 'slabs',  label: 'Edit Slabs' },
  { id: 'market', label: 'Market Validation' },
  { id: 'quote',  label: 'Generate Quotation' },
]

export default function Home() {
  const [tab, setTab] = useState('calc')
  const [slabs3, setSlabs3] = useState<Slab[]>(DEFAULT_SLABS_3W.map(s => ({ ...s })))
  const [slabs4, setSlabs4] = useState<Slab[]>(DEFAULT_SLABS_4W.map(s => ({ ...s })))

  const handleSlabChange = (s3: Slab[], s4: Slab[]) => {
    setSlabs3(s3)
    setSlabs4(s4)
  }

  return (
    <main style={{ minHeight: '100vh', padding: '0 0 60px' }}>
      {/* Header */}
      <div style={{
        borderBottom: '1px solid var(--border)',
        padding: '28px 40px 24px',
        position: 'sticky',
        top: 0,
        background: 'var(--bg)',
        zIndex: 10,
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: '#fff'
              }}>L</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800, lineHeight: 1 }}>
                  Logistics Quotation
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                  B2B fare calculator · Bakingo fulfillment
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ fontSize: 11, color: 'var(--muted2)', background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px' }}>
              3W & 4W
            </div>
            <div style={{ fontSize: 11, color: 'var(--accent)', background: '#F9731615', border: '1px solid #F9731633', borderRadius: 6, padding: '4px 10px' }}>
              Slab pricing
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 40px 0' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 28, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: 4, width: 'fit-content' }}>
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '9px 20px',
                borderRadius: 9,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 13,
                background: tab === t.id ? 'var(--accent)' : 'transparent',
                color: tab === t.id ? '#fff' : 'var(--muted)',
                transition: 'all 0.15s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'calc'   && <Calculator slabs3={slabs3} slabs4={slabs4} />}
        {tab === 'slabs'  && <SlabEditor slabs3={slabs3} slabs4={slabs4} onChange={handleSlabChange} />}
        {tab === 'market' && <MarketValidation slabs3={slabs3} slabs4={slabs4} />}
        {tab === 'quote'  && <QuoteGenerator slabs3={slabs3} slabs4={slabs4} />}
      </div>
    </main>
  )
}
