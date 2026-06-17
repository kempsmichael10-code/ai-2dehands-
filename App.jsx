import { useState, useRef } from 'react';

const C = {
  bg:'#070B14', card:'#0F1629', border:'#1E2D45',
  blue:'#3B82F6', teal:'#14B8A6', amber:'#F59E0B',
  green:'#10B981', red:'#EF4444', text:'#F1F5F9',
  muted:'#64748B', subtle:'#1A2540',
};

const LISTINGS = [
  {id:'1',merk:'BMW',model:'3 Serie 320d',bouwjaar:2019,km:87000,prijs:18500,brandstof:'Diesel',locatie:'Hasselt',dagen:1,beschrijving:'Goed onderhouden BMW 320d. Nieuwe distributieketting 2023. Airco, navigatie, leder. Geen gebreken. Vlug verkoop.',fotos:8,verkoper:'particulier',marktprijs:22000},
  {id:'2',merk:'Mercedes-Benz',model:'C220 CDI',bouwjaar:2018,km:142000,prijs:14900,brandstof:'Diesel',locatie:'Gent',dagen:3,beschrijving:'Mercedes C220. Airco kapot schatting 800 euro. Leder, navigatie. Kleine deukjes achter bumper.',fotos:6,verkoper:'particulier',marktprijs:18500},
  {id:'3',merk:'Audi',model:'A4 2.0 TDI',bouwjaar:2020,km:61000,prijs:24900,brandstof:'Diesel',locatie:'Antwerpen',dagen:0,beschrijving:'Audi A4 S-Line perfecte staat. 1 eigenaar. Volledig Audi onderhoud. Prijsbespreekbaar.',fotos:12,verkoper:'particulier',marktprijs:27500},
  {id:'4',merk:'Volkswagen',model:'Golf 7 GTI',bouwjaar:2017,km:98000,prijs:19500,brandstof:'Benzine',locatie:'Brussel',dagen:2,beschrijving:'VW Golf GTI 245pk. Stage 1 remap aanwezig. Slijtage zichtbaar op bekleding.',fotos:5,verkoper:'particulier',marktprijs:20000},
  {id:'5',merk:'Toyota',model:'RAV4 Hybrid',bouwjaar:2021,km:44000,prijs:31500,brandstof:'Hybride',locatie:'Leuven',dagen:1,beschrijving:'Toyota RAV4 Hybrid AWD. Dealer onderhoud. Facturen beschikbaar. Panodak.',fotos:15,verkoper:'particulier',marktprijs:34000},
  {id:'6',merk:'Ford',model:'Focus EcoBoost',bouwjaar:2016,km:178000,prijs:6900,brandstof:'Benzine',locatie:'Charleroi',dagen:8,beschrijving:'Ford Focus lichte roest op dorpels. Nieuwe koppeling. Radio defect.',fotos:3,verkoper:'particulier',marktprijs:8500},
  {id:'7',merk:'Porsche',model:'Cayenne TDI',bouwjaar:2015,km:112000,prijs:28900,brandstof:'Diesel',locatie:'Kortrijk',dagen:0,beschrijving:'Porsche Cayenne diesel. Luchtvering recent vervangen. Panoramadak, leder, camera. Boekje aanwezig.',fotos:10,verkoper:'particulier',marktprijs:32000},
  {id:'8',merk:'Tesla',model:'Model 3 LR',bouwjaar:2020,km:67000,prijs:29900,brandstof:'Elektrisch',locatie:'Mechelen',dagen:1,beschrijving:'Tesla Model 3 LR AWD. Batterij 94 procent. FSD pakket aanwezig. Alle documentatie.',fotos:18,verkoper:'particulier',marktprijs:35000},
  {id:'9',merk:'BMW',model:'5 Serie 520d',bouwjaar:2018,km:112000,prijs:22900,brandstof:'Diesel',locatie:'Hasselt',dagen:0,beschrijving:'BMW 520d dealer onderhouden. BTW aftrekbaar. Leder, trekhaak.',fotos:14,verkoper:'dealer',marktprijs:24500},
  {id:'10',merk:'Audi',model:'Q3 TDI',bouwjaar:2019,km:78000,prijs:26500,brandstof:'Diesel',locatie:'Gent',dagen:1,beschrijving:'Audi Q3 S-Line dealer. Garantie 12 maanden. Volledige history.',fotos:20,verkoper:'dealer',marktprijs:27000},
];

function analyze(l) {
  const korting = l.marktprijs ? Math.round((1 - l.prijs / l.marktprijs) * 100) : 0;
  const d = l.beschrijving.toLowerCase();
  const rood = [];
  const groen = [];
  if (d.includes('remap') || d.includes('stage')) rood.push('Chiptuning aanwezig');
  if (d.includes('roest')) rood.push('Roestproblemen');
  if (d.includes('kapot') || d.includes('defect')) rood.push('Defect onderdeel');
  if (d.includes('deuk') || d.includes('kras')) rood.push('Schade vermeld');
  if (l.km > 150000) rood.push('Hoog km-stand');
  if (l.fotos < 4) rood.push('Weinig fotos');
  if (d.includes('onderhoud') || d.includes('factuur')) groen.push('Onderhoud gedocumenteerd');
  if (d.includes('1 eigenaar')) groen.push('1 eigenaar');
  if (d.includes('leder') || d.includes('navigatie')) groen.push('Rijke uitrusting');
  if (l.fotos >= 10) groen.push('Veel fotos');
  if (l.dagen <= 1) groen.push('Verse advertentie');
  if (d.includes('bespreekbaar')) groen.push('Prijs bespreekbaar');
  let score = 5;
  score += Math.min(3, Math.floor(korting / 5));
  score -= rood.length * 0.8;
  score += groen.length * 0.4;
  score = Math.max(1, Math.min(10, Math.round(score)));
  const marge = l.marktprijs ? Math.round((l.marktprijs - l.prijs) * 0.6) : 0;
  let advies = '';
  if (score >= 8) advies = korting + '% onder markt. Bel vandaag nog.';
  else if (score >= 6) advies = 'Goed potentieel. Onderhandel naar ' + Math.round(l.prijs * 0.93).toLocaleString('nl-BE') + ' euro.';
  else if (rood.length > 0) advies = 'Let op: ' + rood[0] + '. Laat nakijken.';
  else advies = 'Beperkte marge. Enkel interessant als snelle doorverkoop.';
  return { score, koopje: score >= 7, korting, marge, rood: rood.slice(0,3), groen: groen.slice(0,3), advies, prio: score >= 8 ? 'Nu bellen' : score >= 6 ? 'Deze week' : 'Overslaan' };
}

const fmt = n => '€' + Math.round(n).toLocaleString('nl-BE');

export default function App() {
  const [tab, setTab] = useState('scanner');
  const [results, setResults] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [lastScan, setLastScan] = useState('');

  // Filter refs - direct DOM values, geen state lag
  const particulierRef = useRef(true);
  const [particulier, setParticulier] = useState(true);
  const merkRef = useRef('alle');
  const brandstofRef = useRef('alle');
  const maxPrijsRef = useRef(50000);
  const minBouwjaarRef = useRef(2015);
  const maxKmRef = useRef(200000);

  const [merkLabel, setMerkLabel] = useState('Alle merken');
  const [bstofLabel, setBstofLabel] = useState('Alle');
  const [prijsLabel, setPrijsLabel] = useState('€50.000');
  const [bouwjaarLabel, setBouwjaarLabel] = useState('2015');
  const [kmLabel, setKmLabel] = useState('200.000');

  const doScan = async () => {
    setScanning(true);
    setProgress(0);
    setResults([]);
    setExpanded(null);

    // Gebruik direct de ref waarden - geen state timing issues
    const filtered = LISTINGS.filter(l =>
      (!particulierRef.current || l.verkoper === 'particulier') &&
      (merkRef.current === 'alle' || l.merk === merkRef.current) &&
      (brandstofRef.current === 'alle' || l.brandstof === brandstofRef.current) &&
      l.prijs <= maxPrijsRef.current &&
      l.bouwjaar >= minBouwjaarRef.current &&
      l.km <= maxKmRef.current
    );

    if (filtered.length === 0) {
      setScanning(false);
      setResults([]);
      return;
    }

    for (let i = 0; i < filtered.length; i++) {
      await new Promise(r => setTimeout(r, 200));
      const item = { ...filtered[i], analyse: analyze(filtered[i]) };
      setResults(prev => [...prev, item]);
      setProgress(Math.round((i + 1) / filtered.length * 100));
    }

    setScanning(false);
    setLastScan(new Date().toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' }));
    setTab('scanner');
  };

  const koopjes = results.filter(l => l.analyse.koopje).length;

  return (
    <div style={{ background: C.bg, minHeight: '100vh', maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', fontFamily: '-apple-system, sans-serif', color: C.text }}>

      {/* Header */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: '12px 16px', position: 'sticky', top: 0, zIndex: 99 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>🔍 2dehands Scanner</div>
            <div style={{ fontSize: 11, color: C.muted }}>{lastScan ? 'Laatste scan: ' + lastScan : 'AI koopjes detector'}</div>
          </div>
          {koopjes > 0 && <div style={{ background: C.green + '22', border: '1px solid ' + C.green + '44', borderRadius: 20, padding: '4px 10px', fontSize: 12, color: C.green, fontWeight: 700 }}>🔥 {koopjes} koopje{koopjes > 1 ? 's' : ''}</div>}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, display: 'flex' }}>
        {[['scanner', '🔍 Scanner'], ['filters', '🎛️ Filters'], ['watchlist', '⭐ (' + watchlist.length + ')']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: '10px 4px', border: 'none', background: 'transparent', color: tab === id ? C.text : C.muted, fontSize: 12, fontWeight: 500, cursor: 'pointer', borderBottom: tab === id ? '2px solid ' + C.blue : '2px solid transparent' }}>{label}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px 90px' }}>

        {/* FILTERS */}
        {tab === 'filters' && (
          <div>
            <div onClick={() => { particulierRef.current = !particulierRef.current; setParticulier(particulierRef.current); }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: particulier ? C.green + '18' : C.subtle, border: '1px solid ' + (particulier ? C.green + '44' : C.border), borderRadius: 10, marginBottom: 16, cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: particulier ? C.green : C.muted }}>👤 Alleen particulier</div>
                <div style={{ fontSize: 11, color: C.muted }}>{particulier ? 'Dealers uitgefilterd ✓' : 'Ook dealers zichtbaar'}</div>
              </div>
              <div style={{ width: 36, height: 20, borderRadius: 10, background: particulier ? C.green : C.border, position: 'relative', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: 2, left: particulier ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: '#fff', transition: 'left 0.2s' }} />
              </div>
            </div>

            {/* Merk */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', marginBottom: 5 }}>Merk</div>
              <select onChange={e => { merkRef.current = e.target.value; setMerkLabel(e.target.options[e.target.selectedIndex].text); }}
                style={{ width: '100%', background: C.subtle, border: '1px solid ' + C.border, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: 14, outline: 'none' }}>
                <option value="alle">Alle merken</option>
                {['BMW','Mercedes-Benz','Audi','Volkswagen','Toyota','Ford','Porsche','Tesla'].map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            {/* Brandstof */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', marginBottom: 5 }}>Brandstof</div>
              <select onChange={e => { brandstofRef.current = e.target.value; setBstofLabel(e.target.options[e.target.selectedIndex].text); }}
                style={{ width: '100%', background: C.subtle, border: '1px solid ' + C.border, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: 14, outline: 'none' }}>
                {['alle','Diesel','Benzine','Hybride','Elektrisch'].map(b => <option key={b} value={b}>{b === 'alle' ? 'Alle' : b}</option>)}
              </select>
            </div>

            {/* Sliders */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', marginBottom: 5 }}>Max prijs: {prijsLabel}</div>
              <input type="range" min="5000" max="80000" step="1000" defaultValue="50000"
                onChange={e => { maxPrijsRef.current = Number(e.target.value); setPrijsLabel('€' + Number(e.target.value).toLocaleString('nl-BE')); }}
                style={{ width: '100%', accentColor: C.blue }} />
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', marginBottom: 5 }}>Min bouwjaar: {bouwjaarLabel}</div>
              <input type="range" min="2010" max="2024" step="1" defaultValue="2015"
                onChange={e => { minBouwjaarRef.current = Number(e.target.value); setBouwjaarLabel(e.target.value); }}
                style={{ width: '100%', accentColor: C.blue }} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: C.muted, textTransform: 'uppercase', marginBottom: 5 }}>Max km: {kmLabel}</div>
              <input type="range" min="20000" max="250000" step="5000" defaultValue="200000"
                onChange={e => { maxKmRef.current = Number(e.target.value); setKmLabel(Number(e.target.value).toLocaleString('nl-BE')); }}
                style={{ width: '100%', accentColor: C.blue }} />
            </div>

            <button onClick={doScan} disabled={scanning}
              style={{ width: '100%', background: scanning ? C.subtle : C.blue, border: 'none', borderRadius: 10, padding: 14, color: '#fff', fontSize: 15, fontWeight: 700, cursor: scanning ? 'not-allowed' : 'pointer' }}>
              {scanning ? 'Scannen... ' + progress + '%' : '🔍 Scan nu'}
            </button>
          </div>
        )}

        {/* SCANNER */}
        {tab === 'scanner' && (
          <div>
            {scanning && (
              <div style={{ background: C.card, border: '1px solid ' + C.border, borderRadius: 10, padding: 14, marginBottom: 14 }}>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>AI analyseert... {progress}%</div>
                <div style={{ height: 6, background: C.subtle, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: progress + '%', height: '100%', background: C.blue, borderRadius: 3, transition: 'width 0.3s' }} />
                </div>
              </div>
            )}

            {results.length === 0 && !scanning && (
              <div style={{ textAlign: 'center', padding: '60px 16px' }}>
                <div style={{ fontSize: 52, marginBottom: 14 }}>🚗</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Klaar om te scannen</div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 24 }}>Stel filters in of klik direct op Scan nu</div>
                <button onClick={doScan} style={{ background: C.blue, border: 'none', borderRadius: 10, padding: '14px 32px', color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>🔍 Start scan</button>
              </div>
            )}

            {results.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 14 }}>
                {[
                  { label: 'Gescand', val: results.length, color: C.blue },
                  { label: '🔥 Koopjes', val: koopjes, color: C.green },
                  { label: 'Beste marge', val: fmt(Math.max(...results.map(l => l.analyse.marge))), color: C.teal },
                ].map((s, i) => (
                  <div key={i} style={{ background: C.card, border: '1px solid ' + C.border, borderRadius: 8, padding: '10px 8px', textAlign: 'center' }}>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 3 }}>{s.label}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.val}</div>
                  </div>
                ))}
              </div>
            )}

            {[...results].sort((a,b) => b.analyse.score - a.analyse.score).map(l => {
              const a = l.analyse;
              const sc = a.score;
              const col = sc>=8?C.green:sc>=6?C.teal:sc>=4?C.amber:C.red;
              const isOpen = expanded === l.id;
              const inWl = watchlist.some(w => w.id === l.id);
              return (
                <div key={l.id} style={{ marginBottom: 10 }}>
                  <div onClick={() => setExpanded(isOpen ? null : l.id)}
                    style={{ background: C.card, border: '1px solid ' + (a.koopje ? C.green + '55' : C.border), borderRadius: isOpen ? '10px 10px 0 0' : 10, padding: 14, cursor: 'pointer' }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <div style={{ width: 50, height: 50, borderRadius: '50%', background: col + '22', border: '2px solid ' + col, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ fontSize: 17, fontWeight: 700, color: col }}>{sc}</span>
                        <span style={{ fontSize: 9 }}>{sc>=8?'🔥':sc>=6?'✅':sc>=4?'⚠️':'❌'}</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 4 }}>
                          <span style={{ fontWeight: 700, fontSize: 14 }}>{l.merk} {l.model}</span>
                          {l.dagen === 0 && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 20, background: C.teal+'22', color: C.teal }}>Vandaag</span>}
                          {a.prio === 'Nu bellen' && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 20, background: C.green+'22', color: C.green, fontWeight: 600 }}>📞 Nu bellen</span>}
                        </div>
                        <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>{l.bouwjaar} · {l.km.toLocaleString('nl-BE')} km · {l.locatie}</div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
                          <span style={{ fontSize: 20, fontWeight: 700, color: C.blue }}>{fmt(l.prijs)}</span>
                          {a.korting > 0 && <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>▼ {a.korting}%</span>}
                          {a.marge > 0 && <span style={{ fontSize: 12, color: C.teal }}>+{fmt(a.marge)} marge</span>}
                        </div>
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 6 }}>
                          <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: l.verkoper==='particulier'?C.green+'18':C.amber+'18', color: l.verkoper==='particulier'?C.green:C.amber }}>{l.verkoper==='particulier'?'👤 Particulier':'🏢 Dealer'}</span>
                          <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: C.subtle, color: C.muted }}>{l.brandstof}</span>
                          <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 20, background: C.subtle, color: C.muted }}>📸 {l.fotos}</span>
                        </div>
                      </div>
                      <button onClick={e => { e.stopPropagation(); setWatchlist(prev => inWl ? prev.filter(w=>w.id!==l.id) : [...prev,l]); }}
                        style={{ background: inWl?C.amber+'22':C.subtle, border: '1px solid '+(inWl?C.amber+'44':C.border), color: inWl?C.amber:C.muted, borderRadius: 6, padding: '6px 8px', fontSize: 14, cursor: 'pointer', flexShrink: 0 }}>
                        {inWl?'⭐':'☆'}
                      </button>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ background: '#141D35', border: '1px solid '+C.border, borderTop: 'none', borderRadius: '0 0 10px 10px', padding: 14 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
                        <div>
                          <div style={{ fontSize: 10, color: C.red, textTransform: 'uppercase', marginBottom: 5 }}>Rode vlaggen</div>
                          {a.rood.length>0?a.rood.map((r,i)=><div key={i} style={{fontSize:12,color:C.red,marginBottom:3}}>⚠️ {r}</div>):<div style={{fontSize:12,color:C.green}}>✅ Geen</div>}
                        </div>
                        <div>
                          <div style={{ fontSize: 10, color: C.green, textTransform: 'uppercase', marginBottom: 5 }}>Positief</div>
                          {a.groen.length>0?a.groen.map((g,i)=><div key={i} style={{fontSize:12,color:C.green,marginBottom:3}}>✅ {g}</div>):<div style={{fontSize:12,color:C.muted}}>-</div>}
                        </div>
                      </div>
                      <div style={{ background: C.subtle, borderRadius: 8, padding: 10, marginBottom: 10 }}>
                        <div style={{ fontSize: 10, color: C.muted, textTransform: 'uppercase', marginBottom: 4 }}>AI Advies</div>
                        <div style={{ fontSize: 13, lineHeight: 1.6 }}>{a.advies}</div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                        {[{l:'Marge',v:fmt(a.marge),c:a.marge>0?C.green:C.red},{l:'Prioriteit',v:a.prio,c:a.prio==='Nu bellen'?C.green:a.prio==='Deze week'?C.amber:C.red},{l:'Marktwaarde',v:l.marktprijs?fmt(l.marktprijs):'?',c:C.teal}].map((s,i)=>(
                          <div key={i} style={{background:C.subtle,borderRadius:7,padding:'8px 10px'}}>
                            <div style={{fontSize:10,color:C.muted,marginBottom:3}}>{s.l}</div>
                            <div style={{fontSize:12,fontWeight:600,color:s.c}}>{s.v}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* WATCHLIST */}
        {tab === 'watchlist' && (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>⭐ Watchlist</div>
            {watchlist.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 16px', color: C.muted }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>⭐</div>
                <div>Nog geen wagens bewaard. Scan eerst en tik op ☆.</div>
              </div>
            ) : watchlist.map(l => (
              <div key={l.id} style={{ background: C.card, border: '1px solid '+C.border, borderRadius: 10, padding: 14, marginBottom: 10, display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{l.merk} {l.model}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>{l.bouwjaar} · {l.km.toLocaleString('nl-BE')} km</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: C.blue }}>{fmt(l.prijs)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.green }}>+{fmt(l.analyse.marge)}</div>
                  <button onClick={() => setWatchlist(prev=>prev.filter(w=>w.id!==l.id))}
                    style={{ marginTop: 6, background: C.red+'22', border: '1px solid '+C.red+'44', color: C.red, borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer' }}>✕</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Vaste scan knop onderaan */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 500, padding: '10px 14px', background: C.bg, borderTop: '1px solid '+C.border }}>
        <button onClick={doScan} disabled={scanning}
          style={{ width: '100%', background: scanning ? C.subtle : C.blue, border: 'none', borderRadius: 10, padding: 14, color: '#fff', fontSize: 15, fontWeight: 700, cursor: scanning ? 'not-allowed' : 'pointer' }}>
          {scanning ? 'Scannen... ' + progress + '%' : results.length > 0 ? '🔄 Opnieuw scannen' : '🔍 Scan nu'}
        </button>
      </div>
    </div>
  );
}
