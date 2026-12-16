# NOISE — Metodo. Tecnica. Impatto.

Sito informativo: consulenza, sviluppo software, integrazioni e assistenza informatica. Pagina unica con prisma statico SVG, servizi, metodo, approccio e contatto e-mail diretto.

## Sviluppo

React, TypeScript, Vite, SVG e lucide-react; CSS nativo. Il codice storico del visual 3D e le sue dipendenze restano nel repository, ma non vengono importati dalla pagina. Usare Node.js 22 (almeno 22.12) e npm compatibile; registrare le versioni nel collaudo.

```sh
git clone https://github.com/Zakarin1998/sound-of-silence.git
cd sound-of-silence
npm ci
npm run dev
npm run build
npm run preview
```

La build TypeScript/Vite genera `dist/`. Il contatto usa mailto, non invia messaggi dal sito. Il visual della hero è un SVG statico, indipendente da WebGL e dalla preferenza di movimento ridotto. Nessuna animazione o controllo di riproduzione.

## Contenuti e rilascio

Nessun listino o portfolio pubblico. Non inserire referenze, materiale riservato, credenziali o fonti interne nel repository, neppure in contenuti non renderizzati. I riferimenti a esperienze passate si gestiscono separatamente su richiesta e con le autorizzazioni necessarie.

Lavorare su branch dedicato; verificare build, responsive, tastiera, contatto, composizione statica e contenuti prima della revisione. Nessun merge o rilascio in produzione senza approvazione. Vedere ROADMAP.md.
