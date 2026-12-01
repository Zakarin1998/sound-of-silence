import { Component, useState, type ReactNode, type FormEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Plus, Minus, AudioLines, Download, Asterisk } from 'lucide-react';
import { NoiseMesh } from './NoiseMesh';

const values = [
  ['01 / QUALITY', 'Fatto bene.', 'Ogni dettaglio conta. Design, esperienza e affidabilità.'],
  ['02 / FAIR PRICE', 'Prezzi chiari.', 'Investimenti comprensibili, concordati prima di iniziare.'],
  ['03 / 360°', 'Oltre il solito.', 'Creatività, strategia e tecnologia. Una visione completa.'],
];
const markets = [
  ['01 / SOUND', 'Music & Artists', 'Artisti, collettivi, label e progetti musicali.'],
  ['02 / LIVE', 'Events & Venues', 'Festival, club, locali ed esperienze dal vivo.'],
  ['03 / EXPRESSION', 'Art & Brands', 'Arte, cultura e brand con qualcosa da dire.'],
];
const services = [
  ['Identity & Creative Direction', 'Immagine, linguaggio visivo, concept e direzione creativa. Per essere riconoscibile, non semplicemente presente.'],
  ['Web & Digital Experiences', 'Siti per artisti, eventi e attività. Landing page, piattaforme musicali, applicazioni, prenotazioni e strumenti digitali personalizzati.'],
  ['Music, Art & Events', 'Comunicazione per eventi, promozione di artisti, contenuti digitali ed esperienze dedicate al pubblico.'],
  ['Alternative Marketing', 'Giochi brandizzati, campagne interattive, esperienze musicali e progetti partecipativi. Coinvolgere, non soltanto raggiungere.'],
  ['Technology & Care', 'Software su misura, integrazioni, automazioni, manutenzione WordPress e assistenza tecnica. Miglioriamo anche ciò che esiste già.'],
];
const plans = [
  { label: '01 / START', name: 'Digital Presence', price: '€390', sub: 'Per partire con una presenza digitale professionale.', items: ['Sito essenziale', 'Design responsive', 'Contatti e link social'] },
  { label: '02 / AMPLIFY', name: 'Artist & Event', price: '€590', sub: 'Per presentare un artista, un’uscita o un evento.', items: ['Landing dedicata', 'Contenuti multimediali', 'Integrazioni social o ticketing'] },
  { label: '03 / BREAK RULES', name: 'Custom Experience', price: 'Custom', sub: 'Per chi vuole creare qualcosa di diverso.', items: ['Campagne alternative', 'Gaming e interattività', 'Piattaforme personalizzate'] },
];
const options = ['Parliamo della mia idea', ...plans.map(p => p.name), 'Identità e direzione creativa', 'Marketing alternativo', 'Manutenzione e assistenza'];
const tickerText = 'MUSIC ✳ ART ✳ DIGITAL ✳ EVENTS ✳ NOISE IS A COLLECTIVE EXPERIENCE ✳ ';

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function Signal({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const waveform = Array.from({ length: 121 }, (_, i) => {
    const x = i * 5;
    const envelope = Math.sin(i / 120 * Math.PI) ** 1.8;
    const y = 160 + Math.sin(i * 2.21) * Math.sin(i * .49) * 112 * envelope;
    return x + ',' + y;
  }).join(' ');
  return <div className="hero-art" aria-hidden="true">
    <div className="signal-fallback" style={{ opacity: active ? .45 : .08 }}>
      <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="#e7ff36"><path d="M0 160H600" opacity=".3"/><polyline points={waveform} strokeWidth="1.5"/><circle cx="300" cy="160" r="118" opacity=".24"/><circle cx="300" cy="160" r="92" strokeDasharray="2 8" opacity=".3"/></g></svg>
    </div>
    {!reduced && active && <SceneBoundary><Canvas className="scene-canvas" camera={{ position: [0, 0, 13], fov: 40 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} fallback={null}><NoiseMesh active={true}/></Canvas></SceneBoundary>}
  </div>;
}

function Artwork({ index }: { index: number }) {
  if (index === 0) return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#e7ff36">{[62,52,42,32,22,10].map(r => <circle key={r} cx="100" cy="75" r={r}/>)}<circle cx="100" cy="75" r="4" fill="#e7ff36"/><path d="M24 128L176 21" stroke="#f1efe6" strokeWidth="5"/><path d="M145 21H176V52" strokeWidth="2"/></g></svg>;
  if (index === 1) return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#c7b0ff" strokeWidth="1.4"><path d="M18 18H182V110H18Z M18 18L100 110 182 18 M55 18L100 110 145 18"/><circle cx="100" cy="65" r="23" stroke="#e7ff36" strokeWidth="2"/><path d="M100 110L20 140M100 110L180 140" strokeDasharray="3 5"/></g><g fill="#c7b0ff">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={28 + 18*i} cy={i%2 ? 137 : 125} r={i%2 ? 5 : 4}/>)}</g></svg>;
  return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#ff8c77" strokeWidth="1.5">{[-35,35,90].map(a => <ellipse key={a} cx="100" cy="75" rx="76" ry="27" transform={'rotate('+a+' 100 75)'}/>)}<path d="M100 4V146M20 75H180" strokeDasharray="3 5"/><circle cx="100" cy="75" r="13" fill="#ff8c77"/></g></svg>;
}

export default function App() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState<number | null>(0);
  const [choice, setChoice] = useState(options[0]);
  const [description, setDescription] = useState('');
  const [brief, setBrief] = useState('');
  const reduced = useReducedMotion();
  const selectPlan = (name: string) => { setChoice(name); setBrief(''); document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
  const submitBrief = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setBrief('NOISE / PROJECT BRIEF\n\nServizio: '+choice+'\n\n'+description.trim()); };
  const downloadBrief = () => { const url = URL.createObjectURL(new Blob([brief], {type:'text/plain;charset=utf-8'})); const a = document.createElement('a'); a.href=url; a.download='noise-project-brief.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
  return <>
    <a className="skip" href="#main">Vai al contenuto</a>
    <header className="site-header"><nav className="nav wrap" aria-label="Navigazione principale">
      <a className="logo" href="#home" aria-label="NOISE home">noise<span className="accent">.</span></a>
      <div className="navlinks"><a href="#vision">Visione</a><a href="#services">Servizi</a><a href="#prices">Prezzi</a></div>
      <a className="button" href="#contact">Let's talk <ArrowUpRight size={17}/></a>
    </nav></header>
    <main id="main">
      <section className="hero wrap" id="home">
        <Signal active={active}/>
        <div className="hero-top"><span className="mono">Independent creative & digital agency</span><button className="signal-switch mono" type="button" aria-pressed={active} onClick={() => setActive(!active)}><AudioLines size={16}/> {active ? 'Noise / on' : 'Silence / on'}</button></div>
        <motion.h1 initial={reduced ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}><span>MAKE</span><span className="outline-word">SOME</span><span className="accent">NOISE.</span></motion.h1>
        <div className="hero-bottom"><p>Creiamo identità, piattaforme digitali ed esperienze che fanno parlare di te. Per chi fa musica, arte, eventi. Per chi non vuole confondersi con gli altri.</p><div className="actions"><a className="button" href="#services">Scopri NOISE <ArrowDownRight size={17}/></a><a className="button outline" href="#prices">Quanto costa? <ArrowUpRight size={17}/></a></div></div>
      </section>
      <div className="ribbon" aria-label="Music, art, digital, events"><div className="ticker" aria-hidden="true"><span>{tickerText.repeat(3)}</span><span>{tickerText.repeat(3)}</span></div></div>
      <div className="wrap">
        <div className="values">{values.map(([tag,title,body]) => <article className="value" key={tag}><span className="mono accent">{tag}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <section className="section" id="vision"><span className="mono accent">01 / Our world</span><div className="section-head"><h2>Culture is<br/>our playground.</h2><p>Lavoriamo con chi crea qualcosa che vale la pena ascoltare, vedere e vivere.</p></div><div className="markets">{markets.map(([tag,title,body],index)=><article className="market" key={tag}><span className="mono">{tag}</span><Artwork index={index}/><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
        <section className="section" id="services"><span className="mono accent">02 / What we do</span><div className="section-head"><h2>Una visione.<br/>Infinite forme.</h2><p>Dalla prima idea alla sua realizzazione. Tutto quello che serve per far vivere il tuo progetto.</p></div><div className="service-list">{services.map(([title,body],i)=><article className="service" key={title}><button type="button" aria-expanded={open===i} aria-controls={'service-'+i} onClick={()=>setOpen(open===i?null:i)}><span className="mono muted">0{i+1}</span><b>{title}</b>{open===i?<Minus className="accent" size={25}/>:<Plus className="accent" size={25}/>}</button><AnimatePresence initial={false}>{open===i&&<motion.div id={'service-'+i} className="details" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.25}}><p>{body}</p></motion.div>}</AnimatePresence></article>)}</div></section>
      </div>
      <section className="manifesto"><div className="wrap"><span className="mono">03 / The NOISE manifesto</span><h2>Il pubblico<br/>non è un target.<br/>È <mark>parte</mark><br/>dello spettacolo.</h2><p>Non crediamo nella comunicazione a senso unico. Crediamo nelle esperienze che uniscono le persone, nelle idee che generano conversazioni e nella tecnologia che rende tutto questo possibile.</p><Asterisk className="burst" aria-hidden="true" size={300}/></div></section>
      <div className="wrap"><section className="section" id="prices"><span className="mono accent">04 / No hidden costs</span><div className="section-head"><h2>Più valore.<br/>Meno sorprese.</h2><p>La qualità non deve essere un lusso. Progetti chiari, investimenti proporzionati.</p></div><div className="prices">{plans.map(p=><article className="price" key={p.name}><span className="mono muted">{p.label}</span><h3>{p.name}</h3><span className="mono accent">{p.price==='Custom'?'Su preventivo':'A partire da'}</span><div className="amount">{p.price}</div><p>{p.sub}</p><ul>{p.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><button className="button" type="button" onClick={()=>selectPlan(p.name)}>Parliamone <ArrowUpRight size={16}/></button></article>)}</div><p className="note">Listino indicativo, in fase di validazione. Funzionalità, IVA, eventuali costi ricorrenti e condizioni vengono definiti nel preventivo.</p><div className="care"><div><h3>Hai già un sito? Non serve rifare tutto.</h3><p>Audit, manutenzione WordPress, risoluzione di problemi e nuove funzionalità.</p></div><button className="button outline" type="button" onClick={()=>selectPlan('Manutenzione e assistenza')}>Richiedi un’analisi <ArrowUpRight size={16}/></button></div></section></div>
      <section className="contact" id="contact"><div className="wrap"><div><span className="mono">05 / Your turn</span><h2>LET'S<br/>MAKE<br/>NOISE.</h2><p>Hai qualcosa da raccontare al mondo?<br/>Facciamo in modo che si senta.</p></div><form onSubmit={submitBrief}><label htmlFor="choice">Che cosa vuoi creare?</label><select id="choice" value={choice} onChange={e=>{setChoice(e.target.value);setBrief('');}}>{options.map(o=><option key={o}>{o}</option>)}</select><label htmlFor="description">Raccontaci il tuo progetto</label><textarea id="description" placeholder="La mia idea è..." value={description} onChange={e=>{setDescription(e.target.value);setBrief('');}} required/><button className="button" type="submit">Prepara il brief <ArrowUpRight size={18}/></button>{brief&&<><div className="result" aria-live="polite">{brief}</div><button className="button" type="button" onClick={downloadBrief}><Download size={16}/> Salva il brief</button></>}<small>Anteprima del servizio: il brief viene generato sul tuo dispositivo. Nessun dato viene inviato.</small></form></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home">noise<span className="accent">.</span></a><span className="mono muted">Independent by nature.<br/>Disruptive by design.</span><span className="mono accent">Make it loud. ✳</span></footer>
  </>;
}
