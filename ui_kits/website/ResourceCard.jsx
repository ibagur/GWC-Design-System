// GWC Website — ResourceCard + Section components
const SectionHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{
      fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
      fontSize: 22, textTransform: 'uppercase', letterSpacing: '.05em', color: '#009999',
    }}>{title}</div>
    {subtitle && <div style={{ fontSize: 14, color: '#555', marginTop: 4 }}>{subtitle}</div>}
    <div style={{ height: 3, width: 48, background: '#009999', marginTop: 8 }} />
  </div>
);

const WashTag = ({ theme }) => {
  const map = { Water:['#CCE9F5','#024E6C'], Sanitation:['#DDD4EE','#532F87'], Hygiene:['#CCE4D5','#008D48'], WASH:['#ccebeb','#009999'] };
  const [bg, fg] = map[theme] || ['#eee','#333'];
  return (
    <span style={{
      background: bg, color: fg, fontFamily:"'Roboto Condensed',Arial,sans-serif",
      fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em',
      padding: '2px 8px',
    }}>{theme}</span>
  );
};

const ResourceCard = ({ title, date, type, theme, desc }) => (
  <div style={{
    background: '#fff', padding: 20, display: 'flex', flexDirection: 'column', gap: 8,
    borderTop: '3px solid #009999',
  }}>
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <WashTag theme={theme} />
      <span style={{ fontSize: 10, color: '#aaa', fontFamily:"'Roboto Condensed',Arial,sans-serif", textTransform:'uppercase', letterSpacing:'.04em' }}>{type}</span>
    </div>
    <div style={{
      fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
      fontSize: 15, color: '#024E6C', lineHeight: 1.3,
    }}>{title}</div>
    <div style={{ fontSize: 13, color: '#555', lineHeight: 1.5 }}>{desc}</div>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop: 4 }}>
      <span style={{ fontSize: 11, color: '#aaa' }}>{date}</span>
      <button style={{
        background:'transparent', color:'#009999', border:'1px solid #009999',
        fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:11,
        textTransform:'uppercase', letterSpacing:'.04em', padding:'4px 12px', cursor:'pointer',
      }}>Download →</button>
    </div>
  </div>
);

const NewsItem = ({ tag, title, date }) => (
  <div style={{ padding: '12px 0', borderBottom: '1px solid #eee', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <div style={{ width: 3, height: 40, background: '#009999', flexShrink: 0, marginTop: 2 }} />
    <div>
      <div style={{ fontSize: 10, color: '#FFB340', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 3 }}>{tag}</div>
      <div style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:14, color:'#024E6C', lineHeight:1.3 }}>{title}</div>
      <div style={{ fontSize: 11, color: '#aaa', marginTop: 3 }}>{date}</div>
    </div>
  </div>
);

Object.assign(window, { SectionHeader, WashTag, ResourceCard, NewsItem });
