// GWC Website — Main App
const { useState } = React;

const pages = ['Home', 'Resources'];

const HomePage = () => (
  <div>
    <Hero />
    {/* Resources section */}
    <div style={{ background: '#fff', padding: '48px 32px' }}>
      <SectionHeader title="Latest Resources" subtitle="Reports, briefs and coordination tools from the Global WASH Cluster" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        <ResourceCard
          title="GWC Annual Report 2024"
          date="December 2024"
          type="Report"
          theme="WASH"
          desc="An overview of GWC coordination, performance, and outcomes across all National Coordination Platforms in 2024."
        />
        <ResourceCard
          title="WASH in Mpox Response: Guidance for Practitioners"
          date="August 2024"
          type="Knowledge Brief"
          theme="Hygiene"
          desc="Practical guidance for WASH practitioners responding to mpox outbreaks, including key procedures and considerations."
        />
        <ResourceCard
          title="GWC Collective Outcomes Advocacy Brief"
          date="March 2024"
          type="Advocacy Note"
          theme="Water"
          desc="Key messages and calls to action on GWC collective outcomes for 2024, targeting policy- and decision-makers."
        />
      </div>
      <button style={{
        display:'block', margin:'0 auto',
        background:'transparent', color:'#009999', border:'2px solid #009999',
        fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:13,
        textTransform:'uppercase', letterSpacing:'.05em', padding:'10px 28px', cursor:'pointer',
      }}>View All Resources</button>
    </div>

    {/* News + About two-col */}
    <div style={{ background: '#F5F9F9', padding: '48px 32px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 40 }}>
        <div>
          <SectionHeader title="News & Updates" />
          <NewsItem tag="Newsletter" title="GWC Monthly Newsletter — November 2024" date="28 Nov 2024" />
          <NewsItem tag="Webinar" title="Global Briefing: WASH Response in Sudan" date="14 Nov 2024" />
          <NewsItem tag="Publication" title="NCP Workshop Report — 2024 Annual Meeting" date="5 Nov 2024" />
          <NewsItem tag="Job Opportunity" title="Information Manager — Haiti WASH Cluster" date="1 Nov 2024" />
        </div>
        <div>
          <SectionHeader title="About the GWC" />
          <p style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontSize:14, color:'#555', lineHeight:1.6, marginBottom:16 }}>
            The Global WASH Cluster is one of 11 humanitarian clusters established under the IASC in 2006. It is led by UNICEF and supports WASH coordination in emergency contexts worldwide.
          </p>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {[['#009999','CAST','Cluster Advocacy & Support Team'],['#024E6C','NCPs','National Coordination Platforms'],['#383F48','FSTs','Field Support Teams']].map(([c,abbr,name]) => (
              <div key={abbr} style={{ display:'flex', gap:10, alignItems:'center' }}>
                <div style={{ width:4, height:36, background:c, flexShrink:0 }} />
                <div>
                  <div style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:13, color:c }}>{abbr}</div>
                  <div style={{ fontSize:12, color:'#666' }}>{name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Footer */}
    <div style={{ background:'#383F48', padding:'28px 32px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <img src="../../assets/GWC_logo_blue.png" style={{ height:32, filter:'brightness(0) invert(1)' }} alt="WASH Cluster" />
      <div style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontSize:12, color:'rgba(255,255,255,.5)' }}>
        © 2024 Global WASH Cluster · Led by UNICEF · washcluster.net
      </div>
      <div style={{ display:'flex', gap:16 }}>
        {['Privacy','Contact','IM Toolkit'].map(l => (
          <a key={l} href="#" style={{ fontFamily:"'Roboto Condensed',Arial,sans-serif", fontSize:12, color:'rgba(255,255,255,.65)', textDecoration:'none' }}>{l}</a>
        ))}
      </div>
    </div>
  </div>
);

const ResourcesPage = () => (
  <div style={{ background:'#F5F9F9', minHeight:'60vh', padding:'40px 32px' }}>
    <SectionHeader title="All Resources" subtitle="Browse the full GWC publication library" />
    {/* Filter bar */}
    <div style={{ display:'flex', gap:8, marginBottom:24, flexWrap:'wrap' }}>
      {['All','Reports','Advocacy Notes','Knowledge Briefs','Newsletters','Templates'].map((f,i) => (
        <button key={f} style={{
          background: i===0 ? '#009999' : '#fff', color: i===0 ? '#fff' : '#555',
          border: '1px solid ' + (i===0 ? '#009999' : '#ccc'),
          fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:11,
          textTransform:'uppercase', letterSpacing:'.04em', padding:'6px 14px', cursor:'pointer',
        }}>{f}</button>
      ))}
    </div>
    <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
      <ResourceCard title="GWC Annual Report 2024" date="Dec 2024" type="Report" theme="WASH" desc="Global coordination performance overview across 30+ countries." />
      <ResourceCard title="WASH Response: Sudan Situation Report" date="Nov 2024" type="Situation Report" theme="Water" desc="Key figures and response activities in Sudan WASH Cluster operations." />
      <ResourceCard title="Haiti NCP Advocacy Note" date="Oct 2024" type="Advocacy Note" theme="Sanitation" desc="Country-level advocacy brief with maps and key figures for Haiti." />
      <ResourceCard title="Global Handwashing Day 2024" date="Oct 2024" type="Social Media Pack" theme="Hygiene" desc="Assets and messaging guidance for World Handwashing Day." />
      <ResourceCard title="GWC Strategic Plan 2024–2027" date="Jan 2024" type="Strategy" theme="WASH" desc="Four-year strategic direction for the Global WASH Cluster." />
      <ResourceCard title="IM Toolkit — Dashboard Templates" date="Sep 2024" type="Template" theme="Water" desc="Standardised dashboard templates for NCP information managers." />
    </div>
  </div>
);

const App = () => {
  const [page, setPage] = useState('Home');
  return (
    <div style={{ minHeight:'100vh', background:'#f0f0f0' }}>
      <Nav activePage={page} onNav={setPage} />
      {page === 'Home' && <HomePage />}
      {page === 'Resources' && <ResourcesPage />}
      {!['Home','Resources'].includes(page) && (
        <div style={{ padding:64, textAlign:'center', color:'#009999', fontFamily:"'Roboto Condensed',Arial,sans-serif", fontWeight:700, fontSize:24 }}>
          {page.toUpperCase()} — Coming soon
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
