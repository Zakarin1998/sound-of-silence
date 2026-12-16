import { Component, useCallback, useEffect, useState, type ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Pause, Play, Plus, Minus, Asterisk } from 'lucide-react';
import { NoiseMesh } from './NoiseMesh';

const services = [
  ['Consulenza e assistenza informatica', 'Analisi di esigenze, anomalie e sistemi esistenti, per individuare priorità e possibili interventi.'],
  ['Software e piattaforme digitali', 'Siti, applicazioni, API e strumenti su misura, con requisiti e consegne definiti.'],
  ['Integrazioni e automazioni', 'Collegamento tra strumenti e servizi, semplificazione dei flussi operativi e documentazione delle integrazioni.'],
  ['Manutenzione e continuità', 'Interventi WordPress e WooCommerce, correzioni, aggiornamenti e assistenza secondo perimetro e disponibilità concordati.'],
  ['Sistemi, dati e AI', 'Valutazione e sviluppo di soluzioni per backend, cloud, flussi documentali, dati e intelligenza artificiale, quando la complessità del progetto lo giustifica.'],
  ['Creatività e cultura', 'Identità digitale, comunicazione ed esperienze interattive a supporto di iniziative creative, valutando risorse e collaborazioni necessarie.'],
] as const;
const steps = [
  ['Comprensione', 'Obiettivi e contesto.'],
  ['Definizione', 'Perimetro, proposta e condizioni.'],
  ['Esecuzione', 'Interventi e aggiornamenti concordati.'],
  ['Verifica', 'Test, consegna e riscontro.'],
  ['Continuità', 'Eventuale assistenza e attività successive.'],
] as const;
const modes = [
  ['Analisi', 'Quando il problema non è ancora definito, è possibile concordare un’analisi a compenso fisso, con obiettivi, limiti e rapporto finale.'],
  ['Progetto', 'Per un risultato definito, il preventivo specifica attività, consegne, dipendenze, tempi e criteri di verifica.'],
  ['Continuità', 'Per esigenze ricorrenti, interventi, pacchetti di ore o canoni possono essere concordati in base alla capacità e alle attività incluse.'],
] as const;
const email = 'alex.brillante.1998@gmail.com';
const mailto = 'mailto:' + email + '?subject=' + encodeURIComponent('NOISE - Richiesta di contatto');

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

function ContextWatcher({ onLost }: { onLost: () => void }) {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onLost(); };
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [canvas, onLost]);
  return null;
}

function Signal({ active, onLost }: { active: boolean; onLost: () => void }) {
  const reduced = useReducedMotion();
  const fallback = <PrismFallback active={active}/>;
  return <div className="hero-art" aria-hidden="true">
    {reduced || !active ? fallback : <SceneBoundary fallback={fallback}><Canvas className="scene-canvas" camera={{ position: [0, 0.1, 11], fov: 36 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} fallback={fallback}><ContextWatcher onLost={onLost}/><NoiseMesh active={active}/></Canvas></SceneBoundary>}
    <span className="prism-caption mono">SIGNAL / REFRACTION / RESONANCE</span>
  </div>;
}


function useLegacyMethodAnchor() {
  useEffect(() => {
    let frame = 0;
    const redirect = () => {
      if (window.location.hash !== '#prices') return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (window.location.hash !== '#prices') return;
        window.history.replaceState(window.history.state, '', '#method');
        document.getElementById('method-title')?.focus({ preventScroll: true });
        document.getElementById('method')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    };
    redirect();
    window.addEventListener('hashchange', redirect);
    return () => { window.removeEventListener('hashchange', redirect); window.cancelAnimationFrame(frame); };
  }, []);
}
export default function App() {
  const [active, setActive] = useState(true);
  const [sceneLost, setSceneLost] = useState(false);
  const onLost = useCallback(() => setSceneLost(true), []);
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();
  useLegacyMethodAnchor();
  return <>
    <a className="skip" href="#main">Vai al contenuto</a>
    <header className="site-header"><nav className="nav wrap" aria-label="Navigazione principale">
      <a className="logo" href="#home" aria-label="NOISE home">noise<span className="accent">.</span></a>
      <div className="navlinks"><a href="#services">Servizi</a><a href="#method">Come lavoriamo</a><a href="#about">Approccio</a><a href="#contact">Contatti</a></div>
    </nav></header>
    <main id="main" tabIndex={-1}>
      <section className="hero wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-top"><span className="mono">Consulenza / software / assistenza</span>{reduced || sceneLost ? <span className="mono muted">Segnale statico</span> : <button className="signal-switch" type="button" onClick={()=>setActive(value=>!value)}>{active ? <Pause size={15} aria-hidden="true"/> : <Play size={15} aria-hidden="true"/>}{active ? 'Pausa animazione' : 'Riprendi animazione'}</button>}</div>
        <h1 id="hero-title"><span>METODO.</span><span className="outline-word">TECNICA.</span><span>IMPATTO<span className="hero-dot accent">.</span></span></h1>
        <Signal active={active && !sceneLost} onLost={onLost}/>
        <div className="hero-bottom"><p>NOISE affianca persone, attività e organizzazioni nelle loro esigenze informatiche. Consulenza, sviluppo e assistenza per comprendere i problemi, definire soluzioni proporzionate e verificare i risultati.</p><a className="text-link" href="#services">Scopri i servizi <ArrowDownRight size={18} aria-hidden="true"/></a></div>
      </section>
      <div className="wrap">
        <section className="section" id="services" aria-labelledby="services-title"><span className="mono accent">01 / Competenze</span><div className="section-head"><h2 id="services-title">Tecnologia.<br/>E non solo.</h2><p>Ogni esigenza richiede una soluzione adeguata al contesto. NOISE parte dall’analisi e integra competenze specialistiche quando utili al risultato.</p></div>
          <div className="service-list">{services.map(([title,body],i)=>{const expanded=open===i;return <article className="service" key={title}><h3><button type="button" id={'service-control-'+i} aria-expanded={expanded} aria-controls={'service-'+i} onClick={()=>setOpen(expanded?null:i)}><span className="mono muted" aria-hidden="true">0{i+1}</span><b>{title}</b>{expanded?<Minus className="accent" size={25} aria-hidden="true"/>:<Plus className="accent" size={25} aria-hidden="true"/>}</button></h3><div id={'service-'+i} className="details" role="region" aria-labelledby={'service-control-'+i} hidden={!expanded}><p>{body}</p></div></article>})}</div>
        </section>
        <section className="section" id="method" aria-labelledby="method-title"><span className="mono accent">02 / Come lavoriamo</span><div className="section-head"><h2 id="method-title" tabIndex={-1}>Prima il problema.<br/>Poi la soluzione.</h2><p>Ogni incarico parte da un confronto sulle esigenze. Perimetro, consegne, condizioni e criteri di verifica vengono concordati prima di iniziare.</p></div>
          <ol className="method-steps">{steps.map(([title,body],i)=><li key={title}><span className="mono accent" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
          <h3 className="modes-heading">Tre modalità di collaborazione</h3><div className="method-modes">{modes.map(([title,body],i)=><article className="method-mode" key={title}><span className="mono muted">0{i+1} / Modalità</span><h4>{title}</h4><p>{body}</p></article>)}</div>
          <p className="method-note">Il preventivo dipende da tempo, complessità, dipendenze, rischi, costi esterni e continuità richiesta. Eventuali attività aggiuntive vengono valutate e concordate separatamente.</p>
        </section>
      </div>
      <section className="manifesto" id="about" aria-labelledby="about-title"><div className="wrap"><span className="mono">03 / Approccio</span><h2 id="about-title">Competenza tecnica.<br/>Visione multidisciplinare.</h2><p>NOISE nasce dall’esperienza professionale del suo fondatore nello sviluppo e nell’integrazione di software, servizi backend, sistemi distribuiti e applicazioni di intelligenza artificiale in contesti enterprise. A questa base si affiancano assistenza tecnica, ricerca computazionale e sperimentazione su prodotti digitali.</p><div className="creative" id="creative"><h3>La creatività amplifica il <mark>metodo.</mark></h3><p>La tecnologia è la base, non il limite. Design, comunicazione, musica e cultura possono entrare nel progetto quando sono funzionali all’obiettivo e le competenze necessarie sono disponibili.</p></div><Asterisk className="burst" aria-hidden="true" size={300}/></div></section>
      <section className="contact" id="contact" aria-labelledby="contact-title"><div className="wrap"><div><span className="mono">04 / Contatti</span><h2 id="contact-title">PARLIAMO DEL TUO PROGETTO.</h2></div><div className="contact-detail"><p>Hai un’esigenza tecnica, un problema da risolvere o un progetto da sviluppare? Scrivi indicando obiettivo, contesto e, se utile, le tempistiche. Definiremo il prossimo passo in base all’esigenza e alla disponibilità.</p><a className="button" href={mailto}>Scrivimi <ArrowUpRight size={18} aria-hidden="true"/></a><p className="contact-address">{email}</p><p className="contact-note">Il pulsante apre il programma di posta; non invia automaticamente alcun messaggio. Non inviare password, credenziali o dati sensibili.</p></div></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home" aria-label="NOISE home">noise<span className="accent">.</span></a><span className="mono muted">Metodo e competenza.<br/>Creatività complementare.</span><span className="mono accent">Make it matter. ✳</span></footer>
  </>;
}
