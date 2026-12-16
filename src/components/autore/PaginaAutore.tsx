import type { CSSProperties } from "react";
import ModuloAutore from "./ModuloAutore";
import "./modulo-autore.css";

interface Sezione {
  titolo: string;
  testo?: string[];
  elenco?: string[];
  /** true: l'elenco è una sequenza di passaggi. */
  passaggi?: boolean;
}

/** Candidature degli autori: i testi sono di questa testata, il modulo arriva al CRM. */
export const DESCRIZIONE = "Prodotti, marchi e tecnologie per costruire: Il Media Edile accoglie nuovi autori indipendenti. Invia la candidatura e la tua idea di articolo.";

const INTRO = "Il Media Edile confronta prodotti e produttori dell’edilizia. Cerchiamo autori indipendenti che quei materiali li abbiano usati, provati o studiati.";

const PRIMA: Sezione[] = [
  {
    titolo: "Chi può proporsi",
    testo: [
      "Architetti, geometri, applicatori, rivenditori, tecnici di laboratorio, giornalisti. L’unico requisito che non si tratta è l’indipendenza: chi scrive una classifica o un confronto non può essere pagato da uno dei marchi confrontati."
    ]
  },
  {
    titolo: "Gli spazi disponibili",
    elenco: [
      "Confronti tra prodotti della stessa categoria",
      "Schede di materiali e sistemi costruttivi",
      "Novità dei produttori lette con occhio critico",
      "Prove sul campo e durata nel tempo",
      "Software e attrezzature per il cantiere"
    ]
  }
];

const DOPO: Sezione[] = [
  {
    titolo: "Indipendenza prima di tutto",
    testo: [
      "Ti chiediamo di dichiarare i rapporti con le aziende del settore. Averne non ti esclude: ci serve per scegliere con te un tema su cui tu sia libero. Le proposte commerciali seguono un’altra strada, quella della pagina Contatti."
    ],
    elenco: [
      "Dati tecnici presi da schede, certificati o misure tue",
      "Criteri di confronto dichiarati nell’articolo",
      "Contenuto originale, immagini con diritti liberi o tue"
    ]
  },
  {
    titolo: "Tempi e modi",
    testo: [
      "Ogni proposta viene letta. Quando c’è spazio per pubblicarla ti scriviamo, concordiamo l’impostazione e ti seguiamo fino all’uscita. In pagina compaiono il tuo nome e la tua professione.",
      "Candidarsi non garantisce la pubblicazione e non crea un rapporto di lavoro. Se c’è un compenso, lo si mette per iscritto prima."
    ]
  }
];

function Sezioni({ voci }: { voci: Sezione[] }) {
  return voci.map(({ titolo, testo, elenco, passaggi }) => {
    const Elenco = passaggi ? "ol" : "ul";
    return (
      <section key={titolo}>
        <h2 className="font-headline font-extrabold">{titolo}</h2>
        {testo?.map((t) => <p key={t}>{t}</p>)}
        {elenco && <Elenco>{elenco.map((v) => <li key={v}>{v}</li>)}</Elenco>}
      </section>
    );
  });
}

export default function PaginaAutore() {
  return (
    <div className="da" style={{ "--ma-colore": "#0b7a3b" } as CSSProperties}>
      <p className="da-intro">{INTRO}</p>
      <a className="da-salta" href="#candidatura">Vai al modulo</a>
      <Sezioni voci={PRIMA} />
      <h2 className="font-headline font-extrabold">Invia la candidatura</h2>
      <ModuloAutore
        formId="a15e00b9-5a01-4b22-85de-38f8a6eaf509"
        argomenti={["Confronti tra prodotti","Materiali e sistemi","Produttori e novità","Prove sul campo","Software e attrezzature"]}
        esempio="Es. Cinque colle per grandi formati messe alla prova: tempi aperti, resa reale al metro quadro e differenze dalla scheda tecnica."
        privacyHref="/privacy"
        colore="#0b7a3b"
      />
      <Sezioni voci={DOPO} />
    </div>
  );
}
