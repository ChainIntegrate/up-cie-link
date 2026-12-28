// Static texts, Italian and English. Every string is written here; none comes from outside.
// Strings used with { html } may contain markup and must stay static. Elements with class "outside-app" are about other
// programs (UP Wallet, WalletConnect, ...) and are left out inside the ChainIntegrate Account app.
import { storage } from "./dom.js";

const PRIVACY_DATE_IT = "27 dicembre 2026";
const PRIVACY_DATE_EN = "27 December 2026";
const CONTACTS_IT = `e-mail <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>, <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a> oppure una segnalazione su <a href="https://github.com/ChainIntegrate/up-cie-link/issues" target="_blank" rel="noopener">GitHub</a>`;
const CONTACTS_EN = `e-mail <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>, <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a> or an issue on <a href="https://github.com/ChainIntegrate/up-cie-link/issues" target="_blank" rel="noopener">GitHub</a>`;

// LUKSO wordmark (file provided by the owner), coloured like the footer text
const LUKSO_LOGO = `<a class="lukso" href="https://lukso.network" target="_blank" rel="noopener"><svg class="lukso-logo" viewBox="0 0 72 16" role="img" aria-label="LUKSO" xmlns="http://www.w3.org/2000/svg"><path d="M22.5331 2.75397H20.4375V11.6559C20.4375 13.1338 21.0588 13.7496 22.3161 13.7496H28.1985V11.9466H23.322C22.7155 11.9466 22.5331 11.7594 22.5331 11.1781V2.75397ZM34.5346 14.0009C31.6944 14.0009 29.9884 12.4934 29.9884 9.53265V2.75397H32.0692V9.40949C32.0692 11.0106 32.582 12.183 34.5346 12.183C36.4871 12.183 36.9999 11.0894 36.9999 9.39471V2.73919H39.0807V9.51787C39.0807 12.4441 37.3747 14.0009 34.5346 14.0009ZM49.958 13.7545V11.9367H54.2724C55.515 11.9367 56.1511 11.6116 56.1511 10.7495C56.1511 9.98095 55.653 9.73463 54.302 9.36515L53.0151 9.01045C50.6089 8.35032 49.8052 7.57687 49.8052 5.75904C49.8052 3.94121 50.8899 2.73919 53.5131 2.73919H57.438V4.58658H53.4835C52.379 4.58658 51.8416 4.83289 51.8416 5.6211C51.8416 6.36006 52.3396 6.71476 53.6117 7.0399L54.9479 7.37982C57.1816 7.95128 58.2368 8.74936 58.2368 10.5376C58.2368 12.6018 57.0879 13.7545 53.8928 13.7545H49.958ZM69.0894 8.25672C69.0894 6.01029 67.7088 4.34518 65.5984 4.34518C63.488 4.34518 62.1518 5.98073 62.1518 8.25672C62.1518 10.5327 63.5768 12.183 65.5984 12.183C67.7236 12.183 69.0894 10.4884 69.0894 8.25672ZM59.9823 8.27149C59.9823 5.06935 62.2307 2.52734 65.5836 2.52734C68.9365 2.52734 71.2639 4.93142 71.2639 8.27149C71.2639 11.6116 68.8774 13.9713 65.6033 13.9713C62.0976 13.9713 59.9872 11.5377 59.9872 8.27149H59.9823ZM42.5273 9.31588L45.831 13.7496H48.3457L44.3419 8.46855C44.1249 8.17789 44.0312 7.96113 44.0312 7.74437C44.0312 7.52761 44.1742 7.33057 44.4355 7.03499L48.2717 2.73919H45.7422L42.483 6.4044C41.985 6.97093 41.7532 7.37489 41.7532 7.75915C41.7532 8.25179 42.0343 8.65082 42.5273 9.31588Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.4512 5.40475C14.4512 4.76944 14.1123 4.1824 13.5621 3.86474L8.60693 1.00386C8.05674 0.686212 7.37887 0.686212 6.82868 1.00386L1.8735 3.86474C1.32331 4.18239 0.984375 4.76944 0.984375 5.40475L0.984375 11.1265C0.984375 11.7618 1.32331 12.3489 1.8735 12.6665L6.82868 15.5274C7.37888 15.845 8.05674 15.845 8.60693 15.5274L13.5621 12.6665C14.1123 12.3489 14.4512 11.7618 14.4512 11.1265V5.40475ZM6.20586 4.70898C5.87035 4.70898 5.56033 4.88798 5.39258 5.17853L3.88174 7.79538C3.71399 8.08594 3.71399 8.44392 3.88174 8.73448L5.39258 11.3513C5.56033 11.6419 5.87035 11.8209 6.20586 11.8209H9.22754C9.56304 11.8209 9.87306 11.6419 10.0408 11.3513L11.5517 8.73448C11.7194 8.44392 11.7194 8.08594 11.5517 7.79538L10.0408 5.17853C9.87306 4.88798 9.56304 4.70898 9.22754 4.70898H6.20586Z" fill="currentColor"/></svg></a>`;

const T = {
  it: {
    title: "UP CIE Link — ChainIntegrate",
    langButton: "English",
    themeToLight: "Tema chiaro",
    themeToDark: "Tema scuro",
    navHome: "Home",
    navLink: "Collega",
    navVerify: "Verifica",
    navMine: "Il mio bollino",
    footer: `Servizio sperimentale di <a href="https://www.linkedin.com/company/chainintegrate" target="_blank" rel="noopener">ChainIntegrate</a> · <a href="/guida" data-link>Guida</a> · <a href="/privacy" data-link>Privacy</a> · <a href="/note-legali" data-link>Note legali</a> · <a href="https://github.com/ChainIntegrate/up-cie-link" target="_blank" rel="noopener">Codice sorgente</a> · Assistenza: <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a>, <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>`,
    // not shown inside the ChainIntegrate Account app, like the page it links to
    footerTech: `Costruito su ${LUKSO_LOGO} · <a href="/dettagli-tecnici" data-link>Dettagli tecnici</a>`,
    footerNote: "Non è un servizio pubblico e non è collegato al Ministero dell'Interno.",
    testnetBanner: "Rete di prova: i bollini emessi qui servono solo per i test.",
    loading: "Caricamento…",
    configError: "Il servizio non risponde. Riprova tra qualche minuto.",

    // home
    homeTitle: "Collega il tuo profilo alla tua Carta d'Identità Elettronica",
    homeLead: "Firmi una dichiarazione con il profilo e con la Carta d'Identità Elettronica (CIE). Se le firme sono valide, il tuo profilo riceve un bollino che non si può cedere ad altri. Il bollino è pubblico e non contiene nome, codice fiscale o dati della carta.",
    homeStart: "Collega il profilo",
    homeVerify: "Verifica un profilo",
    howTitle: "Come funziona",
    how: `<ol>
      <li>Colleghi il profilo (con ChainIntegrate Account<span class="outside-app"> o un altro programma compatibile</span>) e il profilo firma una dichiarazione che contiene il suo indirizzo.</li>
      <li>Firmi la stessa dichiarazione con la CIE (CieSign, lettore e PIN); poi carichi qui il file firmato.</li>
      <li>Il servizio controlla firma, certificato e revoca della carta; se tutto è valido emette il bollino sul tuo profilo.</li>
    </ol>`,
    chainTitle: "Cosa resta nel registro pubblico",
    chain: `<p>Il bollino è scritto in un registro pubblico, che chiunque può leggere e che non si può cancellare. Ci resta scritto:</p><ul>
      <li>che quel profilo ha un bollino "CIE verificata", con data di verifica e scadenza (il primo giorno del mese in cui scade la carta: non la data esatta);</li>
      <li>se è il profilo principale della persona.</li>
    </ul>
    <p><strong>Non</strong> ci sono nome, codice fiscale o dati della carta.</p>`,
    needTitle: "Cosa ti serve",
    need: `<ul>
      <li>La CIE con il PIN e un lettore (NFC o USB) con <strong>CieSign</strong>.</li>
      <li>Il tuo profilo in <strong>ChainIntegrate Account</strong><span class="outside-app">, UP Browser, Universal Profiles o UP Wallet</span>.</li>
      <li>Circa 10 minuti: la dichiarazione vale 15 minuti.</li>
    </ul>
    <p><a href="/guida" data-link>Leggi la guida completa</a></p>`,
    rulesTitle: "Una persona, un profilo principale",
    rules: `<p>Ogni CIE può collegare <strong>un solo profilo principale</strong>. Puoi passare a un nuovo profilo: il bollino del vecchio viene invalidato. Profili aggiuntivi solo con un'eccezione approvata da ChainIntegrate.</p>
      <p>Il bollino scade all'inizio del mese in cui scade la carta e si invalida se il certificato della carta viene revocato. Puoi rinunciarvi quando vuoi.</p>`,

    // link flow
    linkTitle: "Collega il profilo alla CIE",
    stepConnect: "Profilo",
    stepMode: "Modalità",
    stepConsent: "Consenso",
    stepUpSign: "Firma profilo",
    stepCie: "Firma CIE",
    stepResult: "Esito",
    connectTitle: "1 · Collega il profilo",
    connectText: "Scegli l'app o l'estensione con cui accedi al tuo profilo.",
    connectExtension: "Estensione UP Browser",
    connectUpWallet: "UP Wallet",
    connectUpWalletPhone: "UP Wallet sul telefono",
    connectAccount: "ChainIntegrate Account",
    connectAccountText: "Collega il tuo ChainIntegrate Account: confermi ogni richiesta nell'app.",
    androidSoon: "La connessione con le app sul telefono (WalletConnect) non è attiva su questo server.",
    upWalletHint: "UP Wallet: inquadri un QR con l'app sul telefono. Se hai l'estensione su questo computer, aprila su questa pagina e premi \"Collega il sito della scheda attiva\": il pulsante userà quella.",
    upWalletHintHere: "UP Wallet si apre su questo computer e lì confermi ogni firma. Per usare l'app scegli \"UP Wallet sul telefono\" e inquadra il QR.",
    upWalletHintPhone: "UP Wallet si apre con un tocco e lì confermi ogni firma.",
    walletHelp: `Non hai ancora un profilo? <a href="/guida" data-link>Leggi la guida</a>.`,
    adminDesktopOnly: "La pagina admin si usa solo dal computer, con l'estensione UP Browser o UP Wallet.",
    adminUpWalletHint: "La pagina admin si usa solo dal computer, con l'estensione UP Browser o UP Wallet. Per usare UP Wallet apri l'estensione su questa pagina e premi \"Collega il sito della scheda attiva\": comparirà il suo pulsante.",
    viaWallet: "con {name}",
    connectLuksoApp: "App Universal Profiles",
    luksoAppHint: `App Universal Profiles: per iPhone e Android (<a href="https://apps.apple.com/app/id6702018631" target="_blank" rel="noopener">App Store</a>, <a href="https://play.google.com/store/apps/details?id=io.universaleverything.universalprofiles" target="_blank" rel="noopener">Play Store</a>). Si apre con un tocco da questo telefono e lì confermi ogni firma.`,
    lkTitle: "Collega l'app Universal Profiles",
    lkIntroPhone: "Tocca \"Apri l'app\": l'app Universal Profiles si apre con la richiesta di collegamento. Scegli il tuo profilo, approva e torna qui.",
    lkOpenApp: "Apri l'app",
    disconnect: "Disconnetti",
    cancel: "Annulla",
    wcTitle: "Collega UP Wallet",
    wcIntro: "Apri UP Wallet sul telefono, scegli la rete \"LUKSO\" e il tuo profilo, poi inquadra il QR con \"Scan QR\".",
    wcQrAlt: "QR per collegare UP Wallet",
    wcIntroPhone: "Tocca \"Apri UP Wallet\": l'app si apre con la richiesta di collegamento. Nell'app scegli la rete \"LUKSO\" e il tuo profilo, poi approva e torna qui.",
    wcQrOther: "Oppure inquadra questo QR con UP Wallet su un altro telefono.",
    wcOpenApp: "Apri UP Wallet",
    wcCopy: "Copia link",
    wcCopied: "Link copiato: incollalo in UP Wallet con \"Paste\".",
    wcPreparing: "Preparo il collegamento…",
    wcWaiting: "In attesa di UP Wallet…",
    wcPending: "Conferma la richiesta nell'app sul telefono.",
    wcPrivacy: "Il collegamento passa dai server di WalletConnect (Reown), che vedono i dati della sessione ma non il contenuto delle richieste, cifrate. Portions © 2025 Reown, Inc. All Rights Reserved.",
    next: "Avanti",
    back: "Indietro",
    connected: "Profilo collegato:",
    noExtension: `Estensione UP Browser non trovata. Installala dal <a href="https://chromewebstore.google.com/detail/universal-profiles/abpickdkkbnbcoepogfhkhennhfhehfn" target="_blank" rel="noopener">Chrome Web Store</a> e ricarica la pagina.`,
    modeTitle: "2 · Cosa vuoi fare",
    modeLink: "Primo collegamento",
    modeLinkText: "La CIE non è ancora collegata ad alcun profilo: questo diventa il tuo profilo principale. Vale anche per rinnovare il bollino dello stesso profilo.",
    modeMigrate: "Sposta il profilo principale",
    modeMigrateText: "La CIE è già collegata a un altro profilo: questo diventa il principale e il bollino del vecchio viene invalidato.",
    modeAdditional: "Profilo aggiuntivo",
    modeAdditionalText: "Collega questo profilo in più rispetto al principale. Serve un'eccezione: al primo tentativo ricevi un codice da inviare a ChainIntegrate.",
    consentTitle: "3 · Informativa e consenso",
    consentText: `Durante la verifica il servizio legge il certificato della tua CIE (nome, cognome, codice fiscale) solo in memoria. Conserva soltanto un'impronta del codice fiscale, calcolata con una chiave segreta, per garantire un solo profilo principale per persona. Dettagli nell'<a href="/privacy" data-link>informativa sulla privacy</a>.`,
    consentRead: "Ho letto l'informativa sulla privacy.",
    consentAgree: "Acconsento al trattamento dei dati della mia CIE per questa verifica e alla pubblicazione del bollino in un registro pubblico e permanente, da cui non si può cancellare.",
    createButton: "Prepara la dichiarazione",
    upSignTitle: "4 · Firma con il profilo",
    upSignText: "Qui sotto c'è la dichiarazione che firmeranno il profilo e la CIE. Nel testo il profilo è chiamato \"Universal Profile\". Controlla che l'indirizzo sia quello del tuo, poi firma.",
    upSignDeadline: "Tempo per la firma del profilo:",
    upSignButton: "Firma con il profilo",
    cieTitle: "5 · Firma con la CIE",
    cieSteps: `<ol>
      <li>Scarica il file della dichiarazione (non modificarlo e non aprirlo con un editor che lo salvi).</li>
      <li>Apri <strong>CieSign</strong>, scegli <em>Firma</em>, seleziona il file e il formato <strong>CAdES (.p7m)</strong>; appoggia la CIE e inserisci il PIN.</li>
      <li>Carica qui il file <strong>.p7m</strong> creato da CieSign.</li>
    </ol>`,
    cieDeadline: "Tempo rimasto:",
    downloadButton: "Scarica la dichiarazione",
    chooseFile: "File firmato (.p7m)",
    uploadButton: "Invia il file firmato",
    fileTooBig: "Il file è troppo grande: deve essere il .p7m della dichiarazione (pochi kB).",
    cadesDisabled: "La firma con CieSign non è attiva su questo servizio: servirà l'app Android (in arrivo).",
    waitTitle: "Verifica in corso",
    waitVerifying: "Controllo della firma e del certificato…",
    waitQueued: "In coda…",
    waitMinting: "Emissione del bollino…",
    doneTitle: "Fatto: il profilo ha il bollino",
    doneText: "Il bollino è scritto nel registro pubblico.",
    viewTx: "Vedi la registrazione",
    viewBadge: "Vedi il bollino",
    failTitle: "Collegamento non riuscito",
    expiredTitle: "Dichiarazione scaduta",
    expiredText: "Il tempo è finito. Ricomincia: serve una nuova dichiarazione.",
    restart: "Ricomincia",
    ticketTitle: "Codice della richiesta di eccezione",
    ticketText: `Invia questo codice a ChainIntegrate (<a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>). La richiesta ci arriva già in automatico, ma solo con la tua e-mail possiamo avvisarti quando è approvata; puoi anche spiegarci il motivo. Dopo l'approvazione, rifai il collegamento con la modalità "Profilo aggiuntivo".`,
    copy: "Copia",
    copied: "Copiato",

    // verify
    verifyTitle: "Verifica il bollino di un profilo",
    verifyLead: "Chiunque può controllare lo stato del bollino di un profilo. I dati sono letti dal registro pubblico.",
    verifyPlaceholder: "Nome o indirizzo del profilo (0x…)",
    nameTooShort: "Scrivi almeno due lettere del nome, oppure l'indirizzo completo.",
    nameNone: "Nessun profilo trovato con questo nome. Controlla come è scritto, oppure usa l'indirizzo.",
    nameResultsTitle: "Scegli il profilo",
    nameWarning: "Chiunque può dare al proprio profilo qualsiasi nome, anche uguale a quello di un altro. Prima di fidarti controlla che l'indirizzo sia quello giusto.",
    verifyButton: "Verifica",
    invalidAddress: "Indirizzo non valido.",
    stateValid: "Bollino valido",
    stateExpired: "Bollino scaduto",
    stateNone: "Nessun bollino",
    stateInvalidated: "Bollino invalidato",
    stateRevoked: "Bollino revocato",
    stateNoneText: "Questo profilo non ha mai ricevuto il bollino.",
    stateInvalidatedText: "Il bollino non è più valido (rinuncia del titolare, passaggio a un altro profilo o certificato della carta revocato).",
    stateRevokedText: "Il bollino è stato revocato da ChainIntegrate.",
    stateStillVisible: "Il bollino resta visibile sul profilo come traccia storica: per sapere se è valido conta solo lo stato mostrato qui.",
    factUp: "Profilo",
    factPrimary: "Profilo principale",
    factVerifiedAt: "Verificato il",
    factExpiresAt: "Scade il",
    yes: "sì",
    no: "no",
    shareLink: "Link da condividere:",

    // mine
    mineTitle: "Il mio bollino",
    mineLead: "Collega il tuo profilo per vedere il bollino, rinnovarlo o rinunciarvi, e per scaricare o cancellare i tuoi dati.",
    renewButton: "Rinnova",
    linkButton: "Collega questo profilo",
    renounceTitle: "Rinuncia al bollino",
    renounceText: "Confermi con il profilo e il suo bollino viene invalidato. Non si annulla: per riaverlo dovrai rifare il collegamento con la CIE.",
    renounceCost: "La registrazione ha un piccolo costo, a carico del profilo.",
    renounceButton: "Rinuncia",
    renounceConfirm: "Confermi la rinuncia? Confermerai con il profilo.",
    renounceSent: "Rinuncia inviata. Lo stato si aggiorna appena è registrata.",
    dataTitle: "I tuoi dati",
    dataText: "Puoi scaricare una copia dei dati che conserviamo su di te, oppure cancellarli. In entrambi i casi firmi la richiesta con il profilo: solo chi lo controlla può farlo. Se questo profilo ha un bollino valido, la richiesta riguarda tutti i profili collegati alla tua CIE; se il suo bollino non è più valido (rinuncia, passaggio a un altro profilo, scadenza), riguarda solo questo profilo. Se non hai più nessun profilo con un bollino valido e vuoi i dati di tutti, scrivici: ti chiederemo di firmare la richiesta con la CIE.",
    dataExportButton: "Scarica i miei dati",
    dataEraseButton: "Cancella i miei dati",
    dataEraseConfirm: "Confermi la cancellazione? Se questo profilo ha un bollino valido, tutti i bollini collegati alla tua CIE verranno invalidati e i dati cancellati; altrimenti si cancellano solo i dati di questo profilo. Non si annulla. Firmerai la richiesta con il profilo.",
    dataDownload: "Scarica il file",
    dataExportReady: "Ecco i tuoi dati.",
    dataExportOne: "Ecco i dati di questo profilo. Il suo bollino non è più valido, quindi il file non contiene gli altri profili collegati alla tua CIE.",
    dataErasedOne: "Dati di questo profilo cancellati. Il suo bollino non era più valido, quindi gli altri profili collegati alla tua CIE non sono stati toccati.",
    dataErased: "Dati cancellati (profili: {n}). I bollini ancora validi vengono invalidati nel registro pubblico entro qualche minuto.",
    dataNone: "Non conserviamo dati collegati a questo profilo.",


    // admin (owner only)
    adminTitle: "Amministrazione",
    adminMainnetBanner: "rete principale: le transazioni sono reali e pubbliche.",
    adminTestnetBanner: "rete di prova.",
    adminLogin: "Accedi come owner",
    adminLoginText: "Solo la UP proprietaria del contratto (ChainIntegrate) può accedere. Firmerai un messaggio di accesso, valido 5 minuti; la sessione dura 30 minuti.",
    adminLogout: "Esci",
    adminStatus: "Stato del servizio",
    adminRefresh: "Aggiorna",
    adminNetwork: "Rete",
    adminContract: "Contratto",
    adminOwner: "Owner",
    adminAttester: "Attestatore on-chain",
    adminSigner: "Firmatario (processo separato)",
    adminSignerOk: "pronto",
    adminBalance: "Saldo attestatore",
    adminActive: "Bollini attivi (principali / aggiuntivi)",
    adminQueue: "Coda · conii in corso · invalidazioni",
    adminIndexer: "Indicizzatore",
    adminRevocation: "Ricontrollo revoche (controllati / revocati / OCSP giù / errori)",
    adminBackup: "Ultimo backup",
    adminMetadata: "Metadati del bollino",
    adminMetadataOk: "aggiornati",
    adminMetadataOld: "da aggiornare",
    adminSetMetadata: "Aggiorna i metadati",
    adminAuthorship: "Paternità",
    adminAuthorshipText: "Dichiara on-chain che la collezione dei bollini è di ChainIntegrate: la UP owner come creatore sul contratto (LSP4Creators) e il contratto tra gli asset emessi dalla UP (LSP12IssuedAssets). Wallet ed explorer lo mostrano.",
    adminCreator: "Creatore sul contratto (LSP4Creators)",
    adminIssued: "Asset emesso dalla UP owner (LSP12IssuedAssets)",
    adminAuthorshipSet: "Imposta",
    adminAuthorshipOk: "impostato",
    adminEmergency: "Emergenza",
    adminStop: "Ferma i conii",
    adminStopText: "Imposta l'attestatore a zero: nessun nuovo bollino finché non lo ripristini. Usalo se la chiave dell'attestatore o il server sono compromessi.",
    adminRestore: "Ripristina l'attestatore",
    adminRestoreText: "Rimette come attestatore la chiave configurata sul server: {address}. Prima di firmare confronta questo indirizzo, e quello mostrato dall'estensione UP, con quello che hai annotato fuori dal server quando hai creato la chiave: se il server era compromesso, la pagina potrebbe proporre un indirizzo diverso.",
    adminSuperseded: "Contratti sostituiti",
    adminSupersededText: "Contratti precedenti di questa rete: l'attestatore va messo a zero, così nessuno può più coniarvi bollini.",
    adminSupersededStopped: "attestatore a zero",
    adminSupersededUnknown: "stato non leggibile",
    adminStopped: "Conii fermati: l'attestatore on-chain è zero.",
    adminExceptions: "Richieste di eccezione",
    adminNoExceptions: "Nessuna richiesta aperta.",
    adminTicket: "Ticket",
    adminRequested: "Richiesta il",
    adminOnChainLimit: "Limite on-chain",
    adminNotApproved: "non approvata",
    adminMaxUps: "UP in tutto",
    adminApprove: "Approva",
    adminChange: "Cambia limite",
    adminWithdraw: "Ritira",
    adminReject: "Rifiuta",
    adminRejectConfirm: "Rifiutare la richiesta? Per 30 giorni la persona non potrà chiederne un'altra.",
    adminBadge: "Bollino di una UP",
    adminSearch: "Cerca",
    adminOnChain: "Stato on-chain",
    adminLocal: "Stato nel backend",
    adminReason: "Motivo",
    adminRevoke: "Revoca",
    adminReinstate: "Ripristina",
    adminConfirm: "Confermi questa operazione? La firmerai con la UP owner.",
    adminTypeMainnet: "Rete principale: scrivi MAINNET per confermare.",
    adminTxSent: "Transazione inviata.",

    // errors
    errors: {
      NETWORK: "Connessione al servizio non riuscita. Controlla la rete e riprova.",
      RATE_LIMITED: "Troppe richieste. Aspetta un minuto e riprova.",
      INVALID_UP: "Indirizzo del profilo non valido.",
      NOT_A_UNIVERSAL_PROFILE: "A questo indirizzo non c'è un profilo valido per questo servizio.",
      INVALID_UP_SIGNATURE: "La firma del profilo non è valida. La chiave che hai usato deve avere il permesso di firmare per il profilo.",
      UP_SIGNATURE_WINDOW_EXPIRED: "Sono passati più di 5 minuti per la firma del profilo. Ricomincia.",
      STATEMENT_EXPIRED: "La dichiarazione è scaduta. Ricomincia.",
      ALREADY_SIGNED: "Questa dichiarazione è già stata firmata.",
      ALREADY_SUBMITTED: "Il file firmato è già stato inviato per questa dichiarazione.",
      UP_SIGNATURE_REQUIRED: "Prima serve la firma del profilo.",
      CHANNEL_DISABLED: "La firma con CieSign non è attiva su questo servizio.",
      INVALID_P7M: "Il file è vuoto o non è un .p7m.",
      CMS_INVALID: "Il file non è un .p7m valido. Usa il file creato da CieSign in formato CAdES.",
      CONTENT_MISMATCH: "Il file firmato non contiene esattamente la dichiarazione. Firma il file scaricato senza modificarlo.",
      SIGNATURE_INVALID: "La firma della CIE non è valida.",
      CERT_NOT_HOLDER: "Il certificato non è quello del titolare di una CIE.",
      CERT_POLICY: "Il certificato non è quello di una CIE.",
      CERT_KEY_USAGE: "Il certificato della carta non può essere usato per questa firma.",
      CERT_INVALID: "Il certificato della carta non è valido.",
      CERT_EXPIRED: "Il certificato della carta è scaduto o non ancora valido.",
      CHAIN_UNTRUSTED: "Il certificato non risulta emesso per la CIE.",
      ISSUER_NOT_IN_TRUST_STORE: "Il certificato non risulta emesso per la CIE.",
      TAX_CODE_NOT_FOUND: "Il certificato non ha il formato atteso di una CIE.",
      CERT_REVOKED: "Il certificato della carta risulta revocato.",
      CERT_STATUS_UNKNOWN: "Lo stato del certificato della carta è sconosciuto.",
      OCSP_UNAVAILABLE: "Il servizio che controlla la revoca delle carte non risponde. Riprova più tardi con una nuova dichiarazione.",
      OCSP_INVALID: "La risposta sul controllo di revoca non è valida. Riprova più tardi.",
      UP_REVOKED: "Il bollino di questo profilo è stato revocato da ChainIntegrate: non si può rinnovare.",
      UP_LINKED_TO_ANOTHER_PERSON: "Questo profilo è già collegato a un'altra CIE.",
      MIGRATION_OR_EXCEPTION_REQUIRED: "La tua CIE è già collegata a un altro profilo. Scegli \"Sposta il profilo principale\" oppure \"Profilo aggiuntivo\".",
      NO_PRIMARY_LINK: "Per un profilo aggiuntivo serve prima un profilo principale valido.",
      EXCEPTION_REQUIRED: "Per un profilo aggiuntivo serve un'eccezione approvata da ChainIntegrate.",
      EXCEPTION_PENDING: "La richiesta di eccezione è in attesa di approvazione.",
      EXCEPTION_LIMIT_REACHED: "Hai raggiunto il numero di profili consentito dall'eccezione.",
      EXCEPTION_WITHDRAWN: "L'eccezione per i profili aggiuntivi è stata ritirata da ChainIntegrate.",
      AGE_NOT_ELIGIBLE: "Il servizio è riservato ai maggiorenni.",
      CARD_EXPIRING: "La carta scade questo mese: il bollino scadrebbe subito. Usa la nuova carta quando l'avrai.",
      NOT_OWNER: "Questa UP non è l'owner del contratto: accesso negato.",
      ALREADY_SET: "È già impostato.",
      ADMIN_LOGIN_REQUIRED: "Sessione scaduta: accedi di nuovo.",
      CHALLENGE_EXPIRED: "Il messaggio di accesso è scaduto o già usato: riprova.",
      BAD_ORIGIN: "Richiesta da un'origine non valida.",
      INVALID_ARGS: "Valori non validi.",
      METADATA_FILE_MISSING: "Il file dei metadati non è sul server.",
      EXCEPTION_REJECTED: "La richiesta di eccezione è stata respinta da ChainIntegrate. Potrai fare una nuova richiesta tra 30 giorni.",
      REQUEST_EXPIRED: "La richiesta è scaduta o è già stata usata. Riprova.",
      INVALID_REQUEST: "Richiesta non valida. Riprova.",
      MINT_IN_PROGRESS: "C'è già un bollino in corso di emissione per questa CIE o questo profilo. Riprova tra qualche minuto.",
      MIGRATION_TOO_SOON: "Hai già spostato il profilo principale negli ultimi 30 giorni. Riprova più avanti.",
      ALREADY_VERIFIED: "Questo profilo ha già un bollino valido con questa carta: non serve rinnovarlo. Potrai rinnovarlo con la nuova carta, quando l'avrai.",
      MINT_FAILED: "L'emissione del bollino non è riuscita. ChainIntegrate è stata avvisata: riprova più tardi.",
      MINT_RATE_LIMITED: "In questo momento il servizio ha raggiunto il numero massimo di bollini per ora (o per oggi). La tua CIE è stata verificata, ma il bollino non è stato emesso: riprova tra un'ora. ChainIntegrate è stata avvisata.",
      SERVICE_UNAVAILABLE: "Il servizio di verifica è temporaneamente non disponibile. Riprova tra qualche minuto.",
      SERVICE_BUSY: "In questo momento ci sono troppe verifiche in corso. Riprova tra un minuto con una nuova dichiarazione.",
      INTERRUPTED: "Il servizio si è riavviato durante la verifica. Ricomincia.",
      CHAIN_READ_FAILED: "Lettura dal registro pubblico non riuscita. Riprova.",
      NOT_FOUND: "Dichiarazione non trovata.",
      PAYLOAD_TOO_LARGE: "Il file è troppo grande.",
      WALLET_REJECTED: "Operazione annullata.",
      ADMIN_DEVICE_ONLY: "Questa operazione si conferma solo da un dispositivo amministratore dell'account. Riprova da quel dispositivo.",
      WC_REJECTED: "Collegamento rifiutato nell'app.",
      WC_FAILED: "Collegamento con l'app non riuscito. Riprova.",
      WC_LOAD_FAILED: "Non riesco a caricare il codice di collegamento. Ricarica la pagina e riprova.",
      WC_WRONG_CHAIN: "L'app è su un'altra rete: nell'app scegli la rete \"LUKSO\" e riprova.",
      INVALID_NAME: "Nome non valido. Scrivi il nome del profilo, anche nella forma nome#abcd, oppure l'indirizzo.",
      NAME_SEARCH_FAILED: "La ricerca per nome non risponde. Riprova più tardi, oppure usa l'indirizzo.",
      WALLET_ERROR: "L'app o l'estensione ha restituito un errore.",
      NO_EXTENSION: "Estensione UP Browser non trovata.",
      NO_ACCOUNT: "Nessun profilo selezionato.",
      WRONG_CHAIN: "L'app o l'estensione è su un'altra rete: scegli la rete \"LUKSO\" e riprova.",
      DEFAULT: "Errore imprevisto. Riprova; se continua, contatta ChainIntegrate.",
    },

    // privacy
    privacyTitle: "Informativa sulla privacy",
    privacySubtitle: `Ultimo aggiornamento: ${PRIVACY_DATE_IT}. Riguarda il servizio UP CIE Link (up-cie-link.chainintegrate.it), sperimentale.`,
    privacy: `
      <h2>1 · In breve</h2>
      <ul>
        <li>Il servizio legge il certificato della tua CIE solo per verificarlo, in memoria. Nome, cognome, codice fiscale e il file firmato <strong>non vengono salvati</strong>.</li>
        <li>Conserva un'impronta del codice fiscale (HMAC con una chiave segreta del server), per garantire un solo profilo principale per persona. È un dato pseudonimizzato: per la legge resta un dato personale.</li>
        <li>Nel registro pubblico (la blockchain LUKSO) va solo il bollino sul tuo profilo, con date e stato: nessun nome, codice fiscale o dato della carta. Il bollino però è legato al tuo profilo, quindi a chi sa che quel profilo è tuo dice che hai una CIE verificata. La scadenza del bollino è il primo giorno del mese in cui scade la carta: rivela quindi il mese di scadenza della carta, che per la CIE coincide con il mese di nascita del titolare (non il giorno né l'anno). Questo registro può leggerlo chiunque ed è permanente: quello che ci è scritto non si può cancellare.</li>
        <li>Nessuna pubblicità, nessun tracciamento, nessuna statistica d'uso, nessun cookie.</li>
      </ul>
      <h2>2 · Chi è il titolare</h2>
      <p>ChainIntegrate, servizi di Simone Cavalletti, che gestisce il servizio. Contatti, anche per tutte le richieste sui dati: ${CONTACTS_IT}.</p>
      <h2>3 · Perché e su quale base</h2>
      <p>Per collegare il tuo profilo alla tua CIE ed emettere il bollino, garantendo un solo profilo principale per persona e invalidando il bollino se il certificato della carta viene revocato. Base giuridica: il tuo <strong>consenso</strong> (art. 6.1.a GDPR), che dai prima della firma e puoi revocare in ogni momento (punto 7).</p>
      <h2>4 · Cosa conserviamo</h2>
      <ul>
        <li><strong>Collegamento</strong>: indirizzo del profilo, impronta del codice fiscale, profilo principale sì/no, date di verifica e scadenza, stato, codice della registrazione. Fino a 12 mesi dopo la fine della validità del bollino (scadenza, rinuncia, invalidazione o revoca), poi si cancella; l'impronta del codice fiscale si cancella quando non resta alcun collegamento.</li>
        <li><strong>Riferimento al certificato</strong> (numero di serie e autorità emittente, cifrati): serve solo a ricontrollare ogni giorno se il certificato è stato revocato. Si cancella appena il bollino scade, viene invalidato o revocato, o vi rinunci.</li>
        <li><strong>Dichiarazioni</strong>: indirizzo del profilo, modalità, date, esito. Si cancellano 7 giorni dopo la scadenza.</li>
        <li><strong>Richieste di eccezione</strong>: codice, impronta del codice fiscale, stato. Quelle non approvate si chiudono dopo 30 giorni.</li>
        <li><strong>Registro delle operazioni</strong> (data, tipo di operazione, indirizzo del profilo, codice della registrazione): 12 mesi.</li>
        <li><strong>E-mail che ci scrivi</strong> (per esempio per un'eccezione o una domanda): restano nella casella di ChainIntegrate, non nel database del servizio. Le conserviamo per il tempo necessario a rispondere, al massimo 12 mesi.</li>
        <li><strong>Copie di sicurezza</strong> cifrate del database: fino a 14 giorni, più una a settimana per 8 settimane.</li>
        <li><strong>Registri del server web</strong>: indirizzo IP, data e pagina richiesta, per sicurezza; cancellati dopo 14 giorni. I limiti di richieste usano l'IP solo in memoria.</li>
      </ul>
      <h2>5 · Con chi parla il servizio, e cosa vede</h2>
      <ul>
        <li><strong>Servizio OCSP del Ministero dell'Interno</strong> (ocsp.cie.interno.gov.it): il nostro server chiede se il certificato della tua carta è revocato, alla verifica e poi ogni giorno. Riceve il numero di serie del certificato e l'IP del nostro server, non il tuo; poiché il Ministero sa a chi appartiene ogni certificato, può dedurre che la tua carta è collegata a questo servizio.</li>
        <li><strong>Punto di accesso al registro pubblico</strong> (gestito da ChainIntegrate): il nostro server lo usa per leggere lo stato dei bollini e registrarli. Vede gli indirizzi dei profili.</li>
        <li><strong>L'app o l'estensione che scegli</strong> (ChainIntegrate Account<span class="outside-app">, estensione UP Browser o app Universal Profiles di LUKSO, UP Wallet</span>): firma la dichiarazione e la rinuncia con il tuo profilo, sul tuo dispositivo. È un programma separato, con la propria informativa: <a href="https://account.chainintegrate.it/privacy.html" target="_blank" rel="noopener">quella di ChainIntegrate Account</a>.</li>
        <li><strong>Indice pubblico dei profili di LUKSO</strong> (Envio), solo se nella pagina Verifica cerchi un profilo per nome: la ricerca la fa il nostro server. L'indice riceve il nome cercato e l'IP del nostro server, non il tuo. Il nome resta al massimo un minuto nella memoria del server e non viene salvato.</li>
        <li><strong>Aruba S.p.A.</strong> (Italia), fornitore che tratta i dati per nostro conto: il server su cui gira il servizio (database, registri, copie di sicurezza cifrate), l'invio delle e-mail di avviso a ChainIntegrate e la casella e-mail di ChainIntegrate.</li>
        <li><strong>Chiunque legga il registro pubblico</strong>: vede il bollino dei profili. Se sposti il profilo principale, le due operazioni avvengono a breve distanza e possono far capire che i due profili sono della stessa persona.</li>
        <li><strong>Avvisi a ChainIntegrate</strong>: per i problemi del servizio e gli eventi importanti (per esempio una richiesta di eccezione) riceviamo una e-mail con l'indirizzo del profilo, mai dati della carta.</li>
      </ul>
      <div class="outside-app">
        <p><strong>Solo se usi UP Wallet o Universal Profiles sul telefono.</strong> Il collegamento tra questa pagina e quelle app passa dai server di WalletConnect (Reown, Inc.). Se usi ChainIntegrate Account o un'estensione sul computer che si collega direttamente alla pagina, Reown non riceve nulla.</p>
        <p>Reown vede l'indirizzo del profilo, la rete, l'IP e i dati tecnici della sessione. Il contenuto delle richieste è cifrato tra la pagina e l'app, e non le inviamo statistiche d'uso. Ha sede negli Stati Uniti: questi dati possono essere trattati fuori dall'Unione Europea. Secondo la sua <a href="https://reown.com/privacy-policy" target="_blank" rel="noopener">informativa</a>, i trasferimenti fuori dallo Spazio economico europeo avvengono con i meccanismi previsti dalla legge.</p>
      </div>
      <h2>6 · Cosa resta nel tuo browser</h2>
      <p>La lingua e il tema scelti e il numero della dichiarazione in corso, al massimo fino alla sua scadenza (15 minuti), o finché la pagina resta aperta.<span class="outside-app"> Solo se colleghi UP Wallet o Universal Profiles sul telefono, anche i dati di quel collegamento, fino a quando premi "Disconnetti".</span> Nient'altro.</p>
      <h2>7 · I tuoi diritti</h2>
      <p>Secondo il Regolamento UE 2016/679 (GDPR) puoi chiedere l'accesso ai dati che ti riguardano e riceverli in un formato leggibile da una macchina (portabilità), o la loro cancellazione, dalla pagina "Il mio bollino" ("Scarica i miei dati" dà un file JSON), firmando la richiesta con il profilo: solo chi lo controlla può farlo. Se il profilo non ha più un bollino valido, la richiesta riguarda solo quel profilo. Rettifica e limitazione del trattamento, e le richieste di chi non ha più un profilo con un bollino valido, si fanno scrivendo ai contatti del punto 2: ti chiederemo una firma del profilo o, per i dati di tutti i tuoi profili, una firma con la CIE, per essere certi che la richiesta venga da te. Puoi revocare il consenso in qualsiasi momento. La cancellazione invalida i bollini e cancella anche l'impronta del codice fiscale: dopo potresti collegare di nuovo la CIE come se fosse la prima volta. Puoi anche rinunciare al bollino da solo, dalla pagina "Il mio bollino". Puoi presentare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>). Quello che sta nel registro pubblico (il bollino e la sua storia) non può essere cancellato da nessuno.</p>
      <h2>8 · Minori e modifiche</h2>
      <p>Il servizio è riservato ai maggiorenni: l'età si ricava dal codice fiscale del certificato, solo durante la verifica. Se questa informativa cambia, cambia la data in alto; le versioni precedenti restano nella <a href="https://github.com/ChainIntegrate/up-cie-link/commits/main/frontend/js/i18n.js" target="_blank" rel="noopener">cronologia del repository</a>.</p>`,

    // guide
    guideTitle: "Guida",
    guideSubtitle: "Come verificare la tua identità con ChainIntegrate Account e la Carta d'Identità Elettronica.",
    // until the app with this function is published: then remove guideSoon
    guideSoon: "La verifica dall'app ChainIntegrate Account è in arrivo e non è ancora disponibile. Questa guida spiega come funzionerà.",
    guide: `
      <h2>1 · In breve</h2>
      <p>Con l'app <strong>ChainIntegrate Account</strong> colleghi il tuo account alla tua Carta d'Identità Elettronica (CIE). Firmi una breve dichiarazione due volte: con l'account e con la carta. Se le due firme sono valide, l'account riceve un <strong>bollino</strong>. Fai tutto dal telefono, in circa 10 minuti, ed è gratuito.</p>
      <p>Il bollino è pubblico e dice che dietro l'account c'è una persona con una CIE valida. Non contiene nome, codice fiscale o dati della carta. In queste pagine l'account è chiamato anche "profilo".</p>

      <h2>2 · Cosa ti serve</h2>
      <ul>
        <li>La tua <strong>CIE</strong> e il suo PIN.</li>
        <li>Un telefono Android con NFC e un blocco schermo (impronta, volto o PIN).</li>
        <li>Un <strong>account ChainIntegrate</strong>. Oggi si crea dal computer, con l'<a href="https://chromewebstore.google.com/detail/djmmccacningahefoaepjgefdojohmbj" target="_blank" rel="noopener">estensione ChainIntegrate Account</a> e un codice d'invito. I passi sono nella <a href="https://account.chainintegrate.it/guida.html" target="_blank" rel="noopener">guida dell'account</a>.</li>
        <li>L'app <strong>ChainIntegrate Account</strong> per Android, collegata al tuo account. L'app è in test chiuso su Google Play:
          <ol>
            <li>scrivi a <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a> l'indirizzo Google che usi sul telefono, per entrare nell'elenco dei tester;</li>
            <li>con quell'indirizzo, <a href="https://play.google.com/apps/testing/it.chainintegrate.account" target="_blank" rel="noopener">aderisci al test</a>;</li>
            <li><a href="https://play.google.com/store/apps/details?id=it.chainintegrate.account" target="_blank" rel="noopener">installa l'app da Google Play</a>.</li>
          </ol></li>
        <li>L'app <strong>CieSign</strong>, che firma i file con la carta.</li>
      </ul>
      <p>La verifica riguarda una persona, quindi vale solo per gli <strong>account personali</strong>, non per quelli aziendali. La attiva ChainIntegrate: se nell'app non la vedi, scrivi a <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>.</p>

      <h2>3 · Verificare la tua identità, passo per passo</h2>
      <ol>
        <li><strong>Apri la verifica</strong>: nell'app vai nella pagina "Account" e, nel riquadro "Identità", premi "Verifica la tua identità".</li>
        <li><strong>Collega l'account</strong>: premi "ChainIntegrate Account" e conferma.</li>
        <li><strong>Scegli la modalità</strong>: la prima volta è "Primo collegamento". Le altre due sono spiegate al punto 6.</li>
        <li><strong>Dai il consenso</strong>: leggi l'informativa sulla privacy, poi premi "Prepara la dichiarazione".</li>
        <li><strong>Firma con l'account</strong>: premi "Firma con il profilo" e conferma con il blocco del telefono. Hai 5 minuti.</li>
        <li><strong>Firma con la carta</strong>: premi "Scarica la dichiarazione" e apri il file in CieSign, senza modificarlo. Scegli il formato <strong>CAdES (.p7m)</strong>, appoggia la carta al telefono e inserisci il PIN.</li>
        <li><strong>Invia il file firmato</strong>: torna in ChainIntegrate Account, scegli il file <strong>.p7m</strong> e premi "Invia il file firmato".</li>
        <li><strong>Attendi l'esito</strong>: il servizio controlla le firme e la carta, poi emette il bollino. Di solito serve meno di un minuto.</li>
      </ol>
      <p>La dichiarazione vale 15 minuti da quando la prepari. Se il tempo scade, ricomincia con una nuova.</p>

      <h2>4 · Quanto dura e quando non vale più</h2>
      <ul>
        <li><strong>Scadenza</strong>: il bollino scade il primo giorno del mese in cui scade la carta. Con la nuova carta ripeti la verifica sullo stesso account, sempre con "Primo collegamento".</li>
        <li><strong>Carta persa o rubata</strong>: quando la denunci, il suo certificato viene revocato. Il servizio lo controlla ogni giorno e invalida il bollino.</li>
        <li><strong>Per tua scelta</strong>: puoi rinunciare al bollino o cancellare i tuoi dati quando vuoi.</li>
        <li><strong>Per abuso</strong>: ChainIntegrate può revocare un bollino. In quel caso non si può rinnovare.</li>
      </ul>
      <p>Un bollino che non vale più resta visibile come traccia storica. Per sapere se è valido conta lo stato mostrato nella pagina <a href="/verifica" data-link>Verifica</a>.</p>

      <h2>5 · Gestire il bollino e i tuoi dati</h2>
      <p>Nell'app, pagina "Account", premi "Gestisci la verifica". Si apre <a href="/il-mio-bollino" data-link>Il mio bollino</a>, dove puoi:</p>
      <ul>
        <li><strong>scaricare i tuoi dati</strong>: una copia di quello che conserviamo su di te;</li>
        <li><strong>cancellare i tuoi dati</strong>: invalida anche i bollini ancora validi collegati alla tua CIE;</li>
        <li><strong>rinunciare al bollino</strong>: non si annulla. Per riaverlo ripeti la verifica con la carta.</li>
      </ul>
      <p>Rinuncia e cancellazione si confermano da un dispositivo <strong>amministratore</strong> dell'account. Se il bollino di questo account non è più valido, copia e cancellazione riguardano solo questo account e non gli altri collegati alla tua CIE.</p>

      <h2>6 · Se hai più di un account</h2>
      <p>Ogni CIE ha <strong>un solo profilo principale</strong>. Per usarne un altro hai due strade:</p>
      <ul>
        <li><strong>Sposta il profilo principale</strong>: il nuovo account diventa il principale e il bollino del vecchio viene invalidato. Si può fare una volta ogni 30 giorni. È anche la strada da seguire se hai perso l'accesso al vecchio account.</li>
        <li><strong>Profilo aggiuntivo</strong>: aggiungi un account e tieni il principale, che deve avere un bollino valido. Al primo tentativo ricevi un codice: mandalo a <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>. Quando ChainIntegrate lo approva, ripeti la verifica con la stessa modalità. Nel registro pubblico i due account non risultano collegati tra loro.</li>
      </ul>

      <h2>7 · Controllare il bollino di un'altra persona</h2>
      <p>Nella pagina <a href="/verifica" data-link>Verifica</a> chiunque può cercare un profilo per nome o indirizzo, senza accedere. I nomi non sono unici: scegli il profilo dall'elenco e controlla che l'indirizzo sia quello giusto. Lo stato può essere:</p>
      <ul>
        <li><strong>Valido</strong>: vedi la data di verifica, la scadenza e se è il profilo principale della persona.</li>
        <li><strong>Scaduto</strong>: la data di scadenza è passata.</li>
        <li><strong>Invalidato</strong>: per rinuncia, cancellazione dei dati, passaggio a un altro profilo o certificato della carta revocato.</li>
        <li><strong>Revocato</strong>: revocato da ChainIntegrate.</li>
        <li><strong>Nessun bollino</strong>: il profilo non l'ha mai ricevuto.</li>
      </ul>

      <h2>8 · Domande frequenti</h2>
      <ul>
        <li><strong>Gli altri vedono chi sono?</strong> Il bollino non mostra nome, codice fiscale o dati della carta. Chi sa già che l'account è tuo, però, viene a sapere che hai una CIE verificata.</li>
        <li><strong>Perché la scadenza è il primo del mese?</strong> Così nel registro pubblico non c'è la data esatta della carta, che aiuterebbe a riconoscerti.</li>
        <li><strong>La mia carta scade questo mese.</strong> Il bollino scadrebbe subito, quindi non viene emesso. Fai la verifica con la nuova carta.</li>
        <li><strong>ChainIntegrate vede il PIN della carta?</strong> No. Lo inserisci solo in CieSign.</li>
        <li><strong>È un documento d'identità?</strong> No, e non è un servizio pubblico: vedi le <a href="/note-legali" data-link>note legali</a>.</li>
      </ul>

      <h2>9 · Problemi comuni</h2>
      <ul>
        <li><strong>Il file firmato non viene accettato</strong>: deve essere il <strong>.p7m</strong> creato da CieSign in formato CAdES, a partire dal file scaricato e non modificato.</li>
        <li><strong>Il tempo è scaduto</strong>: ricomincia. Tieni pronti carta e PIN prima di preparare la dichiarazione.</li>
        <li><strong>"Troppe verifiche in corso" o "numero massimo di bollini"</strong>: il servizio ha dei limiti per proteggersi dagli abusi. Riprova dopo il tempo indicato.</li>
        <li>Per tutto il resto: <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a> o <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>.</li>
      </ul>
      <div class="outside-app">
      <h2>10 · Altri programmi per accedere</h2>
      <p>Se hai già un profilo in uno di questi programmi, puoi usarlo dalla pagina <a href="/collega" data-link>Collega</a>. I passi sono gli stessi. La carta si firma con CieSign, sul telefono o sul computer con un lettore.</p>
      <ul>
        <li><strong>Universal Profiles</strong>, app per iPhone e Android (<a href="https://apps.apple.com/app/id6702018631" target="_blank" rel="noopener">App Store</a>, <a href="https://play.google.com/store/apps/details?id=io.universaleverything.universalprofiles" target="_blank" rel="noopener">Play Store</a>): dal telefono si apre con un tocco.</li>
        <li><strong>UP Browser</strong>, estensione per il computer (<a href="https://chromewebstore.google.com/detail/universal-profiles/abpickdkkbnbcoepogfhkhennhfhehfn" target="_blank" rel="noopener">Chrome Web Store</a>).</li>
        <li><strong>UP Wallet</strong>, di ChainIntegrate, con l'<a href="https://github.com/ChainIntegrate/up-wallet-android/releases" target="_blank" rel="noopener">app per Android</a> o l'<a href="https://github.com/ChainIntegrate/up-wallet-extension/releases" target="_blank" rel="noopener">estensione per il computer</a>. L'app si apre con un tocco dal telefono, o inquadrando un QR dal computer; l'estensione si apre su questa pagina con "Collega il sito della scheda attiva". Per installare l'app e autorizzare la chiave sul tuo profilo segui la <a href="https://crosschain-lukso.chainintegrate.it/up-crosschain-guide.html" target="_blank" rel="noopener">guida di UP Wallet</a>, sezione "Strumenti": serve una chiave di amministrazione del profilo usabile da un computer. Le istruzioni per l'estensione sono nella sua pagina su GitHub. Prima leggi le condizioni nelle <a href="/note-legali" data-link>note legali</a>.</li>
      </ul>
      <p>Con questi programmi la rinuncia al bollino ha un piccolo costo, a carico del profilo. Se compare "La firma del profilo non è valida", la chiave usata non ha il permesso di firmare per il profilo: aggiungilo dalle impostazioni o accedi con un'altra chiave. Se l'app è su un'altra rete, scegli la rete "LUKSO".</p>
      </div>`,

    // legal
    legalTitle: "Note legali",
    legal: `
      <h2>Cosa attesta il bollino</h2>
      <p>Solo che, alla data indicata, chi controllava quel profilo ha firmato la stessa dichiarazione anche con una CIE il cui certificato era valido e non revocato. Il bollino non contiene e non rivela l'identità della persona.</p>
      <h2>Cosa non è</h2>
      <ul>
        <li>Non è un documento d'identità e non sostituisce l'identificazione prevista dalla legge.</li>
        <li>Non è un servizio pubblico: non è gestito, approvato né collegato al Ministero dell'Interno o all'Istituto Poligrafico e Zecca dello Stato.</li>
        <li>La firma usata è fatta con il certificato di autenticazione della carta: non è una firma digitale qualificata.</li>
      </ul>
      <h2>Servizio sperimentale</h2>
      <p>Il servizio è in prova e viene fornito così com'è, senza garanzie. ChainIntegrate può revocare un bollino in caso di abuso. Il codice è pubblico con licenza Apache-2.0.</p>
      <h2>App ed estensioni per accedere</h2>
      <p>L'app o l'estensione con cui colleghi il profilo è un programma separato da questo servizio, con le proprie condizioni. <span class="outside-app">L'estensione UP Browser e l'app Universal Profiles sono di LUKSO.</span></p>
      <p class="outside-app">UP Wallet è un progetto open source di ChainIntegrate, sperimentale e fornito senza garanzie. La sua chiave può spostare il denaro e i beni digitali del profilo, nei limiti dei permessi che le dai: usalo solo se sai come funzionano, e con piccoli importi. Oggi l'app e l'estensione si scaricano dalle pagine del progetto su GitHub; in futuro potrebbero essere distribuite anche dagli store.</p>
      <div class="outside-app">
        <h2>Componenti di terzi</h2>
        <p>Solo per il collegamento con un'app sul telefono, la pagina carica due componenti di terzi, non modificati: il client WalletConnect di Reown, Inc., con la <a href="/vendor/WALLETCONNECT-LICENSE.md" target="_blank" rel="noopener">WalletConnect Community License</a> (Portions © 2025 Reown, Inc. All Rights Reserved), e qrcode-generator di Kazuhiko Arase (licenza MIT). Elenco completo dei pacchetti inclusi e delle loro licenze: <a href="https://github.com/ChainIntegrate/up-cie-link/tree/main/frontend/vendor" target="_blank" rel="noopener">frontend/vendor</a>.</p>
      </div>`,

    // technical details, for the LUKSO community: the only page that uses the technical words
    techTitle: "Dettagli tecnici",
    techSubtitle: "Per chi conosce LUKSO e per chi vuole usare il bollino nella propria applicazione.",
    tech: `
      <h2>In breve</h2>
      <p>UP CIE Link collega una <strong>Universal Profile</strong> (UP) di LUKSO a una CIE: la UP e la carta firmano lo stesso enunciato e il servizio conia sulla UP un bollino <strong>LSP8</strong> non trasferibile. Nelle altre pagine la Universal Profile è chiamata "profilo", la blockchain di LUKSO "registro pubblico".</p>
      <h2>Il contratto</h2>
      <ul>
        <li>Rete: LUKSO mainnet (chain id 42).</li>
        <li>Indirizzo: <a href="https://explorer.execution.mainnet.lukso.network/address/0xc945c5FABBc19dBd04f90a1a4878cfA0F78C5e38" target="_blank" rel="noopener"><code>0xc945c5FABBc19dBd04f90a1a4878cfA0F78C5e38</code></a></li>
        <li>Codice: <a href="https://github.com/ChainIntegrate/up-cie-link/blob/main/contracts/contracts/UpCieBadge.sol" target="_blank" rel="noopener">UpCieBadge.sol</a>, verificato sull'explorer.</li>
        <li>Un token per UP; il tokenId è l'indirizzo della UP. Trasferimento, burn e operatori sono disattivati.</li>
        <li>On-chain ci sono solo origine, data di verifica, scadenza, stato e se è la UP principale. Nessun dato personale.</li>
      </ul>
      <h2>Usarlo nella tua applicazione</h2>
      <ul>
        <li><code>isVerified(address up)</code>: la UP ha un bollino valido e non scaduto.</li>
        <li><code>isVerifiedPrimary(address up)</code>: come sopra, ed è la UP principale della persona. Da usare quando serve "una persona, un voto".</li>
        <li><code>getAttestation(address up)</code>: origine, date, stato e UP principale sì/no.</li>
      </ul>
      <p>Possedere il token non basta: resta sulla UP anche quando il bollino è scaduto, invalidato o revocato. Controlla sempre <code>isVerified</code> o <code>isVerifiedPrimary</code>.</p>
      <h2>Le firme</h2>
      <ul>
        <li>La UP firma l'enunciato con il wallet e il server verifica la firma sulla UP con <strong>ERC-1271</strong>: il controller usato deve avere il permesso <strong>SIGN</strong>.</li>
        <li>La CIE firma lo stesso testo con CieSign (CAdES, .p7m). Il server verifica la firma, la catena dei certificati e la revoca (OCSP).</li>
        <li>L'impronta del codice fiscale (HMAC) resta nel database del servizio e non va mai on-chain.</li>
      </ul>
      <h2>Costi</h2>
      <p>Il conio lo paga il servizio. La rinuncia (<code>renounce()</code>) è una transazione della UP e richiede un po' di LYX. Scaricare o cancellare i dati richiede solo una firma.</p>
      <h2>Wallet</h2>
      <p>Estensione UP Browser e app Universal Profiles di LUKSO, UP Wallet e ChainIntegrate Account. UP Wallet e ChainIntegrate Account si annunciano alla pagina con EIP-6963; le app sul telefono si collegano anche con WalletConnect.</p>
      <h2>Documenti</h2>
      <p>Analisi, contratto, server e revisioni di sicurezza sono nel <a href="https://github.com/ChainIntegrate/up-cie-link" target="_blank" rel="noopener">repository</a>. Codice con licenza Apache-2.0.</p>`,
  },

  en: {
    title: "UP CIE Link — ChainIntegrate",
    langButton: "Italiano",
    themeToLight: "Light theme",
    themeToDark: "Dark theme",
    navHome: "Home",
    navLink: "Link",
    navVerify: "Verify",
    navMine: "My badge",
    footer: `Experimental service by <a href="https://www.linkedin.com/company/chainintegrate" target="_blank" rel="noopener">ChainIntegrate</a> · <a href="/guida" data-link>Guide</a> · <a href="/privacy" data-link>Privacy</a> · <a href="/note-legali" data-link>Legal notes</a> · <a href="https://github.com/ChainIntegrate/up-cie-link" target="_blank" rel="noopener">Source code</a> · Support: <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a>, <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>`,
    footerTech: `Built on ${LUKSO_LOGO} · <a href="/dettagli-tecnici" data-link>Technical details</a>`,
    footerNote: "Not a public service and not connected to the Italian Ministry of the Interior.",
    testnetBanner: "Test network: badges issued here are for testing only.",
    loading: "Loading…",
    configError: "The service is not responding. Try again in a few minutes.",

    homeTitle: "Link your profile to your Italian electronic identity card",
    homeLead: "You sign a statement with your profile and with your Italian electronic identity card (CIE). If both signatures are valid, your profile receives a badge that cannot be passed on to others. The badge is public and contains no name, tax code or card data.",
    homeStart: "Link your profile",
    homeVerify: "Verify a profile",
    howTitle: "How it works",
    how: `<ol>
      <li>You connect your profile (with ChainIntegrate Account<span class="outside-app"> or another compatible program</span>), and the profile signs a statement containing its address.</li>
      <li>You sign the same statement with your CIE (CieSign, card reader and PIN), then upload the signed file here.</li>
      <li>The service checks the signature, the certificate and its revocation; if everything is valid it issues the badge to your profile.</li>
    </ol>`,
    chainTitle: "What stays in the public register",
    chain: `<p>The badge is written in a public register, which anyone can read and nobody can erase. It records:</p><ul>
      <li>that this profile has a "CIE verified" badge, with verification date and expiry (the first day of the month in which the card expires: not the exact date);</li>
      <li>whether it is the person's primary profile.</li>
    </ul>
    <p>It contains <strong>no</strong> name, tax code or card data.</p>`,
    needTitle: "What you need",
    need: `<ul>
      <li>Your CIE with its PIN and a reader (NFC or USB) with <strong>CieSign</strong>.</li>
      <li>Your profile in <strong>ChainIntegrate Account</strong><span class="outside-app">, UP Browser, Universal Profiles or UP Wallet</span>.</li>
      <li>About 10 minutes: the statement is valid for 15 minutes.</li>
    </ul>
    <p><a href="/guida" data-link>Read the full guide</a></p>`,
    rulesTitle: "One person, one primary profile",
    rules: `<p>Each CIE can link <strong>one primary profile</strong>. You can move to a new profile: the old one's badge is invalidated. Additional profiles only with an exception approved by ChainIntegrate.</p>
      <p>The badge expires at the start of the month in which the card expires and is invalidated if the card's certificate is revoked. You can renounce it at any time.</p>`,

    linkTitle: "Link your profile to your CIE",
    stepConnect: "Profile",
    stepMode: "Mode",
    stepConsent: "Consent",
    stepUpSign: "Profile signature",
    stepCie: "CIE signature",
    stepResult: "Result",
    connectTitle: "1 · Connect your profile",
    connectText: "Choose the app or extension you use to access your profile.",
    connectExtension: "UP Browser extension",
    connectUpWallet: "UP Wallet",
    connectUpWalletPhone: "UP Wallet on the phone",
    connectAccount: "ChainIntegrate Account",
    connectAccountText: "Connect your ChainIntegrate Account: you confirm every request in the app.",
    androidSoon: "Connecting with the phone apps (WalletConnect) is not active on this server.",
    upWalletHint: "UP Wallet: scan a QR code with the app on your phone. If you have the extension on this computer, open it on this page and press \"Connect the active tab's site\": the button will use that.",
    upWalletHintHere: "UP Wallet opens on this computer, and you confirm every signature there. To use the app, choose \"UP Wallet on the phone\" and scan the QR code.",
    upWalletHintPhone: "UP Wallet opens with a tap, and you confirm every signature there.",
    walletHelp: `No profile yet? <a href="/guida" data-link>Read the guide</a>.`,
    adminDesktopOnly: "The admin page is used only from a computer, with the UP Browser or the UP Wallet extension.",
    adminUpWalletHint: "The admin page is used only from a computer, with the UP Browser or the UP Wallet extension. To use UP Wallet, open the extension on this page and press \"Connect the active tab's site\": its button will appear.",
    viaWallet: "with {name}",
    connectLuksoApp: "Universal Profiles app",
    luksoAppHint: `Universal Profiles app: for iPhone and Android (<a href="https://apps.apple.com/app/id6702018631" target="_blank" rel="noopener">App Store</a>, <a href="https://play.google.com/store/apps/details?id=io.universaleverything.universalprofiles" target="_blank" rel="noopener">Play Store</a>). It opens with a tap from this phone, and you confirm every signature there.`,
    lkTitle: "Connect the Universal Profiles app",
    lkIntroPhone: "Tap \"Open the app\": the Universal Profiles app opens with the connection request. Choose your profile, approve and come back here.",
    lkOpenApp: "Open the app",
    disconnect: "Disconnect",
    cancel: "Cancel",
    wcTitle: "Connect UP Wallet",
    wcIntro: "Open UP Wallet on your phone, choose the \"LUKSO\" network and your profile, then scan the QR code with \"Scan QR\".",
    wcQrAlt: "QR code to connect UP Wallet",
    wcIntroPhone: "Tap \"Open UP Wallet\": the app opens with the connection request. In the app choose the \"LUKSO\" network and your profile, then approve and come back here.",
    wcQrOther: "Or scan this QR code with UP Wallet on another phone.",
    wcOpenApp: "Open UP Wallet",
    wcCopy: "Copy link",
    wcCopied: "Link copied: paste it in UP Wallet with \"Paste\".",
    wcPreparing: "Preparing the connection…",
    wcWaiting: "Waiting for UP Wallet…",
    wcPending: "Confirm the request in the app on your phone.",
    wcPrivacy: "The connection goes through WalletConnect's (Reown) servers, which see the session data but not the content of the requests, which is encrypted. Portions © 2025 Reown, Inc. All Rights Reserved.",
    next: "Next",
    back: "Back",
    connected: "Connected profile:",
    noExtension: `UP Browser extension not found. Install it from the <a href="https://chromewebstore.google.com/detail/universal-profiles/abpickdkkbnbcoepogfhkhennhfhehfn" target="_blank" rel="noopener">Chrome Web Store</a> and reload the page.`,
    modeTitle: "2 · What do you want to do",
    modeLink: "First link",
    modeLinkText: "Your CIE is not linked to any profile yet: this one becomes your primary profile. Also used to renew the badge of the same profile.",
    modeMigrate: "Move the primary profile",
    modeMigrateText: "Your CIE is already linked to another profile: this one becomes the primary and the old one's badge is invalidated.",
    modeAdditional: "Additional profile",
    modeAdditionalText: "Link this profile in addition to the primary one. It needs an exception: on the first attempt you get a code to send to ChainIntegrate.",
    consentTitle: "3 · Privacy notice and consent",
    consentText: `During the check the service reads your CIE certificate (name, surname, tax code) in memory only. It keeps only a fingerprint of the tax code, computed with a secret key, to allow a single primary profile per person. Details in the <a href="/privacy" data-link>privacy notice</a>.`,
    consentRead: "I have read the privacy notice.",
    consentAgree: "I consent to the processing of my CIE data for this check and to the publication of the badge in a public, permanent register, from which it cannot be erased.",
    createButton: "Prepare the statement",
    upSignTitle: "4 · Sign with your profile",
    upSignText: "Below is the statement that your profile and your CIE will sign. In the text the profile is called \"Universal Profile\". Check that the address is yours, then sign.",
    upSignDeadline: "Time left for the profile signature:",
    upSignButton: "Sign with the profile",
    cieTitle: "5 · Sign with your CIE",
    cieSteps: `<ol>
      <li>Download the statement file (do not edit it, and do not open it with an editor that saves it).</li>
      <li>Open <strong>CieSign</strong>, choose <em>Sign</em>, select the file and the <strong>CAdES (.p7m)</strong> format; place the CIE on the reader and enter the PIN.</li>
      <li>Upload here the <strong>.p7m</strong> file created by CieSign.</li>
    </ol>`,
    cieDeadline: "Time left:",
    downloadButton: "Download the statement",
    chooseFile: "Signed file (.p7m)",
    uploadButton: "Send the signed file",
    fileTooBig: "The file is too large: it must be the statement's .p7m (a few kB).",
    cadesDisabled: "Signing with CieSign is not enabled on this service: the Android app (coming) will be needed.",
    waitTitle: "Checking",
    waitVerifying: "Checking the signature and the certificate…",
    waitQueued: "Queued…",
    waitMinting: "Issuing the badge…",
    doneTitle: "Done: your profile has the badge",
    doneText: "The badge is written in the public register.",
    viewTx: "View the record",
    viewBadge: "View the badge",
    failTitle: "Linking failed",
    expiredTitle: "Statement expired",
    expiredText: "Time is up. Start again: a new statement is needed.",
    restart: "Start again",
    ticketTitle: "Exception request code",
    ticketText: `Send this code to ChainIntegrate (<a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>). The request already reaches us automatically, but only with your e-mail can we tell you when it is approved; you can also tell us why you need it. Once approved, link again with the "Additional profile" mode.`,
    copy: "Copy",
    copied: "Copied",

    verifyTitle: "Verify the badge of a profile",
    verifyLead: "Anyone can check the badge status of a profile. The data is read from the public register.",
    verifyPlaceholder: "Name or address of the profile (0x…)",
    nameTooShort: "Write at least two letters of the name, or the full address.",
    nameNone: "No profile found with this name. Check the spelling, or use the address.",
    nameResultsTitle: "Choose the profile",
    nameWarning: "Anyone can give their profile any name, even one already used by someone else. Before you rely on it, check that the address is the right one.",
    verifyButton: "Verify",
    invalidAddress: "Invalid address.",
    stateValid: "Valid badge",
    stateExpired: "Expired badge",
    stateNone: "No badge",
    stateInvalidated: "Invalidated badge",
    stateRevoked: "Revoked badge",
    stateNoneText: "This profile has never received the badge.",
    stateInvalidatedText: "The badge is no longer valid (renounced by the holder, move to another profile, or the card's certificate was revoked).",
    stateRevokedText: "The badge was revoked by ChainIntegrate.",
    stateStillVisible: "The badge stays visible on the profile as a record: only the state shown here says whether it is valid.",
    factUp: "Profile",
    factPrimary: "Primary profile",
    factVerifiedAt: "Verified on",
    factExpiresAt: "Expires on",
    yes: "yes",
    no: "no",
    shareLink: "Link to share:",

    mineTitle: "My badge",
    mineLead: "Connect your profile to see your badge, renew it or renounce it, and to download or erase your data.",
    renewButton: "Renew",
    linkButton: "Link this profile",
    renounceTitle: "Renounce the badge",
    renounceText: "You confirm with your profile and its badge is invalidated. It cannot be undone: to get it back you will have to link your CIE again.",
    renounceCost: "Recording this has a small cost, paid by the profile.",
    renounceButton: "Renounce",
    renounceConfirm: "Do you confirm? You will confirm with your profile.",
    renounceSent: "Renunciation sent. The status updates as soon as it is recorded.",
    dataTitle: "Your data",
    dataText: "You can download a copy of the data we keep about you, or erase it. Either way you sign the request with your profile: only whoever controls it can do so. If this profile has a valid badge, the request covers every profile linked to your CIE; if its badge is no longer valid (renounced, moved to another profile, expired), it covers this profile only. If you have no profile with a valid badge left and want the data of all of them, write to us: we will ask you to sign the request with your CIE.",
    dataExportButton: "Download my data",
    dataEraseButton: "Erase my data",
    dataEraseConfirm: "Do you confirm the erasure? If this profile has a valid badge, every badge linked to your CIE will be invalidated and the data deleted; otherwise only this profile's data is erased. It cannot be undone. You will sign the request with your profile.",
    dataDownload: "Download the file",
    dataExportReady: "Here is your data.",
    dataExportOne: "Here is the data of this profile. Its badge is no longer valid, so the file does not include the other profiles linked to your CIE.",
    dataErasedOne: "The data of this profile has been erased. Its badge was no longer valid, so the other profiles linked to your CIE were not touched.",
    dataErased: "Data erased (profiles: {n}). The badges still valid are invalidated in the public register within a few minutes.",
    dataNone: "We keep no data linked to this profile.",

    adminTitle: "Administration",
    adminMainnetBanner: "main network: transactions are real and public.",
    adminTestnetBanner: "test network.",
    adminLogin: "Log in as owner",
    adminLoginText: "Only the UP that owns the contract (ChainIntegrate) can log in. You will sign a login message, valid for 5 minutes; the session lasts 30 minutes.",
    adminLogout: "Log out",
    adminStatus: "Service status",
    adminRefresh: "Refresh",
    adminNetwork: "Network",
    adminContract: "Contract",
    adminOwner: "Owner",
    adminAttester: "On-chain attester",
    adminSigner: "Signer (separate process)",
    adminSignerOk: "ready",
    adminBalance: "Attester balance",
    adminActive: "Active badges (primary / additional)",
    adminQueue: "Queue · mints in progress · invalidations",
    adminIndexer: "Indexer",
    adminRevocation: "Revocation recheck (checked / revoked / OCSP down / errors)",
    adminBackup: "Last backup",
    adminMetadata: "Badge metadata",
    adminMetadataOk: "up to date",
    adminMetadataOld: "to update",
    adminSetMetadata: "Update metadata",
    adminAuthorship: "Authorship",
    adminAuthorshipText: "States on-chain that the badge collection is ChainIntegrate's: the owner UP as creator on the contract (LSP4Creators) and the contract among the UP's issued assets (LSP12IssuedAssets). Wallets and explorers show it.",
    adminCreator: "Creator on the contract (LSP4Creators)",
    adminIssued: "Asset issued by the owner UP (LSP12IssuedAssets)",
    adminAuthorshipSet: "Set",
    adminAuthorshipOk: "set",
    adminEmergency: "Emergency",
    adminStop: "Stop minting",
    adminStopText: "Sets the attester to zero: no new badges until you restore it. Use it if the attester key or the server are compromised.",
    adminRestore: "Restore the attester",
    adminRestoreText: "Sets the key configured on the server as attester again: {address}. Before signing, compare this address, and the one shown by the UP extension, with the one you wrote down outside the server when you created the key: if the server was compromised, the page could propose a different address.",
    adminSuperseded: "Superseded contracts",
    adminSupersededText: "Earlier contracts of this network: their attester must be set to zero, so nobody can mint badges there any more.",
    adminSupersededStopped: "attester at zero",
    adminSupersededUnknown: "state not readable",
    adminStopped: "Minting stopped: the on-chain attester is zero.",
    adminExceptions: "Exception requests",
    adminNoExceptions: "No open requests.",
    adminTicket: "Ticket",
    adminRequested: "Requested on",
    adminOnChainLimit: "On-chain limit",
    adminNotApproved: "not approved",
    adminMaxUps: "UPs in total",
    adminApprove: "Approve",
    adminChange: "Change limit",
    adminWithdraw: "Withdraw",
    adminReject: "Reject",
    adminRejectConfirm: "Reject the request? The person cannot ask again for 30 days.",
    adminBadge: "Badge of a UP",
    adminSearch: "Search",
    adminOnChain: "On-chain status",
    adminLocal: "Backend status",
    adminReason: "Reason",
    adminRevoke: "Revoke",
    adminReinstate: "Reinstate",
    adminConfirm: "Do you confirm this operation? You will sign it with the owner UP.",
    adminTypeMainnet: "Main network: type MAINNET to confirm.",
    adminTxSent: "Transaction sent.",

    errors: {
      NETWORK: "Could not reach the service. Check your connection and try again.",
      RATE_LIMITED: "Too many requests. Wait a minute and try again.",
      INVALID_UP: "Invalid profile address.",
      NOT_A_UNIVERSAL_PROFILE: "There is no valid profile for this service at this address.",
      INVALID_UP_SIGNATURE: "The profile signature is not valid. The key you used needs permission to sign for the profile.",
      UP_SIGNATURE_WINDOW_EXPIRED: "More than 5 minutes passed before the profile signature. Start again.",
      STATEMENT_EXPIRED: "The statement has expired. Start again.",
      ALREADY_SIGNED: "This statement has already been signed.",
      ALREADY_SUBMITTED: "The signed file has already been sent for this statement.",
      UP_SIGNATURE_REQUIRED: "The profile signature is needed first.",
      CHANNEL_DISABLED: "Signing with CieSign is not enabled on this service.",
      INVALID_P7M: "The file is empty or not a .p7m.",
      CMS_INVALID: "The file is not a valid .p7m. Use the CAdES file created by CieSign.",
      CONTENT_MISMATCH: "The signed file does not contain exactly the statement. Sign the downloaded file without changing it.",
      SIGNATURE_INVALID: "The CIE signature is not valid.",
      CERT_NOT_HOLDER: "The certificate is not a CIE holder's certificate.",
      CERT_POLICY: "The certificate is not a CIE certificate.",
      CERT_KEY_USAGE: "The card's certificate cannot be used for this signature.",
      CERT_INVALID: "The card's certificate is not valid.",
      CERT_EXPIRED: "The card's certificate has expired or is not yet valid.",
      CHAIN_UNTRUSTED: "The certificate was not issued for the CIE.",
      ISSUER_NOT_IN_TRUST_STORE: "The certificate was not issued for the CIE.",
      TAX_CODE_NOT_FOUND: "The certificate does not have the expected CIE format.",
      CERT_REVOKED: "The card's certificate is revoked.",
      CERT_STATUS_UNKNOWN: "The status of the card's certificate is unknown.",
      OCSP_UNAVAILABLE: "The card revocation service is not responding. Try again later with a new statement.",
      OCSP_INVALID: "The revocation check answer is not valid. Try again later.",
      UP_REVOKED: "This profile's badge was revoked by ChainIntegrate: it cannot be renewed.",
      UP_LINKED_TO_ANOTHER_PERSON: "This profile is already linked to another CIE.",
      MIGRATION_OR_EXCEPTION_REQUIRED: "Your CIE is already linked to another profile. Choose \"Move the primary profile\" or \"Additional profile\".",
      NO_PRIMARY_LINK: "An additional profile needs a valid primary profile first.",
      EXCEPTION_REQUIRED: "An additional profile needs an exception approved by ChainIntegrate.",
      EXCEPTION_PENDING: "The exception request is waiting for approval.",
      EXCEPTION_LIMIT_REACHED: "You have reached the number of profiles allowed by the exception.",
      EXCEPTION_WITHDRAWN: "The exception for additional profiles was withdrawn by ChainIntegrate.",
      AGE_NOT_ELIGIBLE: "The service is for adults only.",
      CARD_EXPIRING: "The card expires this month: the badge would expire at once. Use the new card when you have it.",
      NOT_OWNER: "This UP is not the owner of the contract: access denied.",
      ALREADY_SET: "It is already set.",
      ADMIN_LOGIN_REQUIRED: "Session expired: log in again.",
      CHALLENGE_EXPIRED: "The login message expired or was already used: try again.",
      BAD_ORIGIN: "Request from an invalid origin.",
      INVALID_ARGS: "Invalid values.",
      METADATA_FILE_MISSING: "The metadata file is not on the server.",
      EXCEPTION_REJECTED: "The exception request was rejected by ChainIntegrate. You can ask again in 30 days.",
      REQUEST_EXPIRED: "The request has expired or was already used. Try again.",
      INVALID_REQUEST: "Invalid request. Try again.",
      MINT_IN_PROGRESS: "A badge is already being issued for this CIE or this profile. Try again in a few minutes.",
      MIGRATION_TOO_SOON: "You already moved your primary profile in the last 30 days. Try again later.",
      ALREADY_VERIFIED: "This profile already has a valid badge with this card: there is no need to renew it. You can renew it with your new card, when you have it.",
      MINT_FAILED: "The badge could not be issued. ChainIntegrate has been notified: try again later.",
      MINT_RATE_LIMITED: "The service has reached its maximum number of badges for this hour (or today). Your CIE was verified, but the badge was not issued: try again in an hour. ChainIntegrate has been notified.",
      SERVICE_UNAVAILABLE: "The verification service is temporarily unavailable. Try again in a few minutes.",
      SERVICE_BUSY: "Too many verifications are running right now. Try again in a minute with a new statement.",
      INTERRUPTED: "The service restarted during the check. Start again.",
      CHAIN_READ_FAILED: "Reading from the public register failed. Try again.",
      NOT_FOUND: "Statement not found.",
      PAYLOAD_TOO_LARGE: "The file is too large.",
      WALLET_REJECTED: "Cancelled.",
      ADMIN_DEVICE_ONLY: "This can be confirmed only from an administrator device of the account. Try again from that device.",
      WC_REJECTED: "Connection refused in the app.",
      WC_FAILED: "Connecting the app failed. Try again.",
      WC_LOAD_FAILED: "The connection code cannot be loaded. Reload the page and try again.",
      WC_WRONG_CHAIN: "The app is on another network: choose the \"LUKSO\" network in the app and try again.",
      INVALID_NAME: "Invalid name. Write the profile's name, also as name#abcd, or the address.",
      NAME_SEARCH_FAILED: "The search by name is not answering. Try again later, or use the address.",
      WALLET_ERROR: "The app or extension returned an error.",
      NO_EXTENSION: "UP Browser extension not found.",
      NO_ACCOUNT: "No profile selected.",
      WRONG_CHAIN: "The app or extension is on another network: choose the \"LUKSO\" network and try again.",
      DEFAULT: "Unexpected error. Try again; if it persists, contact ChainIntegrate.",
    },

    privacyTitle: "Privacy notice",
    privacySubtitle: `Last updated: ${PRIVACY_DATE_EN}. Covers the UP CIE Link service (up-cie-link.chainintegrate.it), experimental.`,
    privacy: `
      <h2>1 · In short</h2>
      <ul>
        <li>The service reads your CIE certificate only to check it, in memory. Name, surname, tax code and the signed file are <strong>not stored</strong>.</li>
        <li>It keeps a fingerprint of the tax code (HMAC with a secret server key), to allow a single primary profile per person. It is pseudonymised data: legally it is still personal data.</li>
        <li>Only the badge on your profile, with dates and status, goes in the public register (the LUKSO blockchain): no name, tax code or card data. The badge is tied to your profile, though: anyone who knows the profile is yours learns that you have a verified CIE. The badge expires on the first day of the month in which the card expires: it therefore reveals the card's expiry month, which for the CIE is the holder's month of birth (not the day or the year). Anyone can read this register and it is permanent: what is written there cannot be erased.</li>
        <li>No ads, no tracking, no usage statistics, no cookies.</li>
      </ul>
      <h2>2 · Who is responsible</h2>
      <p>ChainIntegrate, services of Simone Cavalletti, which runs the service. Contact, also for every request about your data: ${CONTACTS_EN}.</p>
      <h2>3 · Why, and on what basis</h2>
      <p>To link your profile to your CIE and issue the badge, allowing a single primary profile per person and invalidating the badge if the card's certificate is revoked. Legal basis: your <strong>consent</strong> (Art. 6(1)(a) GDPR), given before signing and revocable at any time (section 7).</p>
      <h2>4 · What we keep</h2>
      <ul>
        <li><strong>Link</strong>: profile address, tax code fingerprint, primary yes/no, verification and expiry dates, status, record code. Until 12 months after the badge stops being valid (expiry, renunciation, invalidation or revocation), then deleted; the tax code fingerprint is deleted when no link is left.</li>
        <li><strong>Certificate reference</strong> (serial number and issuing authority, encrypted): used only for the daily check of the certificate's revocation. Deleted as soon as the badge expires, is invalidated or revoked, or you renounce it.</li>
        <li><strong>Statements</strong>: profile address, mode, dates, outcome. Deleted 7 days after they expire.</li>
        <li><strong>Exception requests</strong>: code, tax code fingerprint, status. Unapproved ones are closed after 30 days.</li>
        <li><strong>Operations log</strong> (date, type of operation, profile address, record code): 12 months.</li>
        <li><strong>E-mails you write to us</strong> (for example for an exception or a question): kept in ChainIntegrate's mailbox, not in the service's database, for as long as needed to answer, at most 12 months.</li>
        <li><strong>Encrypted backups</strong> of the database: up to 14 days, plus one per week for 8 weeks.</li>
        <li><strong>Web server logs</strong>: IP address, date and page requested, for security; deleted after 14 days. Rate limits use the IP in memory only.</li>
      </ul>
      <h2>5 · Who the service talks to, and what they see</h2>
      <ul>
        <li><strong>OCSP service of the Italian Ministry of the Interior</strong> (ocsp.cie.interno.gov.it): our server asks whether your card's certificate is revoked, at the check and then daily. It receives the certificate's serial number and our server's IP, not yours; since the Ministry knows whom each certificate belongs to, it can infer that your card is linked to this service.</li>
        <li><strong>Access point to the public register</strong> (run by ChainIntegrate): our server uses it to read the badges and to record them. It sees the profile addresses.</li>
        <li><strong>The app or extension you choose</strong> (ChainIntegrate Account<span class="outside-app">, LUKSO's UP Browser extension or Universal Profiles app, UP Wallet</span>): signs the statement and the renunciation with your profile, on your device. It is a separate program, with its own notice: <a href="https://account.chainintegrate.it/privacy.html" target="_blank" rel="noopener">ChainIntegrate Account's</a>.</li>
        <li><strong>LUKSO's public profile index</strong> (Envio), only if you search a profile by name on the Verify page: our server does the search. The index receives the name and our server's IP, not yours. The name stays in the server's memory for a minute at most and is not stored.</li>
        <li><strong>Aruba S.p.A.</strong> (Italy), a provider processing data on our behalf: the server the service runs on (database, logs, encrypted backups), the alert e-mails sent to ChainIntegrate and ChainIntegrate's mailbox.</li>
        <li><strong>Anyone reading the public register</strong>: sees the badges of the profiles. If you move your primary profile, the two operations happen close together and may reveal that both profiles belong to the same person.</li>
        <li><strong>Alerts to ChainIntegrate</strong>: for service problems and notable events (for example an exception request) we receive an e-mail with the profile address, never card data.</li>
      </ul>
      <div class="outside-app">
        <p><strong>Only if you use UP Wallet or Universal Profiles on a phone.</strong> The connection between this page and those apps goes through the servers of WalletConnect (Reown, Inc.). If you use ChainIntegrate Account, or a computer extension that connects directly to the page, Reown receives nothing.</p>
        <p>Reown sees the profile address, the network, the IP and the session's technical data. The content of the requests is encrypted between the page and the app, and we send it no usage statistics. It is based in the United States: this data may be processed outside the European Union. According to its <a href="https://reown.com/privacy-policy" target="_blank" rel="noopener">privacy policy</a>, transfers outside the European Economic Area use the mechanisms provided by law.</p>
      </div>
      <h2>6 · What stays in your browser</h2>
      <p>The language and theme you chose, and the number of the statement in progress, at most until it expires (15 minutes), or while the page stays open.<span class="outside-app"> Only if you connect UP Wallet or Universal Profiles on a phone, also the data of that connection, until you press "Disconnect".</span> Nothing else.</p>
      <h2>7 · Your rights</h2>
      <p>Under Regulation (EU) 2016/679 (GDPR) you can ask for access to your data and receive it in a machine-readable format (portability), or for its erasure, from the "My badge" page ("Download my data" gives a JSON file), signing the request with your profile: only whoever controls it can do so. If the profile no longer has a valid badge, the request covers that profile only. Rectification and restriction of processing, and requests from people who no longer have a profile with a valid badge, are made by writing to the contacts in section 2: we will ask for a signature of the profile or, for the data of all your profiles, a signature with your CIE, to be sure the request comes from you. You can withdraw your consent at any time. Erasure invalidates the badges and also deletes the tax code fingerprint: afterwards you could link the CIE again as if for the first time. You can also renounce the badge yourself from the "My badge" page. You can lodge a complaint with the Italian data protection authority (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>). What is in the public register (the badge and its history) cannot be deleted by anyone.</p>
      <h2>8 · Minors and changes</h2>
      <p>The service is for adults only: the age is read from the certificate's tax code, during the check only. If this notice changes, the date at the top changes; previous versions stay in the <a href="https://github.com/ChainIntegrate/up-cie-link/commits/main/frontend/js/i18n.js" target="_blank" rel="noopener">repository history</a>.</p>`,

    guideTitle: "Guide",
    guideSubtitle: "How to verify your identity with ChainIntegrate Account and your Italian electronic identity card.",
    guideSoon: "Verification from the ChainIntegrate Account app is coming and is not available yet. This guide explains how it will work.",
    guide: `
      <h2>1 · In short</h2>
      <p>With the <strong>ChainIntegrate Account</strong> app you link your account to your Italian electronic identity card (CIE). You sign a short statement twice: with the account and with the card. If both signatures are valid, the account receives a <strong>badge</strong>. You do everything on the phone, in about 10 minutes, free of charge.</p>
      <p>The badge is public and says that a person with a valid CIE is behind the account. It contains no name, tax code or card data. On these pages the account is also called "profile".</p>

      <h2>2 · What you need</h2>
      <ul>
        <li>Your <strong>CIE</strong> and its PIN.</li>
        <li>An Android phone with NFC and a screen lock (fingerprint, face or PIN).</li>
        <li>A <strong>ChainIntegrate account</strong>. Today it is created on a computer, with the <a href="https://chromewebstore.google.com/detail/djmmccacningahefoaepjgefdojohmbj" target="_blank" rel="noopener">ChainIntegrate Account extension</a> and an invitation code. The steps are in the <a href="https://account.chainintegrate.it/guida.html" target="_blank" rel="noopener">account guide</a>.</li>
        <li>The <strong>ChainIntegrate Account</strong> app for Android, linked to your account. The app is in closed testing on Google Play:
          <ol>
            <li>write to <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a> with the Google address you use on the phone, to be added to the testers' list;</li>
            <li>with that address, <a href="https://play.google.com/apps/testing/it.chainintegrate.account" target="_blank" rel="noopener">join the test</a>;</li>
            <li><a href="https://play.google.com/store/apps/details?id=it.chainintegrate.account" target="_blank" rel="noopener">install the app from Google Play</a>.</li>
          </ol></li>
        <li>The <strong>CieSign</strong> app, which signs files with the card.</li>
      </ul>
      <p>The verification concerns a person, so it is only for <strong>personal accounts</strong>, not for company ones. ChainIntegrate turns it on: if you do not see it in the app, write to <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>.</p>

      <h2>3 · Verifying your identity, step by step</h2>
      <ol>
        <li><strong>Open the verification</strong>: in the app go to the "Account" page and, in the "Identity" box, press "Verify your identity".</li>
        <li><strong>Connect the account</strong>: press "ChainIntegrate Account" and confirm.</li>
        <li><strong>Choose the mode</strong>: the first time it is "First link". The other two are explained in section 6.</li>
        <li><strong>Give your consent</strong>: read the privacy notice, then press "Prepare the statement".</li>
        <li><strong>Sign with the account</strong>: press "Sign with the profile" and confirm with the phone's lock. You have 5 minutes.</li>
        <li><strong>Sign with the card</strong>: press "Download the statement" and open the file in CieSign, without changing it. Choose the <strong>CAdES (.p7m)</strong> format, hold the card against the phone and enter the PIN.</li>
        <li><strong>Send the signed file</strong>: go back to ChainIntegrate Account, choose the <strong>.p7m</strong> file and press "Send the signed file".</li>
        <li><strong>Wait for the result</strong>: the service checks the signatures and the card, then issues the badge. It usually takes less than a minute.</li>
      </ol>
      <p>The statement is valid for 15 minutes from when you prepare it. If time runs out, start again with a new one.</p>

      <h2>4 · How long it lasts and when it stops being valid</h2>
      <ul>
        <li><strong>Expiry</strong>: the badge expires on the first day of the month in which the card expires. With the new card, repeat the verification on the same account, again with "First link".</li>
        <li><strong>Lost or stolen card</strong>: when you report it, its certificate is revoked. The service checks this every day and invalidates the badge.</li>
        <li><strong>Your own choice</strong>: you can renounce the badge or erase your data at any time.</li>
        <li><strong>Abuse</strong>: ChainIntegrate may revoke a badge. In that case it cannot be renewed.</li>
      </ul>
      <p>A badge that is no longer valid stays visible as a record. Only the state shown on the <a href="/verifica" data-link>Verify</a> page says whether it is valid.</p>

      <h2>5 · Managing the badge and your data</h2>
      <p>In the app, on the "Account" page, press "Manage the verification". <a href="/il-mio-bollino" data-link>My badge</a> opens, where you can:</p>
      <ul>
        <li><strong>download your data</strong>: a copy of what we keep about you;</li>
        <li><strong>erase your data</strong>: this also invalidates the badges linked to your CIE that are still valid;</li>
        <li><strong>renounce the badge</strong>: it cannot be undone. To get it back, repeat the verification with the card.</li>
      </ul>
      <p>Renouncing and erasing are confirmed from an <strong>administrator</strong> device of the account. If this account's badge is no longer valid, the copy and the erasure cover this account only, not the others linked to your CIE.</p>

      <h2>6 · If you have more than one account</h2>
      <p>Each CIE has <strong>one primary profile</strong>. To use another one you have two options:</p>
      <ul>
        <li><strong>Move the primary profile</strong>: the new account becomes the primary one and the old one's badge is invalidated. It can be done once every 30 days. It is also the way to go if you lost access to the old account.</li>
        <li><strong>Additional profile</strong>: add an account and keep the primary one, which must have a valid badge. On the first attempt you get a code: send it to <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>. Once ChainIntegrate approves it, repeat the verification with the same mode. In the public register the two accounts are not linked to each other.</li>
      </ul>

      <h2>7 · Checking someone else's badge</h2>
      <p>On the <a href="/verifica" data-link>Verify</a> page anyone can search for a profile by name or address, without signing in. Names are not unique: choose the profile from the list and check that the address is the right one. The state can be:</p>
      <ul>
        <li><strong>Valid</strong>: you see the verification date, the expiry and whether it is the person's primary profile.</li>
        <li><strong>Expired</strong>: the expiry date has passed.</li>
        <li><strong>Invalidated</strong>: renounced, data erased, moved to another profile, or the card's certificate was revoked.</li>
        <li><strong>Revoked</strong>: revoked by ChainIntegrate.</li>
        <li><strong>No badge</strong>: the profile never received one.</li>
      </ul>

      <h2>8 · Frequently asked questions</h2>
      <ul>
        <li><strong>Can others see who I am?</strong> The badge shows no name, tax code or card data. Anyone who already knows that the account is yours, however, learns that you have a verified CIE.</li>
        <li><strong>Why does it expire on the first of the month?</strong> This way the card's exact date, which would help identify you, is not in the public register.</li>
        <li><strong>My card expires this month.</strong> The badge would expire at once, so it is not issued. Do the verification with the new card.</li>
        <li><strong>Does ChainIntegrate see the card's PIN?</strong> No. You enter it only in CieSign.</li>
        <li><strong>Is it an identity document?</strong> No, and it is not a public service: see the <a href="/note-legali" data-link>legal notes</a>.</li>
      </ul>

      <h2>9 · Common problems</h2>
      <ul>
        <li><strong>The signed file is not accepted</strong>: it must be the <strong>.p7m</strong> created by CieSign in CAdES format, from the downloaded file, unchanged.</li>
        <li><strong>Time ran out</strong>: start again. Have the card and PIN ready before preparing the statement.</li>
        <li><strong>"Too many verifications" or "maximum number of badges"</strong>: the service has limits to protect itself from abuse. Try again after the time shown.</li>
        <li>For anything else: <a href="https://t.me/Simone_1977_2" target="_blank" rel="noopener">Telegram</a> or <a href="mailto:info@chainintegrate.it">info@chainintegrate.it</a>.</li>
      </ul>
      <div class="outside-app">
      <h2>10 · Other programs you can use</h2>
      <p>If you already have a profile in one of these programs, you can use it from the <a href="/collega" data-link>Link</a> page. The steps are the same. The card signs with CieSign, on the phone or on a computer with a reader.</p>
      <ul>
        <li><strong>Universal Profiles</strong>, an app for iPhone and Android (<a href="https://apps.apple.com/app/id6702018631" target="_blank" rel="noopener">App Store</a>, <a href="https://play.google.com/store/apps/details?id=io.universaleverything.universalprofiles" target="_blank" rel="noopener">Play Store</a>): on a phone it opens with a tap.</li>
        <li><strong>UP Browser</strong>, an extension for computers (<a href="https://chromewebstore.google.com/detail/universal-profiles/abpickdkkbnbcoepogfhkhennhfhehfn" target="_blank" rel="noopener">Chrome Web Store</a>).</li>
        <li><strong>UP Wallet</strong>, by ChainIntegrate, as an <a href="https://github.com/ChainIntegrate/up-wallet-android/releases" target="_blank" rel="noopener">Android app</a> or a <a href="https://github.com/ChainIntegrate/up-wallet-extension/releases" target="_blank" rel="noopener">computer extension</a>. The app opens with a tap on the phone, or by scanning a QR code from a computer; the extension is opened on this page with "Connect the active tab's site". To install the app and authorize the key on your profile, follow the <a href="https://crosschain-lukso.chainintegrate.it/up-crosschain-guide.html" target="_blank" rel="noopener">UP Wallet guide</a>, "Tools" section: you need an administration key of the profile usable from a computer. The extension's instructions are on its GitHub page. First read the conditions in the <a href="/note-legali" data-link>legal notes</a>.</li>
      </ul>
      <p>With these programs, renouncing the badge has a small cost, paid by the profile. If you see "The profile signature is not valid", the key used does not have permission to sign for the profile: add it in the settings, or sign in with another key. If the app is on another network, choose the "LUKSO" network.</p>
      </div>`,

    legalTitle: "Legal notes",
    legal: `
      <h2>What the badge states</h2>
      <p>Only that, on the date shown, whoever controlled that profile also signed the same statement with a CIE whose certificate was valid and not revoked. The badge neither contains nor reveals the person's identity.</p>
      <h2>What it is not</h2>
      <ul>
        <li>It is not an identity document and does not replace any identification required by law.</li>
        <li>It is not a public service: it is not run, approved by or connected to the Italian Ministry of the Interior or the State Printing Office (IPZS).</li>
        <li>The signature uses the card's authentication certificate: it is not a qualified digital signature.</li>
      </ul>
      <h2>Experimental service</h2>
      <p>The service is in testing and provided as is, without warranties. ChainIntegrate may revoke a badge in case of abuse. The code is public under the Apache-2.0 licence.</p>
      <h2>Apps and extensions for access</h2>
      <p>The app or extension you connect your profile with is a program separate from this service, with its own conditions. <span class="outside-app">The UP Browser extension and the Universal Profiles app are LUKSO's.</span></p>
      <p class="outside-app">UP Wallet is an open-source project by ChainIntegrate, experimental and provided without warranties. Its key can move the profile's money and digital assets within the permissions you give it: use it only if you know how they work, and with small amounts. Today the app and the extension are downloaded from the project's pages on GitHub; in the future they may also be distributed through the stores.</p>
      <div class="outside-app">
        <h2>Third-party components</h2>
        <p>Only for the connection with a phone app, the page loads two unmodified third-party components: the WalletConnect client of Reown, Inc., under the <a href="/vendor/WALLETCONNECT-LICENSE.md" target="_blank" rel="noopener">WalletConnect Community License</a> (Portions © 2025 Reown, Inc. All Rights Reserved), and qrcode-generator by Kazuhiko Arase (MIT licence). Full list of the bundled packages and their licences: <a href="https://github.com/ChainIntegrate/up-cie-link/tree/main/frontend/vendor" target="_blank" rel="noopener">frontend/vendor</a>.</p>
      </div>`,

    techTitle: "Technical details",
    techSubtitle: "For people who know LUKSO, and for anyone who wants to use the badge in their own application.",
    tech: `
      <h2>In short</h2>
      <p>UP CIE Link links a LUKSO <strong>Universal Profile</strong> (UP) to a CIE: the UP and the card sign the same statement, and the service mints a non-transferable <strong>LSP8</strong> badge to the UP. On the other pages the Universal Profile is called "profile", and the LUKSO blockchain "public register".</p>
      <h2>The contract</h2>
      <ul>
        <li>Network: LUKSO mainnet (chain id 42).</li>
        <li>Address: <a href="https://explorer.execution.mainnet.lukso.network/address/0xc945c5FABBc19dBd04f90a1a4878cfA0F78C5e38" target="_blank" rel="noopener"><code>0xc945c5FABBc19dBd04f90a1a4878cfA0F78C5e38</code></a></li>
        <li>Code: <a href="https://github.com/ChainIntegrate/up-cie-link/blob/main/contracts/contracts/UpCieBadge.sol" target="_blank" rel="noopener">UpCieBadge.sol</a>, verified on the explorer.</li>
        <li>One token per UP; the tokenId is the UP's address. Transfers, burning and operators are disabled.</li>
        <li>On-chain there are only the source, verification date, expiry, status and whether it is the primary UP. No personal data.</li>
      </ul>
      <h2>Using it in your application</h2>
      <ul>
        <li><code>isVerified(address up)</code>: the UP has a valid, unexpired badge.</li>
        <li><code>isVerifiedPrimary(address up)</code>: as above, and it is the person's primary UP. Use it for "one person, one vote".</li>
        <li><code>getAttestation(address up)</code>: source, dates, status and primary UP yes/no.</li>
      </ul>
      <p>Holding the token is not enough: it stays on the UP even when the badge has expired or has been invalidated or revoked. Always check <code>isVerified</code> or <code>isVerifiedPrimary</code>.</p>
      <h2>The signatures</h2>
      <ul>
        <li>The UP signs the statement with the wallet, and the server verifies the signature on the UP with <strong>ERC-1271</strong>: the controller used needs the <strong>SIGN</strong> permission.</li>
        <li>The CIE signs the same text with CieSign (CAdES, .p7m). The server verifies the signature, the certificate chain and the revocation (OCSP).</li>
        <li>The tax code fingerprint (HMAC) stays in the service's database and never goes on-chain.</li>
      </ul>
      <h2>Costs</h2>
      <p>The service pays for minting. Renouncing (<code>renounce()</code>) is a transaction of the UP and needs a little LYX. Downloading or erasing your data only needs a signature.</p>
      <h2>Wallets</h2>
      <p>LUKSO's UP Browser extension and Universal Profiles app, UP Wallet and ChainIntegrate Account. UP Wallet and ChainIntegrate Account announce themselves to the page with EIP-6963; phone apps can also connect through WalletConnect.</p>
      <h2>Documents</h2>
      <p>Analysis, contract, server and security reviews are in the <a href="https://github.com/ChainIntegrate/up-cie-link" target="_blank" rel="noopener">repository</a>. Code under the Apache-2.0 licence.</p>`,
  },
};

const prefs = storage("local");
const fromUrl = new URLSearchParams(location.search).get("lang");
let lang = fromUrl === "en" || fromUrl === "it" ? fromUrl : prefs.get("ucl-lang") === "en" ? "en" : "it";

export const getLang = () => lang;
export function setLang(l) {
  lang = l === "en" ? "en" : "it";
  prefs.set("ucl-lang", lang);
  document.documentElement.lang = lang;
}
export const t = (key) => T[lang][key] ?? T.it[key] ?? key;
// Unknown codes show the generic message followed by the technical code, so a screenshot is enough to diagnose.
export const errorText = (code) => T[lang].errors[code] ?? `${T[lang].errors.DEFAULT} (${code ?? "?"})`;
export const hasErrorText = (code) => code in T.it.errors;
export const allKeys = () => ({ it: T.it, en: T.en });
export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : "it-IT", { day: "numeric", month: "long", year: "numeric" }) : "—";
