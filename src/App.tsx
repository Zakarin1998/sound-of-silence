import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Plus, Minus, Asterisk } from 'lucide-react';
import Prism from './Prism';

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
  ['Analisi', 'Quando il problema non è ancora chiaro, concordiamo un’analisi a compenso fisso, con obiettivi e limiti definiti.'],
  ['Progetto', 'Per un risultato definito, il preventivo specifica attività, consegne, dipendenze, tempi e criteri di verifica.'],
  ['Continuità', 'Per esigenze ricorrenti, interventi, pacchetti di ore o canoni possono essere concordati in base alla capacità e alle attività incluse.'],
] as const;
const email = 'alex.brillante.1998@gmail.com';
const mailto = 'mailto:' + email + '?subject=' + encodeURIComponent('NOISE - Richiesta di contatto');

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
  const [open, setOpen] = useState<number | null>(0);
  useLegacyMethodAnchor();
  return <>
    <a className="skip" href="#main">Vai al contenuto</a>
    <header className="site-header"><nav className="nav wrap" aria-label="Navigazione principale">
      <a className="logo" href="#home" aria-label="NOISE home">noise<span className="accent">.</span></a>
      <div className="navlinks"><a href="#services">Servizi</a><a href="#method">Come lavoriamo</a><a href="#about">Approccio</a><a href="#contact">Contatti</a></div>
    </nav></header>
    <main id="main" tabIndex={-1}>
      <section className="hero wrap" id="home" aria-labelledby="hero-title">
        <div className="hero-top"><span className="mono">Consulenza / software / assistenza</span></div>
        <h1 id="hero-title"><span>METODO.</span><span className="outline-word">TECNICA.</span><span>IMPATTO<span className="hero-dot">.</span></span></h1>
        <div className="hero-copy">
          <p className="hero-promise">Ti aiuto a capire perché un sito o un’app non funziona, a integrare strumenti che non si parlano o a sviluppare quello che ti manca.</p>
          <p className="hero-support">Consulenza, sviluppo software e assistenza informatica.</p>
        </div>
        <div className="hero-art"><Prism/></div>
        <div className="hero-bottom"><a className="text-link" href="#services">Scopri i servizi <ArrowDownRight size={18} aria-hidden="true"/></a></div>
      </section>
      <div className="wrap">
        <section className="section" id="services" aria-labelledby="services-title"><span className="mono accent">01 / Competenze</span><div className="section-head"><h2 id="services-title">Tecnologia.<br/>E non solo.</h2><p>Ogni esigenza richiede una soluzione adeguata al contesto. NOISE parte dall’analisi e integra competenze specialistiche quando utili al risultato.</p></div>
          <div className="service-list">{services.map(([title,body],i)=>{const expanded=open===i;return <article className="service" key={title}><h3><button type="button" id={'service-control-'+i} aria-expanded={expanded} aria-controls={'service-'+i} onClick={()=>setOpen(expanded?null:i)}><span className="mono muted" aria-hidden="true">0{i+1}</span><b>{title}</b>{expanded?<Minus className="accent" size={25} aria-hidden="true"/>:<Plus className="accent" size={25} aria-hidden="true"/>}</button></h3><div id={'service-'+i} className="details" role="region" aria-labelledby={'service-control-'+i} hidden={!expanded}><p>{body}</p></div></article>})}</div>
        </section>
        <section className="section" id="method" aria-labelledby="method-title"><span className="mono accent">02 / Come lavoriamo</span><div className="section-head"><h2 id="method-title" tabIndex={-1}>Prima il problema.<br/>Poi la soluzione.</h2><p>Ogni incarico parte da un confronto sulle esigenze. Perimetro, consegne, condizioni e criteri di verifica vengono concordati prima di iniziare.</p></div>
          <ol className="method-steps">{steps.map(([title,body],i)=><li key={title}><span className="mono accent" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
          <h3 className="modes-heading">Tre modalità di collaborazione</h3><div className="method-modes">{modes.map(([title,body],i)=><article className="method-mode" key={title}><span className="mono muted">0{i+1} / Modalità</span><h4>{title}</h4><p>{body}</p>{i === 0 && <div className="analysis-delivery"><h5>Cosa ricevi</h5><ul><li>Riepilogo delle verifiche effettuate</li><li>Problemi individuati e relative priorità</li><li>Possibili soluzioni e prossimi passi</li></ul><p>Il riepilogo rimane a tua disposizione, anche se decidi di non proseguire con NOISE.</p></div>}</article>)}</div>
          <p className="method-note">Il preventivo dipende da tempo, complessità, dipendenze, rischi, costi esterni e continuità richiesta. Eventuali attività aggiuntive vengono valutate e concordate separatamente.</p>
        </section>
      </div>
      <section className="manifesto" id="about" aria-labelledby="about-title"><div className="wrap"><span className="mono">03 / Approccio</span><h2 id="about-title">Competenza tecnica.<br/>Visione multidisciplinare.</h2><p>NOISE nasce dall’esperienza professionale del suo fondatore nello sviluppo e nell’integrazione di software, servizi backend, sistemi distribuiti e applicazioni di intelligenza artificiale in contesti enterprise. A questa base si affiancano assistenza tecnica, ricerca computazionale e sperimentazione su prodotti digitali.</p><div className="creative" id="creative"><h3>La creatività amplifica il <mark>metodo.</mark></h3><p>La tecnologia è la base, non il limite. Design, comunicazione, musica e cultura possono entrare nel progetto quando sono funzionali all’obiettivo e le competenze necessarie sono disponibili.</p></div><Asterisk className="burst" aria-hidden="true" size={300}/></div></section>
      <section className="contact" id="contact" aria-labelledby="contact-title"><div className="wrap"><div><span className="mono">04 / Contatti</span><h2 id="contact-title">PARLIAMO DEL TUO PROGETTO.</h2></div><div className="contact-detail"><p>Hai un’esigenza tecnica, un problema da risolvere o un progetto da sviluppare? Scrivi indicando obiettivo, contesto e, se utile, le tempistiche. Definiremo il prossimo passo in base all’esigenza e alla disponibilità.</p><a className="button" href={mailto}>Scrivimi <ArrowUpRight size={18} aria-hidden="true"/></a><p className="contact-address">{email}</p><p className="contact-note">Il pulsante apre il programma di posta; non invia automaticamente alcun messaggio. Non inviare password, credenziali o dati sensibili.</p></div></div></section>
    </main>
    <footer className="footer wrap"><a className="logo" href="#home" aria-label="NOISE home">noise<span className="accent">.</span></a><span className="mono muted">Metodo e competenza.<br/>Creatività complementare.</span><span className="mono accent">Make it matter. ✳</span></footer>
  </>;
}
