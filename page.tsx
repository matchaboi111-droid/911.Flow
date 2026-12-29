'use client';
import { useState } from 'react';
import { Activity, CandlestickChart, Waves, Zap, Menu, Bell, Search, ChevronDown, LockKeyhole, Crown } from 'lucide-react';
import Flow from './flow';

const nav = ['Overview','Deep Chart','Order Flow','Options Flow','AI Analysis'];
export default function Home() {
  const [active,setActive] = useState('Overview');
  const [period,setPeriod] = useState('1D');
  const [menu,setMenu] = useState(false);
  return <main className="shell">
    <aside className={menu?'sidebar open':'sidebar'}>
      <div className="brand"><span className="brand-mark">911</span><span>flowstake<span className="dot">.</span></span></div>
      <div className="workspace">WORKSPACE <span>⌄</span></div>
      {nav.map((n,i)=><button key={n} onClick={()=>{setActive(n);setMenu(false)}} className={'nav-item '+(active===n?'selected':'')}><span className="nav-icon">{[<Activity/>,<CandlestickChart/>,<Waves/>,<Zap/>,<Activity/>][i]}</span>{n}{n==='Options Flow'||n==='AI Analysis'?<span className="pro-tag">PRO</span>:null}</button>)}
      <div className="side-bottom"><div className="upgrade"><Crown size={18}/><b>Unlock PRO</b><p>Get the full flow trading toolkit.</p><button onClick={()=>setActive('Pricing')}>View plans <span>→</span></button></div><div className="profile"><div className="avatar">G</div><div><b>Guest account</b><small>Free plan</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <section className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button><div className="crumb">Workspace <span>/</span> {active}</div><div className="top-actions"><div className="search"><Search size={15}/><span>Search markets</span><kbd>⌘ K</kbd></div><button className="icon-btn"><Bell size={18}/></button><button className="avatar small">G</button></div></header>
      <div className="content">
        <div className="welcome"><div><div className="eyebrow">MONDAY, MARKET OVERVIEW</div><h1>{active==='Overview'?'Market overview':active}</h1><p>Read the market. Follow the flow. Trade with context.</p></div><div className="market-select">Market: <b>XAUUSD</b><ChevronDown size={15}/></div></div>
        {active==='Pricing'?<section className="pricing"><div className="price-card"><span className="plan">FREE</span><h2>$0</h2><p className="muted">For getting started</p><ul><li>Basic chart workspace</li><li>Basic order-flow demo</li><li>Limited saved layouts</li><li>Sample market data</li></ul><button className="secondary">Current plan</button></div><div className="price-card featured"><span className="plan"><Crown size={14}/> PRO LIFETIME</span><h2>$14.99 <small>one-time</small></h2><p className="muted">Pay once. Keep access forever.</p><ul><li>Advanced chart workspace</li><li>Footprint, Delta & imbalance tools</li><li>Liquidity heatmap interface</li><li>Options-flow workspace</li><li>AI analysis workspace</li><li>Future app updates</li></ul><button className="primary" onClick={()=>alert('Payment is not connected yet. This is a preview; no charge will be made.')}>Get PRO — $14.99</button><p className="fine">Payment integration will be added after a supported provider is selected.</p></div></section>:['Deep Chart','Order Flow','Options Flow'].includes(active)?<Flow view={active}/>:<>
        <div className="stats"><div className="stat"><span>ACTIVE MARKET</span><b>XAUUSD <em>Gold / USD</em></b><small className="positive">Market workspace preview</small></div><div className="stat"><span>ORDER FLOW</span><b>Bid × Ask</b><small>Demo visualization</small></div><div className="stat"><span>SESSION DELTA</span><b className="positive">+1,284</b><small>Illustrative sample value</small></div><div className="stat"><span>ACCOUNT</span><b>FREE <em>Plan</em></b><small>Upgrade available</small></div></div>
        <div className="grid">
          <section className="panel chart-panel"><div className="panel-head"><div><h3><CandlestickChart size={17}/> {active==='Overview'?'Price chart':active}</h3><small>XAUUSD · Sample chart preview</small></div><div className="periods">{['1m','5m','15m','1H','4H','1D'].map(x=><button className={period===x?'on':''} onClick={()=>setPeriod(x)} key={x}>{x}</button>)}</div></div><div className="chart"><div className="chart-label">XAUUSD · {period}</div><div className="grid-lines"><span>3,660.00</span><span>3,655.00</span><span>3,650.00</span><span>3,645.00</span><span>3,640.00</span></div><svg viewBox="0 0 760 300" preserveAspectRatio="none" className="candles">{Array.from({length:39},(_,i)=>{let x=30+i*18, y=135+Math.sin(i*.7)*48+Math.cos(i*.23)*35, h=18+(i*7%29), up=(i%3!==0);return <g key={i}><line x1={x+5} y1={y-14} x2={x+5} y2={y+h+13} stroke={up?'#20c7a0':'#f06b78'} strokeWidth="1.5"/><rect x={x} y={up?y:y+4} width="10" height={h} rx="1" fill={up?'#20c7a0':'#f06b78'}/></g>})}</svg><div className="chart-note">Illustrative UI only · Not live prices</div></div></section>
          <section className="panel"><div className="panel-head"><div><h3><Waves size={17}/> Order book</h3><small>Sample liquidity levels</small></div><span className="live-dot">DEMO</span></div><div className="book-head"><span>PRICE</span><span>BID SIZE</span><span>ASK SIZE</span></div>{['3,652.50','3,652.00','3,651.50','3,651.00','3,650.50'].map((p,i)=><div className="book-row" key={p}><span>{p}</span><span className="bid">{(12.4+i*3.1).toFixed(1)}</span><span className="ask">{(8.2+i*2.4).toFixed(1)}</span></div>)}<div className="locked"><LockKeyhole size={15}/> Advanced depth data requires a data provider.</div></section>
          <section className="panel"><div className="panel-head"><div><h3>Footprint & delta</h3><small>Bid × Ask · Sample values</small></div><span className="pro-tag">PRO</span></div><div className="footprint">{[['12 × 18','24 × 31','8 × 15'],['19 × 11','32 × 22','41 × 27'],['14 × 25','29 × 38','17 × 20']].map((r,i)=><div className="fp-row" key={i}>{r.map((v,j)=><span key={j} className={(i+j)%2?'cell-red':'cell-green'}>{v}</span>)}</div>)}</div><p className="muted small-text">Sample footprint layout. Live bid/ask trade data is not connected.</p></section>
          <section className="panel ai-panel"><div className="panel-head"><div><h3><Zap size={17}/> AI market assistant</h3><small>Analysis workspace</small></div><span className="pro-tag">PRO</span></div><div className="ai-box"><div className="ai-symbol">✦</div><b>Understand the flow</b><p>AI analysis will be enabled after market-data and AI services are connected.</p><button className="secondary" onClick={()=>setActive('Pricing')}>Explore PRO <span>→</span></button></div></section>
        </div>
        </>}
        <footer>© 2026 911.flowstake <span>Trading involves risk. Demo values are illustrative, not investment advice.</span></footer>
      </div>
    </section>
  </main>;
}
