import { Component, useState, type ReactNode, type FormEvent } from 'react';
import { Canvas } from '@react-three/fiber';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Plus, Minus, AudioLines, Download, Asterisk } from 'lucide-react';
import { NoiseMesh } from './NoiseMesh';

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

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function PrismFallback({ active }: { active: boolean }) {
  const wave = Array.from({length: 100}, (_, i) => {
    const t = i / 99;
    return (420 + 208 * t) + ',' + (176 + Math.sin(t * 43) * Math.sin(t * Math.PI) * (active ? 28 : 5));
  }).join(' ');
  return <svg className="prism-fallback" viewBox="0 0 640 360" aria-hidden="true">
    <g fill="none" stroke="#b8c5bb">
      <path d="M288 52 L190 251 L400 251 Z" fill="#b8c5bb" fillOpacity=".06" strokeOpacity=".8"/>
      <path d="M322 76 L224 275 L434 275 Z M288 52 L322 76 M190 251 L224 275 M400 251 L434 275" strokeOpacity=".4"/>
      <path d="M8 175 H228 L373 176" stroke="#eeefeb" strokeOpacity=".8"/>
      <path d="M373 176 L628 128 M373 176 L628 220" strokeOpacity=".38"/>
      <polyline points={wave} strokeOpacity={active ? .85 : .3} strokeWidth="1.5"/>
      <path d="M373 176 H420" strokeOpacity=".8"/>
    </g>
  </svg>;
}

function Signal({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const fallback = <PrismFallback active={active}/>;
  return <div className="hero-art" aria-hidden="true">
    {reduced ? fallback : <SceneBoundary fallback={fallback}><Canvas className="scene-canvas" camera={{ position: [0, 0.1, 11], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} fallback={fallback}><NoiseMesh active={active}/></Canvas></SceneBoundary>}
    <span className="prism-caption mono">SIGNAL / REFRACTION / RESONANCE</span>
  </div>;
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
      <div className="navlinks"><a href="#services">Servizi</a><a href="#creative">Creatività</a><a href="#prices">Prezzi</a></div>
      <a className="button" href="#contact">Parliamone <ArrowUpRight size={17}/></a>
    </nav></header>
    <main id="main">
      <section className="hero wrap" id="home">
        <div className="hero-top"><span className="mono">Tecnologia, metodo, creatività</span><button className="signal-switch mono" type="button" aria-pressed={active} onClick={() => setActive(!active)}><AudioLines size={16}/> {active ? 'Noise / on' : 'Signal / low'}</button></div>
        <motion.h1 initial={reduced ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}><span>METODO.</span><span className="outline-word">TECNICA.</span><span>IMPATTO<span className="hero-dot accent">.</span></span></motion.h1>
        <Signal active={active}/>
        <div className="hero-bottom"><p>Affianchiamo persone, attività e organizzazioni nelle loro esigenze informatiche. Consulenza, sviluppo e assistenza con processi strutturati, decisioni tracciabili e competenze multidisciplinari.</p><div className="actions"><a className="button" href="#services">Scopri i servizi <ArrowDownRight size={17}/></a><a className="button outline" href="#prices">Investimenti <ArrowUpRight size={17}/></a></div></div>
      </section>
      <div className="wrap">
        <section className="section" id="services"><span className="mono accent">01 / Competenze</span><div className="section-head"><h2>Tecnologia.<br/>E non solo.</h2><p>Partiamo dalle esigenze informatiche. Quando il progetto lo richiede, integriamo strategia, design e comunicazione in un unico percorso.</p></div><div className="service-list">{services.map(([title,body],i)=><article className="service" key={title}><button type="button" aria-expanded={open===i} aria-controls={'service-'+i} onClick={()=>setOpen(open===i?null:i)}><span className="mono muted">0{i+1}</span><b>{title}</b>{open===i?<Minus className="accent" size={25}/>:<Plus className="accent" size={25}/>}</button><AnimatePresence initial={false}>{open===i&&<motion.div id={'service-'+i} className="details" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.25}}><p>{body}</p></motion.div>}</AnimatePresence></article>)}</div></section>
      </div>
      <section className="manifesto" id="creative"><div className="wrap"><span className="mono">02 / La dimensione creativa</span><h2>La creatività<br/>amplifica<br/>il <mark>metodo.</mark></h2><p>La tecnologia è la base, non il limite. Le competenze creative del team completano il lavoro tecnico con identità, contenuti e campagne a 360°. Musica, arte ed eventi sono ambiti in cui queste discipline possono incontrarsi, non il confine di ciò che facciamo.</p><Asterisk className="burst" aria-hidden="true" size={300}/></div></section>
      <div className="wrap"><section className="section" id="prices"><span className="mono accent">03 / Investimenti</span><div className="section-head"><h2>Costi chiari.<br/>Scelte consapevoli.</h2><p>Ogni intervento parte da esigenze e perimetro condivisi. Le proposte qui sotto sono esempi; consulenza, assistenza e progetti complessi vengono valutati su misura.</p></div><div className="prices">{plans.map(p=><article className="price" key={p.name}><span className="mono muted">{p.label}</span><h3>{p.name}</h3><span className="mono accent">{p.price==='Custom'?'Su preventivo':'A partire da'}</span><div className="amount">{p.price}</div><p>{p.sub}</p><ul>{p.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><button className="button" type="button" onClick={()=>selectPlan(p.name)}>Parliamone <ArrowUpRight size={16}/></button></article>)}</div><p className="note">Listino indicativo, in fase di validazione. Funzionalità, IVA, eventuali costi ricorrenti e condizioni vengono definiti nel preventivo.</p><div className="care"><div><h3>Hai un problema informatico o un sistema da migliorare?</h3><p>Analizziamo ciò che esiste già: supporto tecnico, audit, manutenzione, integrazioni e nuove funzionalità.</p></div><button className="button outline" type="button" onClick={()=>selectPlan('Manutenzione e assistenza')}>Richiedi un’analisi <ArrowUpRight size={16}/></button></div></section></div>
      <section className="contact" id="contact"><div className="wrap"><div><span className="mono">04 / Iniziamo</span><h2>PARLIAMO<br/>DEL TUO<br/>PROGETTO.</h2><p>Hai un'esigenza tecnica, un problema da risolvere o un progetto da sviluppare? Partiamo da qui.</p></div><form onSubmit={submitBrief}><label htmlFor="choice">Di che cosa hai bisogno?</label><select id="choice" value={choice} onChange={e=>{setChoice(e.target.value);setBrief('');}}>{options.map(o=><option key={o}>{o}</option>)}</select><label htmlFor="description">Descrivi l'esigenza</label><textarea id="description" placeholder="Obiettivi, contesto, criticità o idea..." value={description} onChange={e=>{setDescription(e.target.value);setBrief('');}} required/><button className="button" type="submit">Prepara il brief <ArrowUpRight size={18}/></button>{brief&&<><div className="result" aria-live="polite">{brief}</div><button className="button" type="button" onClick={downloadBrief}><Download size={16}/> Salva il brief</button></>}<small>Anteprima del servizio: il brief viene generato sul tuo dispositivo. Nessun dato viene inviato.</small></form></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home">noise<span className="accent">.</span></a><span className="mono muted">Metodo e competenza.<br/>Creatività complementare.</span><span className="mono accent">Make it matter. ✳</span></footer>
  </>;
}
