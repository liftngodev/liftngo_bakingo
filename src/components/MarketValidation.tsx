'use client'
import { Slab, MARKET_3W, MARKET_4W, SLAB_COLORS } from '@/lib/slabs'

interface Props {
  slabs3: Slab[]
  slabs4: Slab[]
}

export default function MarketValidation({ slabs3, slabs4 }: Props) {
  const rows = slabs3.map((s, i) => {
    const m3 = MARKET_3W[i]
    const m4 = MARKET_4W[i]
    const y3 = s.rate
    const y4 = slabs4[i]?.rate ?? 0

    const ok3 = y3 >= m3.min - 5 && y3 <= m3.max + 25
    const ok4 = y4 >= m4.min - 5 && y4 <= m4.max + 25
    const high3 = y3 > m3.max + 25
    const high4 = y4 > m4.max + 25
    const low3 = y3 < m3.min - 5
    const low4 = y4 < m4.min - 5

    return { label: m3.label, y3, y4, m3, m4, ok3, ok4, high3, high4, low3, low4, color: SLAB_COLORS[i] }
  })

  const statusColor = (ok: boolean, high: boolean, low: boolean) =>
    high ? 'var(--yellow)' : low ? 'var(--red)' : 'var(--green)'

  const statusLabel = (ok: boolean, high: boolean, low: boolean) =>
    high ? '▲ High' : low ? '▼ Low' : '✓ Good'

  return (
    <div className="fade-up fade-up-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Market context (2025–26)</div>
          {[
            { label: 'Porter / Shadowfax (3W app)', val: '₹12–₹20/km' },
            { label: 'Local unorganised market', val: '₹10–₹18/km' },
            { label: 'Mini truck / Tata Ace', val: '₹15–₹25/km' },
            { label: 'B2B contract rate (3W)', val: '₹14–₹22/km' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
              <span>{r.label}</span>
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>{r.val}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 10 }}>4-Wheeler benchmark</div>
          {[
            { label: 'Porter / Borzo LCV', val: '₹18–₹30/km' },
            { label: 'Tata Ace / Mahindra', val: '₹20–₹35/km' },
            { label: 'B2B contract (4W)', val: '₹22–₹40/km' },
            { label: 'App-based delivery van', val: '₹20–₹28/km' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
              <span>{r.label}</span>
              <span style={{ color: 'var(--text)', fontWeight: 500 }}>{r.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison table */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr', gap: 0, background: 'var(--bg3)', padding: '10px 16px', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span>Slab</span>
          <span style={{ textAlign: 'center' }}>Your 3W</span>
          <span style={{ textAlign: 'center' }}>Market 3W</span>
          <span style={{ textAlign: 'center' }}>Your 4W</span>
          <span style={{ textAlign: 'center' }}>Market 4W</span>
          <span style={{ textAlign: 'center' }}>Status</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr', padding: '11px 16px', borderTop: '1px solid var(--border)', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color, flexShrink: 0 }} />
              <span style={{ color: 'var(--muted)' }}>{r.label}</span>
            </div>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: statusColor(r.ok3, r.high3, r.low3) }}>
              ₹{r.y3}
            </div>
            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>
              ₹{r.m3.min}–₹{r.m3.max}
            </div>
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: statusColor(r.ok4, r.high4, r.low4) }}>
              ₹{r.y4}
            </div>
            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted)' }}>
              ₹{r.m4.min}–₹{r.m4.max}
            </div>
            <div style={{ textAlign: 'center', fontSize: 12, fontWeight: 600, color: statusColor(r.ok3 && r.ok4, r.high3 || r.high4, r.low3 || r.low4) }}>
              {statusLabel(r.ok3 && r.ok4, r.high3 || r.high4, r.low3 || r.low4)}
            </div>
          </div>
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div style={{ background: '#10B98115', border: '1px solid #10B98133', borderRadius: 12, padding: '14px 16px' }}>
          <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600, marginBottom: 6 }}>✓ COMPETITIVE</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Your short-haul rates (0–15 km) are well-positioned for B2B contracts where speed and reliability matter.</div>
        </div>
        <div style={{ background: '#FBBF2415', border: '1px solid #FBBF2433', borderRadius: 12, padding: '14px 16px' }}>
          <div style={{ fontSize: 11, color: 'var(--yellow)', fontWeight: 600, marginBottom: 6 }}>⚠ WATCH</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Long-haul slabs (20+ km) are near the lower end. Add a minimum trip fare to stay profitable.</div>
        </div>
        <div style={{ background: '#60A5FA15', border: '1px solid #60A5FA33', borderRadius: 12, padding: '14px 16px' }}>
          <div style={{ fontSize: 11, color: 'var(--blue)', fontWeight: 600, marginBottom: 6 }}>💡 TIP</div>
          <div style={{ fontSize: 13, color: 'var(--muted)' }}>Bakingo is a B2B client. Volume guarantee = you can offer 5–8% loyalty discount on monthly billing above ₹50K.</div>
        </div>
      </div>
    </div>
  )
}
