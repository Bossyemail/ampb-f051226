'use client'

export default function PSearchSection() {
  return (
    <section
      id="plainly"
      data-panel="8"
      className="search-section-pad"
      style={{
        background:     '#302d2c',
        borderTop:      '0.5px solid rgba(239,235,226,0.06)',
        minHeight:      '520px',
        display:        'flex',
        alignItems:     'center',
        padding:        '140px 16%',
      }}
    >
      <div style={{ maxWidth: '790px', margin: '0 auto', textAlign: 'center' }}>

        {/* Eyebrow */}
        <div style={{
          fontFamily:    'var(--font-ibm-plex-mono, var(--font-dm-mono))',
          fontSize:      '9px',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color:         '#BCAFAF',
          marginBottom:  '14px',
        }}>
          Plainly
        </div>

        <h2 style={{
          fontFamily:    'var(--font-manrope, sans-serif)',
          fontSize:      'clamp(28px, 3.8vw, 50px)',
          fontWeight:    700,
          color:         'rgba(239,235,226,0.88)',
          lineHeight:    1.1,
          margin:        '0 auto 40px',
          letterSpacing: '-0.04em',
          maxWidth:      '650px',
        }}>
          South Florida transaction coordination, plainly.
        </h2>

        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          {[
            'I provide contract-to-close transaction coordination and contract management for real estate agents and brokerages in Miami-Dade, Broward and Palm Beach County. Since 2004, I\'ve supported more than 3,000 closings. My work covers critical deadlines, documents and compliance, from executed contract to closing day.',
            'Agents keep their clients and their decisions. I manage the process, so they can take on more deals and grow at their own pace, without hiring in-house staff. I also build real estate operations software. It starts with the problems I solve on real files every day, turned into tools built for agents, coordinators and brokerages.',
          ].map((text, i) => (
            <p key={i} style={{
              fontFamily: 'var(--font-manrope, sans-serif)',
              fontSize:   '16px',
              fontWeight: 400,
              lineHeight: 1.85,
              color:      '#C5BFBD',
              margin:     i < 1 ? '0 0 1.5em 0' : '0',
              textWrap:   'pretty',
            }}>
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
