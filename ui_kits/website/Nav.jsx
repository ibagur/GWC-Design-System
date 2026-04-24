// GWC Website — Nav Component
const Nav = ({ activePage, onNav }) => {
  const links = ['Home', 'About', 'Resources', 'NCPs', 'Contact'];
  return (
    <nav style={{
      background: '#009999', color: '#fff',
      display: 'flex', alignItems: 'center',
      padding: '0 32px', height: 56,
      fontFamily: "'Roboto Condensed', Arial, sans-serif",
    }}>
      <img src="../../assets/GWC_logo_blue.png"
        style={{ height: 36, filter: 'brightness(0) invert(1)', marginRight: 32 }}
        alt="WASH Cluster" />
      <div style={{ display: 'flex', gap: 4, flex: 1 }}>
        {links.map(l => (
          <button key={l} onClick={() => onNav(l)} style={{
            background: activePage === l ? 'rgba(255,255,255,.18)' : 'transparent',
            border: 'none', color: '#fff', fontFamily: "'Roboto Condensed',Arial,sans-serif",
            fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em',
            padding: '8px 14px', cursor: 'pointer', borderBottom: activePage === l ? '3px solid #FFB340' : '3px solid transparent',
          }}>{l}</button>
        ))}
      </div>
      <button style={{
        background: '#024E6C', color: '#fff', border: 'none',
        fontFamily: "'Roboto Condensed',Arial,sans-serif", fontWeight: 700,
        fontSize: 12, textTransform: 'uppercase', letterSpacing: '.05em',
        padding: '8px 16px', cursor: 'pointer',
      }}>IM Toolkit</button>
    </nav>
  );
};
Object.assign(window, { Nav });
