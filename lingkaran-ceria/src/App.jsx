import { useState } from 'react'

const PV = { a: 22 / 7, b: 3.14 }, PL = { a: '22/7', b: '3,14' }
const fmt = n => String(Math.round(n * 100) / 100).replace('.', ',')
const pick = a => a[Math.floor(Math.random() * a.length)]
const OBJ = [
  { n: 'roda sepeda', k: 'keliling', a: 'Berapa panjang lintasan jika roda berputar satu kali?' },
  { n: 'tutup botol', k: 'luas', a: 'Berapa luas permukaan tutup botol itu?' },
  { n: 'taman bundar', k: 'luas', a: 'Berapa luas taman itu?' },
  { n: 'piring', k: 'keliling', a: 'Berapa panjang pita yang pas melingkari tepi piring?' }
]
const rOf = (g, v) => (g === 'd' ? v / 2 : v)
const calc = (kind, r, p) => (kind === 'luas' ? p * r * r : 2 * p * r)
function steps(kind, g, v, pi) {
  const r = rOf(g, v), p = PV[pi], s = []
  if (g === 'd') s.push(`Yang diketahui diameter, jadi cari jari-jari dulu: r = d ÷ 2 = ${v} ÷ 2 = ${r}`)
  s.push(kind === 'luas'
    ? `L = π × r × r = ${PL[pi]} × ${r} × ${r} = ${fmt(calc(kind, r, p))}`
    : `K = 2 × π × r = 2 × ${PL[pi]} × ${r} = ${fmt(calc(kind, r, p))}`)
  return s
}
function makeQ(level) {
  const g = level === 1 ? 'r' : level === 2 ? 'd' : pick(['r', 'd'])
  const seven = Math.random() < 0.5
  const val = seven ? pick([7, 14, 21, 28]) : pick([10, 15, 20, 30]), pi = seven ? 'a' : 'b'
  const o = level === 3 ? pick(OBJ) : null, kind = o ? o.k : pick(['keliling', 'luas'])
  const gw = g === 'd' ? 'diameter' : 'jari-jari', pk = [`π = ${PL[pi]}`, 'k']
  const segs = o
    ? [[`Sebuah ${o.n} memiliki `], [`${gw} ${val} cm`, 'k'], ['. '], [o.a, 't'], [' Gunakan '], pk, ['.']]
    : [['Diketahui '], [`${gw} ${val} cm`, 'k'], ['. Hitunglah '], [`${kind} lingkaran`, 't'], [' dengan '], pk, ['.']]
  return { g, val, pi, kind, segs }
}
function diagnose(a, q) {
  const r = rOf(q.g, q.val), p = PV[q.pi], near = x => Math.abs(a - x) < 0.02
  if (near(calc(q.kind, r, p))) return 'ok'
  if (q.g === 'd' && near(calc(q.kind, q.val, p)))
    return `Kamu memakai diameter (${q.val}) sebagai jari-jari. Ingat: r = d ÷ 2 = ${r}. Coba hitung lagi dengan r = ${r}.`
  if (near(calc(q.kind === 'luas' ? 'keliling' : 'luas', r, p)))
    return `Rumus yang kamu pakai adalah rumus ${q.kind === 'luas' ? 'keliling' : 'luas'}. Soal ini meminta ${q.kind}, jadi ganti rumusnya.`
  if (near(calc(q.kind, r, PV[q.pi === 'a' ? 'b' : 'a'])))
    return `Langkahmu sudah benar, tapi nilai π-nya beda. Soal ini memakai π = ${PL[q.pi]}.`
  return 'Belum tepat. Cek lagi perkaliannya pelan-pelan, atau buka petunjuk.'
}

function Circle({ r = 80, labels }) {
  return (
    <svg viewBox="0 0 240 240" width="240" role="img" aria-label="Lingkaran dengan jari-jari dan diameter">
      <circle cx="120" cy="120" r={r} fill="#cdeffc" stroke="#1d2557" strokeWidth="4" />
      <line x1={120 - r} y1="120" x2={120 + r} y2="120" stroke="#ff6b6b" strokeWidth="5" strokeLinecap="round" />
      <line x1="120" y1="120" x2={120 + r} y2="120" stroke="#2ec4b6" strokeWidth="8" strokeLinecap="round" />
      <circle cx="120" cy="120" r="6" fill="#1d2557" />
      {labels && <>
        <text x={120 + r / 2} y="108" textAnchor="middle" fontWeight="800" fill="#1d2557">r</text>
        <text x={120 - r / 2} y="143" textAnchor="middle" fontWeight="800" fill="#ff6b6b">d (penuh)</text>
      </>}
    </svg>
  )
}

function Login({ onLogin }) {
  const [f, setF] = useState({ nama: '', kelas: '', sekolah: '' })
  const ok = f.nama.trim() && f.kelas.trim() && f.sekolah.trim()
  const set = k => e => setF({ ...f, [k]: e.target.value })
  return (
    <div className="login"><form className="card" onSubmit={e => { e.preventDefault(); ok && onLogin(f) }}>
      <h1>Lingkaran Ceria ⭕</h1>
      <p>Belajar lingkaran jadi gampang, pelan-pelan, dan tanpa malu bertanya. Isi dulu datamu, ya!</p>
      <label htmlFor="n">Nama lengkap</label><input id="n" value={f.nama} onChange={set('nama')} placeholder="Contoh: Mila Safitri" />
      <label htmlFor="k">Kelas</label><input id="k" value={f.kelas} onChange={set('kelas')} placeholder="Contoh: 8A" />
      <label htmlFor="s">Asal sekolah</label><input id="s" value={f.sekolah} onChange={set('sekolah')} placeholder="Contoh: SMP Negeri 1" />
      <p><button className="btn" disabled={!ok} style={{ opacity: ok ? 1 : .5 }}>Mulai belajar 🚀</button></p>
      <div className="foot">Dikembangkan oleh Siti Fitriani</div>
    </form></div>
  )
}

function Belajar() {
  const [c, setC] = useState(null)
  return (<>
    <div className="card">
      <h2>1. Kenali jari-jari dan diameter</h2>
      <Circle labels />
      <p><b style={{ color: '#2ec4b6' }}>Jari-jari (r)</b> = dari titik tengah ke tepi. <b style={{ color: '#ff6b6b' }}>Diameter (d)</b> = garis lurus dari tepi ke tepi lewat titik tengah. Jadi diameter itu <b>dua kali</b> jari-jari.</p>
      <span className="rumus">d = 2 × r</span><span className="rumus">r = d ÷ 2</span>
      <div className="tip">⚠️ Soal bilang <b>diameter 14</b>? Jangan langsung pakai 14. Bagi 2 dulu, jadi r = 7.</div>
      <p><b>Cek cepat:</b> diameter 20 cm, berapa jari-jarinya?</p>
      <div className="row">{[5, 10, 40].map(x => <button key={x} className={'pill' + (c === x ? ' on' : '')} onClick={() => setC(x)}>{x} cm</button>)}</div>
      {c != null && (c === 10 ? <div className="ok">Tepat! 20 ÷ 2 = 10 ✅</div> : <div className="bad">Belum. Jari-jari = diameter ÷ 2, bukan dikali atau dipakai langsung. Coba lagi!</div>)}
    </div>
    <div className="card">
      <h2>2. Dua rumus utama</h2>
      <span className="rumus">K = 2 × π × r</span><span className="rumus">L = π × r × r</span>
      <p><b>Keliling (K)</b> = panjang garis di tepi lingkaran, seperti pita yang melingkari piring. <b>Luas (L)</b> = ukuran seluruh bagian dalam lingkaran, seperti permukaan tutup botol.</p>
      <div className="tip">💡 Rumus keliling ada angka 2. Rumus luas ada r dua kali. Itu cara gampang supaya tidak tertukar.</div>
    </div>
    <div className="card">
      <h2>3. Kapan pakai π = 22/7 atau 3,14?</h2>
      <p>Lihat angka jari-jarinya (atau diameternya setelah dibagi 2):</p>
      <p>🔹 Kelipatan 7 (7, 14, 21, 28) → pakai <b>22/7</b>, soalnya bisa dicoret.<br />🔹 Bukan kelipatan 7 (10, 15, 20) → pakai <b>3,14</b>.<br />🔹 Kalau soal menyebut nilai π, <b>ikuti soal</b>.</p>
      <div className="ok">Contoh: r = 7 → L = 22/7 × 7 × 7 = 22 × 7 = 154 cm². Rapi, kan?</div>
    </div>
    <div className="card">
      <h2>4. Jangan panik sama soal cerita</h2>
      <p>Tanya dirimu 3 hal: <span className="k">Apa yang diketahui?</span> <span className="t">Apa yang ditanya?</span> Lalu pilih rumus. "Panjang lintasan roda" berarti keliling. "Permukaan" atau "luas taman" berarti luas.</p>
    </div>
  </>)
}

function Simulasi() {
  const [r, setR] = useState(5), p = 3.14
  return (
    <div className="card">
      <h2>Geser jari-jarinya! 🎚️</h2>
      <svg viewBox="0 0 240 240" width="240" aria-hidden="true">
        <circle cx="120" cy="120" r={r * 5.5} fill="#cdeffc" stroke="#1d2557" strokeWidth="4" />
        <line x1="120" y1="120" x2={120 + r * 5.5} y2="120" stroke="#2ec4b6" strokeWidth="8" strokeLinecap="round" />
        <circle cx="120" cy="120" r="5" fill="#1d2557" />
      </svg>
      <label htmlFor="r">Jari-jari: {r} cm</label>
      <input id="r" type="range" min="1" max="20" value={r} onChange={e => setR(+e.target.value)} />
      <div className="row" style={{ marginTop: 12 }}>
        <span className="rumus">d = {r * 2} cm</span><span className="rumus">K = {fmt(2 * p * r)} cm</span><span className="rumus">L = {fmt(p * r * r)} cm²</span>
      </div>
      <div className="tip">Perhatikan: jari-jari jadi 2× lebih besar → diameter dan keliling ikut 2×, tetapi luas jadi <b>4×</b>. Coba geser dari 5 ke 10 dan buktikan!</div>
      <p style={{ fontSize: 14, opacity: .7 }}>(Memakai π = 3,14)</p>
    </div>
  )
}

function Kalkulator() {
  const [g, setG] = useState('d'), [v, setV] = useState('14'), [pi, setPi] = useState('a'), [kind, setKind] = useState('luas')
  const n = parseFloat(String(v).replace(',', '.')), good = n > 0
  const rec = good && (rOf(g, n) % 7 === 0) ? 'a' : 'b'
  const Seg = ({ val, set, opts }) => <div className="row">{opts.map(([k, l]) => <button key={k} className={'pill' + (val === k ? ' on' : '')} onClick={() => set(k)}>{l}</button>)}</div>
  return (
    <div className="card">
      <h2>Kalkulator langkah demi langkah 🧮</h2>
      <label>Yang diketahui</label><Seg val={g} set={setG} opts={[['r', 'Jari-jari'], ['d', 'Diameter']]} />
      <label htmlFor="v">Ukurannya (cm)</label><input id="v" inputMode="decimal" value={v} onChange={e => setV(e.target.value)} />
      <label>Yang dicari</label><Seg val={kind} set={setKind} opts={[['keliling', 'Keliling'], ['luas', 'Luas']]} />
      <label>Nilai π</label><Seg val={pi} set={setPi} opts={[['a', '22/7'], ['b', '3,14']]} />
      {good && pi !== rec && <div className="tip">💡 Jari-jarinya {fmt(rOf(g, n))}, jadi lebih cocok pakai π = {PL[rec]}.</div>}
      {good && <div style={{ marginTop: 12 }}>
        {steps(kind, g, n, pi).map((s, i) => <div className="step" key={i}><b>{i + 1}</b><span>{s}{i === steps(kind, g, n, pi).length - 1 && (kind === 'luas' ? ' cm²' : ' cm')}</span></div>)}
      </div>}
    </div>
  )
}

function Latihan() {
  const [lv, setLv] = useState(1), [q, setQ] = useState(() => makeQ(1)), [a, setA] = useState('')
  const [fb, setFb] = useState(null), [hint, setHint] = useState(0), [mark, setMark] = useState(false), [streak, setStreak] = useState(0), [refl, setRefl] = useState('')
  const reset = l => { setLv(l); setQ(makeQ(l)); setA(''); setFb(null); setHint(0); setMark(false); setRefl(''); setStreak(0) }
  const next = () => { setQ(makeQ(lv)); setA(''); setFb(null); setHint(0); setMark(false); setRefl('') }
  const check = () => {
    const x = parseFloat(a.replace(',', '.'))
    if (isNaN(x)) return setFb('Tulis jawabanmu berupa angka dulu, ya.')
    const d = diagnose(x, q)
    if (d === 'ok') { setStreak(s => s + 1); setFb('ok') } else { setStreak(0); setFb(d) }
  }
  const hints = [
    'Tekan "Tandai info penting": mana yang diketahui, mana yang ditanya?',
    q.g === 'd' ? 'Yang diketahui diameter, jadi cari jari-jari dulu: r = d ÷ 2.' : 'Jari-jari sudah diketahui, langsung masukkan ke rumus ' + q.kind + '.',
    ...steps(q.kind, q.g, q.val, q.pi).slice(0, 2)
  ]
  return (<>
    <div className="card">
      <h2>Latihan bertahap ✏️</h2>
      <div className="row">{[[1, 'Level 1: r diketahui'], [2, 'Level 2: d diketahui'], [3, 'Level 3: soal cerita']].map(([l, t]) =>
        <button key={l} className={'pill' + (lv === l ? ' on' : '')} onClick={() => reset(l)}>{t}</button>)}</div>
      <p className="dots" aria-label={`Benar berturut-turut: ${streak} dari 3`}>{[0, 1, 2].map(i => <span key={i} className={i < streak ? 'f' : ''} />)} <small>Benar 3 kali berturut-turut = paham!</small></p>
      <p style={{ fontSize: 19 }}>{q.segs.map(([t, c], i) => <span key={i} className={mark ? c : ''}>{t}</span>)}</p>
      <button className="btn alt sm" onClick={() => setMark(!mark)}>🖍️ Tandai info penting</button>
      {mark && <div className="tip"><span className="k">Biru</span> = yang diketahui, <span className="t">merah</span> = yang ditanya.</div>}
      <label htmlFor="a">Jawabanmu ({q.kind === 'luas' ? 'cm²' : 'cm'})</label>
      <input id="a" inputMode="decimal" value={a} onChange={e => setA(e.target.value)} onKeyDown={e => e.key === 'Enter' && fb !== 'ok' && check()} disabled={fb === 'ok'} />
      <div className="row" style={{ marginTop: 12 }}>
        {fb !== 'ok' ? <button className="btn" onClick={check}>Periksa</button> : <button className="btn" onClick={next}>Soal berikutnya</button>}
        {fb !== 'ok' && hint < hints.length && <button className="btn alt" onClick={() => setHint(hint + 1)}>Petunjuk {hint + 1}</button>}
      </div>
      {hints.slice(0, hint).map((h, i) => <div className="tip" key={i}>💡 {h}</div>)}
      {fb && fb !== 'ok' && <div className="bad">{fb}</div>}
      {fb === 'ok' && <div className="ok">Benar! 🎉 Cara lengkapnya:
        {steps(q.kind, q.g, q.val, q.pi).map((s, i) => <div key={i}>• {s}</div>)}
        <label htmlFor="rf">Satu kalimat saja: kenapa caranya berhasil?</label>
        <input id="rf" value={refl} onChange={e => setRefl(e.target.value)} placeholder="Contohnya: karena diameter harus dibagi 2 dulu..." />
        {streak >= 3 && <p><b>Hebat, tiga soal benar berturut-turut! Coba naik level. 🏆</b></p>}
      </div>}
    </div>
  </>)
}

const TABS = [['belajar', '📖 Belajar'], ['simulasi', '🎚️ Simulasi'], ['kalkulator', '🧮 Hitung'], ['latihan', '✏️ Latihan']]
export default function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('lc-user')) } catch { return null } })
  const [tab, setTab] = useState('belajar')
  const login = u => { try { localStorage.setItem('lc-user', JSON.stringify(u)) } catch {} ; setUser(u) }
  const logout = () => { try { localStorage.removeItem('lc-user') } catch {} ; setUser(null) }
  if (!user) return <Login onLogin={login} />
  const View = { belajar: Belajar, simulasi: Simulasi, kalkulator: Kalkulator, latihan: Latihan }[tab]
  return (
    <div className="wrap">
      <div className="top">
        <div className="hi">Halo, {user.nama.split(' ')[0]}! 👋<small>Kelas {user.kelas} · {user.sekolah}</small></div>
        <button className="btn alt sm" onClick={logout}>Keluar</button>
      </div>
      <View />
      <div className="foot">Dikembangkan oleh Siti Fitriani</div>
      <nav className="tabs">{TABS.map(([k, l]) => <button key={k} className={'tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{l}</button>)}</nav>
    </div>
  )
}
