'use client';
import { useEffect, useRef, useState } from 'react';

const TICK = 0.5, GREEN = '#20c7a0', RED = '#f06b78';
type Snap = { mid: number; size: number; buy: boolean; book: [number, number][] };
type Bar = { delta: number; cvd: number; cells: Record<string, [number, number]> };
type Opt = { id: number; time: string; strike: number; call: boolean; size: number; premium: number };
type Market = { mid: number; n: number; hist: Snap[]; bars: Bar[]; opts: Opt[] };
const rand = (n: number) => Math.floor(Math.random() * n);

// Simulated feed. Replace step() with WebSocket messages for live data.
function step(m: Market) {
  const buy = Math.random() < 0.5, size = 1 + rand(Math.random() < 0.05 ? 200 : 30);
  if (Math.random() < 0.55) m.mid += buy ? TICK : -TICK;
  const book: [number, number][] = [];
  for (let i = -14; i <= 14; i++) {
    const p = m.mid + i * TICK;
    book.push([p, 10 + rand(60) + (Math.round(p / TICK) % 11 === 0 ? 150 : 0)]);
  }
  m.hist.push({ mid: m.mid, size, buy, book });
  if (m.hist.length > 100) m.hist.shift();
  if (m.n++ % 15 === 0) {
    m.bars.push({ delta: 0, cvd: m.bars.at(-1)?.cvd ?? 0, cells: {} });
    if (m.bars.length > 5) m.bars.shift();
  }
  const bar = m.bars[m.bars.length - 1];
  const cell = (bar.cells[m.mid.toFixed(1)] ??= [0, 0]);
  cell[buy ? 1 : 0] += size;
  bar.delta += buy ? size : -size;
  bar.cvd += buy ? size : -size;
  if (m.n % 3 === 0) {
    const s = 10 + rand(500);
    m.opts.unshift({ id: m.n, time: new Date().toLocaleTimeString(), strike: Math.round(m.mid / 10) * 10 + (rand(9) - 4) * 10, call: Math.random() < 0.55, size: s, premium: s * (100 + rand(1500)) });
    m.opts.length = Math.min(m.opts.length, 40);
  }
}

function useMarket() {
  const ref = useRef<Market | null>(null);
  const [, setTick] = useState(0);
  useEffect(() => {
    const m: Market = { mid: 3650, n: 0, hist: [], bars: [], opts: [] };
    for (let i = 0; i < 100; i++) step(m);
    ref.current = m;
    setTick(1);
    const id = setInterval(() => { step(m); setTick(t => t + 1); }, 700);
    return () => clearInterval(id);
  }, []);
  return ref.current;
}

function Heatmap({ m }: { m: Market }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext('2d');
    if (!g) return;
    const y = (p: number) => 160 - ((p - m.mid) / TICK) * 11;
    g.clearRect(0, 0, 760, 320);
    m.hist.forEach((s, x) => s.book.forEach(([p, q]) => {
      g.fillStyle = `rgba(233,170,60,${Math.min(q / 220, 1)})`;
      g.fillRect(x * 7, y(p) - 5, 7.5, 10);
    }));
    g.strokeStyle = '#e8eef5';
    g.beginPath();
    m.hist.forEach((s, x) => g.lineTo(x * 7, y(s.mid)));
    g.stroke();
    m.hist.forEach((s, x) => {
      if (s.size < 15) return;
      g.fillStyle = s.buy ? GREEN : RED;
      g.beginPath(); g.arc(x * 7, y(s.mid), Math.min(Math.sqrt(s.size), 10), 0, 7); g.fill();
    });
    g.fillStyle = '#e8eef5';
    for (let i = -12; i <= 12; i += 4) g.fillText((m.mid + i * TICK).toFixed(1), 712, y(m.mid + i * TICK) + 4);
  });
  return <canvas ref={ref} width={760} height={320} style={{ width: '100%' }} aria-label="Liquidity heatmap" />;
}

function Footprint({ m }: { m: Market }) {
  return <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
    {m.bars.map((b, i) => <div key={i} style={{ flex: 1, minWidth: 90, textAlign: 'center', fontSize: 12 }}>
      {Object.entries(b.cells).sort((a, c) => +c[0] - +a[0]).map(([p, [sell, buy]]) =>
        <div key={p} title={p} style={{ background: buy >= sell ? '#20c7a033' : '#f06b7833', margin: 1 }}>{sell} × {buy}</div>)}
      <b style={{ color: b.delta >= 0 ? GREEN : RED }}>Δ {b.delta}</b><br /><small>CVD {b.cvd}</small>
    </div>)}
  </div>;
}

function Options({ m }: { m: Market }) {
  const [min, setMin] = useState(0);
  return <>
    <label>Minimum premium <select value={min} onChange={e => setMin(+e.target.value)}>
      <option value={0}>All</option><option value={100000}>$100k</option><option value={300000}>$300k</option>
    </select></label>
    <div style={{ overflow: 'auto', maxHeight: 360 }}>
      <table style={{ width: '100%', textAlign: 'right', fontSize: 13, whiteSpace: 'nowrap' }}>
        <thead><tr><th>Time</th><th>Strike</th><th>Type</th><th>Size</th><th>Premium</th></tr></thead>
        <tbody>{m.opts.filter(o => o.premium >= min).map(o => <tr key={o.id}>
          <td>{o.time}</td><td>{o.strike}</td><td style={{ color: o.call ? GREEN : RED }}>{o.call ? 'Call' : 'Put'}</td><td>{o.size}</td><td>${o.premium.toLocaleString()}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}

export default function Flow({ view }: { view: string }) {
  const m = useMarket();
  if (!m) return <p>Loading…</p>;
  return <section className="panel">
    <div className="panel-head"><div><h3>{view}</h3><small>XAUUSD {m.mid.toFixed(1)} · Simulated data, not live prices</small></div></div>
    {view === 'Deep Chart' ? <Heatmap m={m} /> : view === 'Order Flow' ? <Footprint m={m} /> : <Options m={m} />}
  </section>;
}
