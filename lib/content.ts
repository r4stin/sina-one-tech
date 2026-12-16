import type { ErrorKey, Topic } from "@/lib/contact-schema"

export type Locale = "en" | "it"
export const isLocale = (value: string): value is Locale => value === "en" || value === "it"

export const sectionIds = ["home", "products", "about", "contact"] as const
export type SectionId = (typeof sectionIds)[number]

/** A product that is a "stop" on the line (KORE, the live one, has its own block). */
export interface Stop {
  id: string
  name: string
  category: string
  description: string
}

// All copy is based on otech.one (Dec 2026), rewritten. `en` is the source of truth.
const en = {
  nav: {
    skip: "Skip to content",
    sections: { home: "Home", products: "Products", about: "About us", contact: "Contact" } satisfies Record<SectionId, string>,
    cta: "Book a demo",
    menu: "Open menu",
    close: "Close menu",
    here: "you are here",
    main: "Main",
    where: "Where you are",
    language: "Language",
    darkTheme: "Dark theme",
  },
  hero: {
    kicker: "Software, AI and automation, made to measure in Milan.",
    mess: "It's a mess?",
    answer: "It was.",
    text: "We build software, AI and automation that make complicated work simple. Made to measure for your industry, starting with Italian consumer credit, and ready in weeks rather than months.",
    cta: "Book a demo",
    secondary: "See our four products",
    kore: "KORE, our platform for consumer-credit agents and brokers, is already live.",
    visitKore: "Visit KORE",
  },
  products: {
    title: "Four products, one line",
    text: "Each one does a single job. Start with the one you need.",
    kore: {
      live: "Live now in Italian consumer credit",
      tagline: "You don't need to be born fintech. You just need KORE.",
      description: "A plug-and-play set of digital engines for agents and credit brokers. It manages the entire journey of a loan request.",
      demo: "Book a KORE demo",
      visit: "Visit KORE",
    },
    stops: [
      { id: "argo", name: "ARGO", category: "Documents", description: "The engine of our ecosystem that takes care of documents." },
      { id: "all-message", name: "ALL MESSAGE", category: "Conversations", description: "The engine of our ecosystem that brings conversations together." },
      { id: "milo", name: "MILO", category: "AI agent", description: "The AI agent of our ecosystem, working alongside your team." },
    ] satisfies Stop[] as Stop[],
    ask: "Ask about",
    next: "Next stop: who we are",
  },
  about: {
    title: "Young, curious, and all in.",
    text: "We're a young startup based in Milan. Before writing a single line of code we listen, ask questions and take the time to understand how your business really works. Then we build exactly that.",
    values: [
      { title: "We listen first", text: "Every project starts with questions, not with a template." },
      { title: "Tailor-made", text: "Same engine, a different suit: made to measure for credit, and through our Tailor Lab, for your sector." },
      { title: "Fast by design", text: "What takes months elsewhere takes a few weeks here." },
    ],
    address: "Via Gustavo Fara 35, 20124 Milan, Italy",
    next: "Next stop: let's talk",
  },
  contact: {
    title: "Tell us what you need.",
    text: "A demo, a partnership or a question about our products: fill in one short form and we'll get back to you.",
    direct: "Prefer email?",
    emails: [
      { label: "Sales & general", email: "sales@otech.one" },
      { label: "Partnerships", email: "partnerships@otech.one" },
      { label: "Press", email: "press@otech.one" },
    ],
    fields: {
      name: "Your name",
      namePlaceholder: "e.g. Maria Rossi",
      email: "Email",
      emailPlaceholder: "name@company.com",
      company: "Company",
      companyPlaceholder: "Company name",
      optional: "optional",
      topic: "What is it about?",
      message: "Your message",
      messagePlaceholder: "Tell us a little about your project…",
      privacyBefore: "I have read the",
      privacyLink: "privacy policy",
      privacyAfter: "and agree to be contacted about my request.",
    },
    topics: { demo: "A demo", partnership: "A partnership", question: "A question" } satisfies Record<Topic, string>,
    errors: {
      required: "This field is required.",
      email: "Enter a valid email, like name@company.com.",
      tooLong: "That's too long. Please shorten it.",
      messageShort: "Please write at least 10 characters.",
      messageLong: "Please keep it under 2,000 characters.",
      privacy: "Please tick the box so we can reply to you.",
    } satisfies Record<ErrorKey, string>,
    fixFields: "Please check the highlighted fields.",
    submit: "Send message",
    sending: "Sending…",
    serverError: "Something went wrong on our side and your message was not sent. Please try again.",
    success: {
      title: "Message sent. Thank you!",
      before: "We've received your request and will reply to",
      after: "as soon as possible.",
      again: "Send another message",
      top: "Back to the top",
      received: "What we received",
    },
  },
  consent: {
    title: "Cookies: your choice",
    text: "We store your language and this choice in your browser. With your OK we'd also load analytics to see how the site is used. Nothing is loaded until you decide.",
    accept: "Accept analytics",
    refuse: "Refuse",
    policy: "Read the cookie policy",
  },
  footer: {
    tagline: "Software, AI and automation, tailored to your industry.",
    privacy: "Privacy & cookies",
    cookies: "Cookie preferences",
    rights: "© 2026 ONE Tech. All rights reserved.",
  },
  privacy: {
    back: "Back to home",
    title: "Privacy & cookie policy",
    updated: "Last updated: December 2026",
    sections: [
      {
        title: "Who we are",
        body: [
          "The data controller is [Company legal name], Via Gustavo Fara 35, 20124 Milan, Italy, VAT no. [VAT number]. For any privacy request, write to [privacy contact email].",
        ],
      },
      {
        title: "What we collect",
        body: ["Only what you type in the contact form (name, email, company if given, topic and message) and the language you were using."],
      },
      {
        title: "Why, and on what basis",
        body: [
          "Only to answer your request. The legal basis is your own request (steps taken before a possible contract, art. 6(1)(b) GDPR). We don't use your data for marketing and we never sell it.",
        ],
      },
      {
        title: "How long we keep it",
        body: ["For as long as needed to handle your request, and in any case no longer than [retention period]."],
      },
      {
        title: "Your rights",
        body: [
          "You can ask to access, correct or delete your data, and to restrict or object to its use. You can also lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali).",
        ],
      },
      {
        title: "Cookies and local storage",
        body: [
          "Technical (always on): if you pick a language with IT / EN, a “locale” cookie remembers it for a year, so pages open in that language. Your browser's local storage remembers your cookie choice. Neither tracks you, so they need no consent.",
          "Analytics (only with your consent): if you click “Accept analytics”, we load an analytics script. If you refuse, it is never loaded.",
          "You can change your mind at any time with “Cookie preferences” at the bottom of every page.",
          "Note: on this demo site the analytics script is a placeholder that only writes a line in the browser console.",
        ],
      },
    ],
  },
}

export type Dictionary = typeof en

const it: Dictionary = {
  nav: {
    skip: "Vai al contenuto",
    sections: { home: "Home", products: "Prodotti", about: "Chi siamo", contact: "Contatti" },
    cta: "Prenota una demo",
    menu: "Apri il menu",
    close: "Chiudi il menu",
    here: "sei qui",
    main: "Principale",
    where: "Dove sei",
    language: "Lingua",
    darkTheme: "Tema scuro",
  },
  hero: {
    kicker: "Software, AI e automazioni su misura, da Milano.",
    mess: "È un casino?",
    answer: "Lo era.",
    text: "Costruiamo software, AI e automazioni che rendono semplice il lavoro complicato. Su misura per il tuo settore, a partire dal credito al consumo italiano, e pronti in poche settimane invece che in mesi.",
    cta: "Prenota una demo",
    secondary: "Scopri i nostri quattro prodotti",
    kore: "KORE, la nostra piattaforma per agenti e mediatori del credito al consumo, è già operativa.",
    visitKore: "Scopri KORE",
  },
  products: {
    title: "Quattro prodotti, una linea",
    text: "Ognuno fa una cosa sola. Parti da quello che ti serve.",
    kore: {
      live: "Già operativo nel credito al consumo",
      tagline: "Non serve nascere fintech. Basta KORE.",
      description: "Un ecosistema plug and play di motori digitali per agenti e mediatori creditizi. Gestisce l'intero percorso della richiesta di prestito.",
      demo: "Prenota una demo di KORE",
      visit: "Scopri KORE",
    },
    stops: [
      { id: "argo", name: "ARGO", category: "Documenti", description: "Il motore del nostro ecosistema che si occupa dei documenti." },
      { id: "all-message", name: "ALL MESSAGE", category: "Conversazioni", description: "Il motore del nostro ecosistema che riunisce le conversazioni." },
      { id: "milo", name: "MILO", category: "Agente AI", description: "L'agente AI del nostro ecosistema, al fianco del tuo team." },
    ],
    ask: "Chiedi di",
    next: "Prossima fermata: chi siamo",
  },
  about: {
    title: "Giovani, curiosi. E ci mettiamo tutti noi stessi.",
    text: "Siamo una giovane startup con sede a Milano. Prima di scrivere una riga di codice ascoltiamo, facciamo domande e ci prendiamo il tempo di capire come funziona davvero il tuo lavoro. Poi costruiamo esattamente quello.",
    values: [
      { title: "Prima ascoltiamo", text: "Ogni progetto parte da domande, non da un modello già pronto." },
      { title: "Su misura", text: "Lo stesso motore, un abito diverso: su misura per il credito e, con il nostro Tailor Lab, per il tuo settore." },
      { title: "Veloci per scelta", text: "Quello che altrove richiede mesi, qui prende poche settimane." },
    ],
    address: "Via Gustavo Fara 35, 20124 Milano",
    next: "Prossima fermata: parliamone",
  },
  contact: {
    title: "Raccontaci cosa ti serve.",
    text: "Una demo, una partnership o una domanda sui prodotti: compila un breve modulo e ti risponderemo.",
    direct: "Preferisci l'email?",
    emails: [
      { label: "Commerciale e informazioni", email: "sales@otech.one" },
      { label: "Partnership", email: "partnerships@otech.one" },
      { label: "Stampa", email: "press@otech.one" },
    ],
    fields: {
      name: "Il tuo nome",
      namePlaceholder: "es. Maria Rossi",
      email: "Email",
      emailPlaceholder: "nome@azienda.it",
      company: "Azienda",
      companyPlaceholder: "Nome dell'azienda",
      optional: "facoltativo",
      topic: "Di cosa si tratta?",
      message: "Il tuo messaggio",
      messagePlaceholder: "Raccontaci qualcosa del tuo progetto…",
      privacyBefore: "Ho letto la",
      privacyLink: "privacy policy",
      privacyAfter: "e accetto di essere ricontattato per la mia richiesta.",
    },
    topics: { demo: "Una demo", partnership: "Una partnership", question: "Una domanda" },
    errors: {
      required: "Questo campo è obbligatorio.",
      email: "Inserisci un'email valida, ad esempio nome@azienda.it.",
      tooLong: "È troppo lungo, accorcialo un po'.",
      messageShort: "Scrivi almeno 10 caratteri.",
      messageLong: "Resta sotto i 2.000 caratteri.",
      privacy: "Spunta la casella così possiamo risponderti.",
    },
    fixFields: "Controlla i campi evidenziati.",
    submit: "Invia messaggio",
    sending: "Invio in corso…",
    serverError: "Qualcosa è andato storto da parte nostra e il messaggio non è stato inviato. Riprova.",
    success: {
      title: "Messaggio inviato. Grazie!",
      before: "Abbiamo ricevuto la tua richiesta e risponderemo a",
      after: "il prima possibile.",
      again: "Invia un altro messaggio",
      top: "Torna all'inizio",
      received: "Cosa abbiamo ricevuto",
    },
  },
  consent: {
    title: "Cookie: scegli tu",
    text: "Salviamo nel tuo browser la lingua e questa scelta. Con il tuo consenso caricheremmo anche strumenti di analisi per capire come viene usato il sito. Niente viene caricato finché non decidi.",
    accept: "Accetta analisi",
    refuse: "Rifiuta",
    policy: "Leggi la cookie policy",
  },
  footer: {
    tagline: "Software, AI e automazioni su misura per il tuo settore.",
    privacy: "Privacy e cookie",
    cookies: "Preferenze cookie",
    rights: "© 2026 ONE Tech. Tutti i diritti riservati.",
  },
  privacy: {
    back: "Torna alla home",
    title: "Informativa privacy e cookie",
    updated: "Ultimo aggiornamento: dicembre 2026",
    sections: [
      {
        title: "Chi siamo",
        body: [
          "Il titolare del trattamento è [Ragione sociale], Via Gustavo Fara 35, 20124 Milano, P.IVA [Partita IVA]. Per qualsiasi richiesta sulla privacy scrivi a [email privacy].",
        ],
      },
      {
        title: "Quali dati raccogliamo",
        body: ["Solo quello che scrivi nel modulo di contatto (nome, email, azienda se indicata, argomento e messaggio) e la lingua che stavi usando."],
      },
      {
        title: "Perché e su quale base",
        body: [
          "Solo per rispondere alla tua richiesta. La base giuridica è la tua stessa richiesta (misure precontrattuali, art. 6(1)(b) GDPR). Non usiamo i tuoi dati per marketing e non li vendiamo mai.",
        ],
      },
      {
        title: "Per quanto tempo",
        body: ["Per il tempo necessario a gestire la tua richiesta e comunque non oltre [periodo di conservazione]."],
      },
      {
        title: "I tuoi diritti",
        body: [
          "Puoi chiedere di accedere ai tuoi dati, correggerli o cancellarli, e di limitarne o opporti al trattamento. Puoi anche presentare reclamo al Garante per la protezione dei dati personali.",
        ],
      },
      {
        title: "Cookie e archiviazione locale",
        body: [
          "Tecnici (sempre attivi): se scegli una lingua con IT / EN, un cookie “locale” la ricorda per un anno, così le pagine si aprono in quella lingua. L'archiviazione locale del browser ricorda la tua scelta sui cookie. Nessuno dei due ti traccia, quindi non serve il consenso.",
          "Analisi (solo con il tuo consenso): se clicchi “Accetta analisi”, carichiamo uno script di analisi. Se rifiuti, non viene mai caricato.",
          "Puoi cambiare idea in qualsiasi momento con “Preferenze cookie” in fondo a ogni pagina.",
          "Nota: in questo sito dimostrativo lo script di analisi è un segnaposto che scrive solo una riga nella console del browser.",
        ],
      },
    ],
  },
}

export const content: Record<Locale, Dictionary> = { en, it }
