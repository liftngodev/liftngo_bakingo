'use client'
import { useState } from 'react'
import { Slab, calcFare, MIN_FARE_3W, MIN_FARE_4W } from '@/lib/slabs'

interface Props {
  slabs3: Slab[]
  slabs4: Slab[]
}

export default function QuoteGenerator({ slabs3, slabs4 }: Props) {
  const [client, setClient] = useState('Bakingo')
  const [company, setCompany] = useState('')
  const [pickup, setPickup] = useState('')
  const [avgKm, setAvgKm] = useState(15)
  const [vtype, setVtype] = useState<'3' | '4' | 'both'>('both')
  const [loadCharge, setLoadCharge] = useState(0)
  const [loadLabel, setLoadLabel] = useState("Loaded by client")
  const [gst, setGst] = useState(0)
  const [terms, setTerms] = useState('Weekly payment')
  const [quote, setQuote] = useState('')
  const [copied, setCopied] = useState(false)

  const setLoad = (v: number, label: string) => { setLoadCharge(v); setLoadLabel(label) }

  const slabTable = (slabs: Slab[], label: string, minFare: number): string => {
    const divider = '─'.repeat(46)
    let lines = `  ${label}\n  ${divider}\n`
    lines += `  ${'Slab'.padEnd(16)}${'Rate'.padEnd(14)}Billing\n`
    lines += `  ${divider}\n`
    slabs.forEach(s => {
      const range = s.to === 999 ? `${s.from} km onwards` : `${s.from} – ${s.to} km`
      lines += `  ${range.padEnd(16)}₹${String(s.rate).padEnd(14)}per km\n`
    })
    const parts = calcFare(slabs, avgKm)
    const sub = parts.reduce((a, b) => a + b.cost, 0) + loadCharge
    const total = Math.max(sub, minFare)
    const gstAmt = total * (gst / 100)
    const grand = total + gstAmt

    lines += `\n  Sample fare for ${avgKm} km:\n`
    parts.forEach(p => {
      lines += `    ${p.label} (${p.km.toFixed(1)} km × ₹${p.rate}) = ₹${p.cost.toFixed(0)}\n`
    })
    if (loadCharge > 0) lines += `    Loading charge = ₹${loadCharge}\n`
    if (sub < minFare) lines += `    Minimum fare applied = ₹${minFare}\n`
    lines += `    Subtotal = ₹${total.toFixed(0)}\n`
    if (gst > 0) lines += `    GST (${gst}%) = ₹${gstAmt.toFixed(0)}\n`
    lines += `    TOTAL = ₹${grand.toFixed(0)}\n`
    return lines
  }

  const generate = () => {
    const today = new Date()
    const dateStr = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`
    const line = '═'.repeat(48)

    let q = `${line}\n`
    q += `  LOGISTICS SERVICE QUOTATION\n`
    q += `${line}\n`
    q += `  Date      : ${dateStr}\n`
    q += `  From      : ${company || '[Your Company Name]'}\n`
    q += `  To        : ${client}\n`
    q += `  Pickup    : ${pickup || '[Pickup Location]'}\n`
    q += `  Ref No.   : LOG-${Date.now().toString().slice(-6)}\n`
    q += `${line}\n\n`

    q += `SERVICE SCOPE\n`
    q += `  • Vehicle reports to pickup location\n`
    q += `  • Loading: ${loadLabel}\n`
    q += `  • B2B delivery to ${client}'s drop point(s)\n`
    q += `  • Distance-based slab billing\n\n`

    q += `PRICING SLABS\n`
    q += '─'.repeat(48) + '\n'
    if (vtype === '3' || vtype === 'both') {
      q += slabTable(slabs3, '3-Wheeler (Auto / Tempo)', MIN_FARE_3W) + '\n'
    }
    if (vtype === '4' || vtype === 'both') {
      q += slabTable(slabs4, '4-Wheeler (LCV / Tempo)', MIN_FARE_4W) + '\n'
    }

    q += `MINIMUM FARE\n`
    q += `  • 3-Wheeler : ₹${MIN_FARE_3W} per trip\n`
    q += `  • 4-Wheeler : ₹${MIN_FARE_4W} per trip\n\n`

    q += `TERMS & CONDITIONS\n`
    q += '─'.repeat(48) + '\n'
    q += `  • Payment       : ${terms}\n`
    q += `  • Toll charges  : Actuals, billed separately\n`
    q += `  • Waiting > 30 min : ₹50 per 30 min extra\n`
    q += `  • Distance      : Pickup to final drop point\n`
    if (gst > 0) q += `  • GST           : ${gst}% applicable on invoice\n`
    q += `  • Validity      : 30 days from date of quote\n`
    q += `  • Fuel surcharge: Reviewable every 3 months\n\n`

    q += `${line}\n`
    q += `  ${company || '[Company Name]'}\n`
    q += `  Authorized Signatory : _____________________\n`
    q += `  Stamp / Seal         : _____________________\n`
    q += `${line}\n`

    setQuote(q)
  }

  const copy = () => {
    navigator.clipboard.writeText(quote).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const inputStyle = { width: '100%' }
  const labelStyle = { fontSize: 12, color: 'var(--muted)', marginBottom: 6, display: 'block' as const }
  const fieldStyle = { marginBottom: 16 }

  return (
    <div className="fade-up fade-up-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: form */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, marginBottom: 18 }}>Quote details</div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Your company name</label>
            <input type="text" value={company} onChange={e => setCompany(e.target.value)} placeholder="e.g. Sharma Logistics Pvt Ltd" style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Client name</label>
            <input type="text" value={client} onChange={e => setClient(e.target.value)} style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Pickup location</label>
            <input type="text" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="e.g. Sector 63, Noida" style={inputStyle} />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Sample trip distance for fare example (km)</label>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input type="range" min={1} max={50} step={1} value={avgKm} onChange={e => setAvgKm(+e.target.value)} style={{ flex: 1 }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', minWidth: 50 }}>{avgKm} km</span>
            </div>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Vehicle type in quote</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {(['3', '4', 'both'] as const).map(v => (
                <button key={v} onClick={() => setVtype(v)} style={{
                  flex: 1, padding: '8px 6px', fontSize: 12, borderRadius: 8, cursor: 'pointer', fontWeight: 600,
                  background: vtype === v ? 'var(--accent)' : 'var(--bg3)',
                  color: vtype === v ? '#fff' : 'var(--muted)',
                  border: `1px solid ${vtype === v ? 'var(--accent)' : 'var(--border2)'}`,
                }}>
                  {v === '3' ? '3W' : v === '4' ? '4W' : 'Both'}
                </button>
              ))}
            </div>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Loading charge</label>
            {[
              [0, "Loaded by client (₹0)"],
              [100, "Our driver — standard (₹100)"],
              [150, "Our driver — heavy (₹150)"]
            ].map(([v, lbl]) => (
              <label key={+v} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: loadCharge === +v ? 'var(--text)' : 'var(--muted)', marginBottom: 6, cursor: 'pointer' }}>
                <div style={{ width: 14, height: 14, borderRadius: '50%', border: `2px solid ${loadCharge === +v ? 'var(--accent)' : 'var(--border2)'}`, background: loadCharge === +v ? 'var(--accent)' : 'transparent', flexShrink: 0 }}
                  onClick={() => setLoad(+v, lbl as string)} />
                <span onClick={() => setLoad(+v, lbl as string)}>{lbl}</span>
              </label>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>GST</label>
              <select value={gst} onChange={e => setGst(+e.target.value)} style={{ width: '100%' }}>
                <option value={0}>No GST</option>
                <option value={5}>5% GST</option>
                <option value={12}>12% GST</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Payment terms</label>
              <select value={terms} onChange={e => setTerms(e.target.value)} style={{ width: '100%' }}>
                <option>Per trip payment</option>
                <option>Weekly payment</option>
                <option>Bi-weekly payment</option>
                <option>Monthly payment</option>
              </select>
            </div>
          </div>
          <button onClick={generate} style={{
            width: '100%', background: 'var(--accent)', color: '#fff', border: 'none',
            borderRadius: 10, padding: '12px 0', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, cursor: 'pointer'
          }}>
            Generate Quotation →
          </button>
        </div>

        {/* Right: quote preview */}
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px 22px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700 }}>Preview</div>
            {quote && (
              <button onClick={copy} style={{ fontSize: 12, color: copied ? 'var(--green)' : 'var(--accent)', background: 'none', border: `1px solid ${copied ? 'var(--green)' : 'var(--accent)'}`, borderRadius: 6, padding: '4px 12px', cursor: 'pointer' }}>
                {copied ? '✓ Copied!' : 'Copy text'}
              </button>
            )}
          </div>
          {quote ? (
            <pre style={{ flex: 1, fontFamily: 'monospace', fontSize: 11, lineHeight: 1.7, color: 'var(--muted)', whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowY: 'auto', maxHeight: 520 }}>
              {quote}
            </pre>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted2)', fontSize: 13 }}>
              Fill the form and click Generate →
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
