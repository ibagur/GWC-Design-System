// GWC Website — Hero Component
const Hero = () => (
  <div style={{
    background: 'linear-gradient(135deg, #024E6C 0%, #009999 100%)',
    padding: '64px 32px 56px', color: '#fff', position: 'relative', overflow: 'hidden',
  }}>
    {/* Decorative water-drop shape */}
    <div style={{
      position: 'absolute', right: 60, top: '50%', transform: 'translateY(-50%)',
      width: 220, height: 280, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
      background: 'rgba(255,255,255,.06)',
    }} />
    <div style={{
      position: 'absolute', right: 110, top: '50%', transform: 'translateY(-60%)',
      width: 140, height: 180, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
      background: 'rgba(255,255,255,.06)',
    }} />
    <div style={{ maxWidth: 700, position: 'relative' }}>
      <div style={{
        fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
        fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase',
        color: '#FFB340', marginBottom: 12,
      }}>Global WASH Cluster</div>
      <h1 style={{
        fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
        fontSize: 42, lineHeight: 1.1, textTransform: 'uppercase', marginBottom: 16,
      }}>Coordinating<br/>WASH Response<br/>in Emergencies</h1>
      <p style={{
        fontFamily: "'Roboto Condensed',Arial,sans-serif", fontSize: 16,
        color: 'rgba(255,255,255,.85)', maxWidth: 520, lineHeight: 1.6, marginBottom: 28,
      }}>
        The Global WASH Cluster supports humanitarian coordination for Water, Sanitation and Hygiene across more than 30 countries, led by UNICEF.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button style={{
          background: '#FFB340', color: '#333', border: 'none',
          fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
          fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em',
          padding: '12px 24px', cursor: 'pointer',
        }}>View Annual Report</button>
        <button style={{
          background: 'transparent', color: '#fff',
          border: '2px solid rgba(255,255,255,.6)',
          fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
          fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em',
          padding: '12px 24px', cursor: 'pointer',
        }}>IM Toolkit</button>
      </div>
    </div>
    {/* Stats bar */}
    <div style={{
      marginTop: 40, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,.2)',
      display: 'flex', gap: 48,
    }}>
      {[['30+','Countries'], ['14.2M','People reached'], ['180+','NCP partners'], ['2006','Est. by IASC']].map(([n,l]) => (
        <div key={l}>
          <div style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:28, color:'#FFB340' }}>{n}</div>
          <div style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontSize:12, color:'rgba(255,255,255,.75)', textTransform:'uppercase', letterSpacing:'.05em' }}>{l}</div>
        </div>
      ))}
    </div>
  </div>
);
Object.assign(window, { Hero });
