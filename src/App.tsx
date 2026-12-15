import { Component, useState, type ReactNode, type FormEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Plus, Minus, AudioLines, Download, Asterisk } from 'lucide-react';
import { NoiseMesh } from './NoiseMesh';

const values = [
  ['01 / METODO', 'Processi strutturati.', 'Obiettivi, priorità, responsabilità e fasi di lavoro definiti prima di partire.'],
  ['02 / TRACCIABILITÀ', 'Ogni scelta conta.', 'Attività, decisioni e modifiche documentate per sapere cosa è stato fatto e perché.'],
  ['03 / COMPETENZA', 'Tecnologia con cura.', 'Analisi, sviluppo e assistenza con un approccio professionale, proporzionato alle esigenze reali.'],
];
const markets = [
  ['01 / ANALISI', 'Capire prima di agire.', 'Raccogliamo esigenze, vincoli e criticità. Definiamo insieme perimetro, priorità e risultati attesi.'],
  ['02 / ESECUZIONE', 'Costruire con metodo.', 'Organizziamo il lavoro in fasi verificabili, con aggiornamenti, documentazione e confronto sulle decisioni.'],
  ['03 / CONTINUITÀ', 'Migliorare nel tempo.', 'Verifichiamo il risultato, condividiamo quanto realizzato e definiamo eventuali evoluzioni e assistenza.'],
];
const services = [
  ['Consulenza & assistenza informatica', 'Analisi delle esigenze, supporto tecnico, diagnosi di problemi e scelta delle soluzioni. Un riferimento competente per affrontare esigenze informatiche diverse, con perimetro e priorità condivisi.'],
  ['Software & piattaforme digitali', 'Sviluppo di siti, applicazioni e strumenti su misura. Dalla definizione dei requisiti alla realizzazione, con attenzione a usabilità, affidabilità e manutenibilità.'],
  ['Integrazioni & automazioni', 'Colleghiamo strumenti e sistemi, semplifichiamo flussi operativi e riduciamo attività ripetitive. Documentiamo le integrazioni per renderle comprensibili e gestibili nel tempo.'],
  ['Manutenzione & continuità', 'Audit tecnici, manutenzione WordPress, risoluzione di anomalie ed evoluzione di soluzioni già esistenti. Definiamo interventi e modalità di supporto in funzione delle necessità.'],
  ['Identità & comunicazione', 'Direzione creativa, identità visiva, contenuti e strategie di comunicazione: competenze complementari che valorizzano il progetto digitale.'],
  ['Campagne integrate & cultura', 'Un team multidisciplinare per campagne a 360°, esperienze interattive e progetti legati anche a musica, arte ed eventi. Strategia, produzione creativa e tecnologia in un percorso coordinato.'],
];
const plans = [
  { label: '01 / DIGITALE', name: 'Presenza digitale', price: '€390', sub: 'Per partire con una presenza digitale professionale.', items: ['Sito essenziale', 'Design responsive', 'Contatti e link social'] },
  { label: '02 / COMUNICAZIONE', name: 'Progetto o evento', price: '€590', sub: 'Per presentare un progetto, un artista o un evento.', items: ['Landing dedicata', 'Contenuti multimediali', 'Integrazioni social o ticketing'] },
  { label: '03 / SU MISURA', name: 'Soluzioni integrate', price: 'Custom', sub: 'Per esigenze tecniche e creative da definire insieme.', items: ['Software e integrazioni', 'Automazioni e piattaforme', 'Campagne ed esperienze integrate'] },
];
const options = ['Consulenza e assistenza informatica', 'Software e piattaforme digitali', 'Integrazioni e automazioni', 'Manutenzione e assistenza', ...plans.map(p => p.name), 'Identità e direzione creativa', 'Campagne integrate', 'Altro / da definire'];
const tickerText = 'ANALISI ✳ METODO ✳ SVILUPPO ✳ TRACCIABILITÀ ✳ CONTINUITÀ ✳ ';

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
      <svg viewBox="0 0 600 320" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="#b8c5bb"><path d="M0 160H600" opacity=".3"/><polyline points={waveform} strokeWidth="1.5"/><circle cx="300" cy="160" r="118" opacity=".24"/><circle cx="300" cy="160" r="92" strokeDasharray="2 8" opacity=".3"/></g></svg>
    </div>
    {!reduced && active && <SceneBoundary><Canvas className="scene-canvas" camera={{ position: [0, 0, 13], fov: 40 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} fallback={null}><NoiseMesh active={true}/></Canvas></SceneBoundary>}
  </div>;
}

function Artwork({ index }: { index: number }) {
  if (index === 0) return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#b8c5bb">{[62,52,42,32,22,10].map(r => <circle key={r} cx="100" cy="75" r={r}/>)}<circle cx="100" cy="75" r="4" fill="#b8c5bb"/><path d="M24 128L176 21" stroke="#eeefeb" strokeWidth="5"/><path d="M145 21H176V52" strokeWidth="2"/></g></svg>;
  if (index === 1) return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#87948e" strokeWidth="1.4"><path d="M18 18H182V110H18Z M18 18L100 110 182 18 M55 18L100 110 145 18"/><circle cx="100" cy="65" r="23" stroke="#b8c5bb" strokeWidth="2"/><path d="M100 110L20 140M100 110L180 140" strokeDasharray="3 5"/></g><g fill="#87948e">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={28 + 18*i} cy={i%2 ? 137 : 125} r={i%2 ? 5 : 4}/>)}</g></svg>;
  return <svg className="artwork" viewBox="0 0 200 150" aria-hidden="true"><g fill="none" stroke="#c2c7c4" strokeWidth="1.5">{[-35,35,90].map(a => <ellipse key={a} cx="100" cy="75" rx="76" ry="27" transform={'rotate('+a+' 100 75)'}/>)}<path d="M100 4V146M20 75H180" strokeDasharray="3 5"/><circle cx="100" cy="75" r="13" fill="#c2c7c4"/></g></svg>;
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
      <div className="navlinks"><a href="#vision">Metodo</a><a href="#services">Servizi</a><a href="#prices">Prezzi</a></div>
      <a className="button" href="#contact">Parliamone <ArrowUpRight size={17}/></a>
    </nav></header>
    <main id="main">
      <section className="hero wrap" id="home">
        <Signal active={active}/>
        <div className="hero-top"><span className="mono">Tecnologia, metodo, creatività</span><button className="signal-switch mono" type="button" aria-pressed={active} onClick={() => setActive(!active)}><AudioLines size={16}/> {active ? 'Noise / on' : 'Silence / on'}</button></div>
        <motion.h1 initial={reduced ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}><span>METODO.</span><span className="outline-word">TECNICA.</span><span>IMPATTO<span className="hero-dot accent">.</span></span></motion.h1>
        <div className="hero-bottom"><p>Affianchiamo persone, attività e organizzazioni nelle loro esigenze informatiche. Consulenza, sviluppo e assistenza con processi strutturati, decisioni tracciabili e competenze multidisciplinari.</p><div className="actions"><a className="button" href="#services">Scopri i servizi <ArrowDownRight size={17}/></a><a className="button outline" href="#prices">Investimenti <ArrowUpRight size={17}/></a></div></div>
      </section>
      <div className="ribbon" aria-label="Analisi, metodo, sviluppo, tracciabilità e continuità"><div className="ticker" aria-hidden="true"><span>{tickerText.repeat(3)}</span><span>{tickerText.repeat(3)}</span></div></div>
      <div className="wrap">
        <div className="values">{values.map(([tag,title,body]) => <article className="value" key={tag}><span className="mono accent">{tag}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        <section className="section" id="vision"><span className="mono accent">01 / Il metodo</span><div className="section-head"><h2>Il lavoro, in<br/>chiaro.</h2><p>Un percorso strutturato, dalla comprensione del problema alla verifica del risultato. Sai dove siamo, cosa stiamo facendo e perché.</p></div><div className="markets">{markets.map(([tag,title,body],index)=><article className="market" key={tag}><span className="mono">{tag}</span><Artwork index={index}/><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
        <section className="section" id="services"><span className="mono accent">02 / Competenze</span><div className="section-head"><h2>Tecnologia.<br/>E non solo.</h2><p>Partiamo dalle esigenze informatiche. Quando il progetto lo richiede, integriamo strategia, design e comunicazione in un unico percorso.</p></div><div className="service-list">{services.map(([title,body],i)=><article className="service" key={title}><button type="button" aria-expanded={open===i} aria-controls={'service-'+i} onClick={()=>setOpen(open===i?null:i)}><span className="mono muted">0{i+1}</span><b>{title}</b>{open===i?<Minus className="accent" size={25}/>:<Plus className="accent" size={25}/>}</button><AnimatePresence initial={false}>{open===i&&<motion.div id={'service-'+i} className="details" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.25}}><p>{body}</p></motion.div>}</AnimatePresence></article>)}</div></section>
      </div>
      <section className="manifesto"><div className="wrap"><span className="mono">03 / La dimensione creativa</span><h2>La creatività<br/>amplifica<br/>il <mark>metodo.</mark></h2><p>La tecnologia è la base, non il limite. Le competenze creative del team completano il lavoro tecnico con identità, contenuti e campagne a 360°. Musica, arte ed eventi sono ambiti in cui queste discipline possono incontrarsi, non il confine di ciò che facciamo.</p><Asterisk className="burst" aria-hidden="true" size={300}/></div></section>
      <div className="wrap"><section className="section" id="prices"><span className="mono accent">04 / Investimenti</span><div className="section-head"><h2>Costi chiari.<br/>Scelte consapevoli.</h2><p>Ogni intervento parte da esigenze e perimetro condivisi. Le proposte qui sotto sono esempi; consulenza, assistenza e progetti complessi vengono valutati su misura.</p></div><div className="prices">{plans.map(p=><article className="price" key={p.name}><span className="mono muted">{p.label}</span><h3>{p.name}</h3><span className="mono accent">{p.price==='Custom'?'Su preventivo':'A partire da'}</span><div className="amount">{p.price}</div><p>{p.sub}</p><ul>{p.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><button className="button" type="button" onClick={()=>selectPlan(p.name)}>Parliamone <ArrowUpRight size={16}/></button></article>)}</div><p className="note">Listino indicativo, in fase di validazione. Funzionalità, IVA, eventuali costi ricorrenti e condizioni vengono definiti nel preventivo.</p><div className="care"><div><h3>Hai un problema informatico o un sistema da migliorare?</h3><p>Analizziamo ciò che esiste già: supporto tecnico, audit, manutenzione, integrazioni e nuove funzionalità.</p></div><button className="button outline" type="button" onClick={()=>selectPlan('Manutenzione e assistenza')}>Richiedi un’analisi <ArrowUpRight size={16}/></button></div></section></div>
      <section className="contact" id="contact"><div className="wrap"><div><span className="mono">05 / Iniziamo</span><h2>PARLIAMO<br/>DEL TUO<br/>PROGETTO.</h2><p>Hai un'esigenza tecnica, un problema da risolvere o un progetto da sviluppare? Partiamo da qui.</p></div><form onSubmit={submitBrief}><label htmlFor="choice">Di che cosa hai bisogno?</label><select id="choice" value={choice} onChange={e=>{setChoice(e.target.value);setBrief('');}}>{options.map(o=><option key={o}>{o}</option>)}</select><label htmlFor="description">Descrivi l'esigenza</label><textarea id="description" placeholder="Obiettivi, contesto, criticità o idea..." value={description} onChange={e=>{setDescription(e.target.value);setBrief('');}} required/><button className="button" type="submit">Prepara il brief <ArrowUpRight size={18}/></button>{brief&&<><div className="result" aria-live="polite">{brief}</div><button className="button" type="button" onClick={downloadBrief}><Download size={16}/> Salva il brief</button></>}<small>Anteprima del servizio: il brief viene generato sul tuo dispositivo. Nessun dato viene inviato.</small></form></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home">noise<span className="accent">.</span></a><span className="mono muted">Metodo e competenza.<br/>Creatività complementare.</span><span className="mono accent">Make it matter. ✳</span></footer>
  </>;
}
