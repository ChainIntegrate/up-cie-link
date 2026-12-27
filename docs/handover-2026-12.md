# UP CIE Link — passaggio di consegne (2026-12-27)

Documento per riprendere il lavoro in una nuova chat che non ha letto le precedenti. Legenda:
**[verificato]** = controllato il 2026-12-27 sul repository, su GitHub o su un output del server incollato
dall'owner; **[dall'owner]** = detto dall'owner in chat, non controllabile da qui; **[supposto]** = mia deduzione.
Nessuna password, chiave privata, seed o token è scritta qui: solo dove si trovano.

Prima di tutto leggere `CLAUDE.md` (regole di lavoro), poi `README.md` e `docs/operations.md` (riferimento operativo).

## 1. Obiettivo e a chi serve

Collegare una Universal Profile (UP) LUKSO a una Carta d'Identità Elettronica italiana (CIE): la UP e la CIE firmano
lo stesso enunciato, il servizio verifica firma, catena e revoca (OCSP), e conia sulla UP un **bollino LSP8 non
trasferibile**. Sulla blockchain non va nessun dato personale (solo bollino, data di verifica, scadenza arrotondata al
mese, UP principale sì/no). Serve a:
- persone con una UP che vogliono mostrare "dietro questo profilo c'è una persona con una CIE valida";
- dApp e contratti che vogliono filtrare con `isVerified(up)` / `isVerifiedPrimary(up)` ("una persona, un voto").

Servizio sperimentale di ChainIntegrate (Simone Cavalletti), gratuito, codice aperto (Apache-2.0). Non è un servizio
pubblico né un documento d'identità (mai scrivere "ufficiale" o "riconosciuto dallo Stato").

## 2. Stato attuale

**Live su LUKSO mainnet dal 2026-10-27** [verificato: `contracts/deployments/luksoMainnet.json`, README].
- Contratto `0xc945c5FABBc19dBd04f90a1a4878cfA0F78C5e38`, blocco 8661334, owner UP ChainIntegrate
  `0x4a2605796e0d91A9667d6E30365aEEC384C48c27`, attestatore `0x8F42E3A2a23DE54a8DFa94502f344Cb81062723a`.
- Sito `https://up-cie-link.chainintegrate.it` (pagine: Home, Collega, Verifica, Il mio bollino, Guida, Privacy,
  Note legali, admin non nel menu).
- `main` su GitHub = `b6480e0` [verificato]. Test: backend 136 passati, contratti 28 passati [verificato il
  2026-10-28 nel container di allora; non rieseguiti oggi: il container attuale non ha le dipendenze installate].

**Provato dall'owner su dispositivi reali** [dall'owner]:
- mainnet 2026-10-27: bollino principale; UP aggiuntiva da telefono con eccezione approvata dalla pagina admin;
- pagina admin in mainnet: metadati e Paternità (LSP4Creators, LSP12IssuedAssets) "impostato"; Universal Everything
  mostra nome, immagine e Creators con spunta verde;
- testnet (prima del passaggio): collegamento con CIE reale e CieSign, rinuncia, scarico e cancellazione dati,
  nuovo collegamento dopo la cancellazione, UP Wallet da computer (QR) e tutto dal telefono Android;
- app ufficiale LUKSO "Universal Profiles" (telefono): collegamento e firma della UP accettati in mainnet il
  2026-10-27; **il conio attraverso quest'app non è stato provato** (la UP di prova era la terza della stessa CIE);
- dal computer il QR per l'app LUKSO non funziona: per questo il pulsante compare solo sul telefono;
- anteprima dei link (Open Graph), guida, logo LUKSO nel footer, link agli store: visti online dall'owner.

**Non fatto / non provato**:
- verifica Blockscout completa: oggi *partial match* (sorgente mostrato con un vecchio commento; bytecode identico);
- conio con l'app LUKSO; nessun utente esterno finora [dall'owner, 2026-12-18];
- fase 4 (app Android con firma NFC della CIE): da fare; canale "raw" spento (`ALLOW_RAW_CHANNEL=false`);
- altri eID europei: solo esplorazione (un tester con patente con firma non è riuscito ad attivarla).

## 3. Lavori aperti, in ordine di priorità

PR aperte: **nessuna** su `ChainIntegrate/up-cie-link` né su `ChainIntegrate/Cross_Chain` [verificato].

1. **Guasto OCSP del Ministero (in corso).** Il certificato HTTPS di `ocsp.cie.interno.gov.it` è scaduto il
   2026-12-16 09:23 UTC (emesso da Actalis per IPZS) [verificato dall'output dell'owner sulla VPS, 2026-12-18]. Effetto:
   ogni richiesta OCSP fallisce, il ricontrollo giornaliero non invalida nulla, **i nuovi collegamenti sono rifiutati**
   (fail-closed). Decisione: **attendere** il rinnovo (nessun utente attivo). Controllo sulla VPS:
   `echo | openssl s_client -connect ocsp.cie.interno.gov.it:443 -servername ocsp.cie.interno.gov.it 2>/dev/null | openssl x509 -noout -dates`
   — risolto quando `notAfter` è futuro; poi il riepilogo giornaliero deve mostrare il ricontrollo con 0 unavailable.
   Il monitor manda una sola mail (al 3° giorno) e nessuna quando torna. Stato oggi: non so se è già stato rinnovato.
2. **Migliorie OCSP proposte, non decise** (chiedere all'owner prima di toccare il codice):
   - A: mail anche quando l'OCSP torna a rispondere;
   - B: con l'OCSP giù, avviso all'inizio della pagina Collega (oggi l'errore arriva solo dopo firma UP e CieSign);
   - C: nel log il tipo di errore OCSP (TLS scaduto, timeout, HTTP…), mai il numero di serie. Oggi
     `backend/src/cie/ocsp.js` riduce tutto a `OCSP_UNAVAILABLE`.
   Strada esaminata e non scelta: passare l'OCSP in HTTP semplice (la risposta è firmata e verificata, ma il numero di
   serie viaggerebbe in chiaro). In HTTP `GET /` risponde 302; una vera richiesta OCSP in HTTP non è stata provata.
3. **Verifica completa su Blockscout** quando il loro servizio di verifica risponde (il 2026-10-27 dava "verifier
   service connection"). Procedura in `contracts/README.md` (export Standard JSON, licenza Apache-2.0).
4. **Inserire UP CIE Link nella home di ChainIntegrate.** Una versione dell'`index.html` con la riga del progetto era
   stata preparata il 2026-10-27 ma **non esiste più** (era nel container di allora). L'owner ritiene che il progetto
   vada ora inserito nel **nuovo sistema di account** di ChainIntegrate [dall'owner, 2026-12-27; non conosco quel
   sistema]. Testo usato allora (IT): "Collega la tua Universal Profile alla Carta d'Identità Elettronica: un bollino non
   trasferibile mostra che dietro la UP c'è una persona con una CIE valida, senza nome, codice fiscale o dati della carta
   on-chain. Non è un servizio pubblico." Etichetta "Sperimentale · open source"; pulsanti "Prova UP CIE Link" e
   "Codice su GitHub".
5. **Branch obsoleto in Cross_Chain** `claude/kind-mayer-ijya65`: contiene solo una nota aggiunta e poi tolta
   (differenza nulla con `main`) [verificato]. Da cancellare **dall'owner** sulla pagina dei branch di GitHub (il proxy
   delle sessioni cloud non permette di cancellare branch).
6. Più avanti: `NOTIFY_EACH_LINK=false` quando i collegamenti aumentano; backup esterni (UCL-25) quando gli utenti
   saranno "in numero discreto"; passaggio a Ubuntu 24.04 prima della fine del supporto standard (aprile 2027,
   UCL-43); fase 4 (app Android NFC).

## 4. Decisioni prese (e strade scartate)

- **Firma congiunta** UP + CIE sullo stesso testo; CIE via CieSign (`.p7m` CAdES). Scartato (archivio
  `docs/archivio/00-analisi-v1-eudi.md`): partire dal wallet EUDI.
- **Una persona, una UP principale** (D3): impronta HMAC del codice fiscale con segreto del server; migrazione (vecchio
  bollino invalidato, una volta ogni 30 giorni) o UP aggiuntiva con **eccezione** approvata dall'owner (default 1).
- **Scadenza** = primo giorno del mese in cui scade la carta (non rivela la data di nascita). Motivo on-chain di
  invalidazione sempre generico `INVALIDATED` (una carta rubata non si vede).
- **Nessun burn**: il token resta sul profilo come traccia; si filtra solo con `isVerified`. Token ID = indirizzo
  della UP (ricollegare riattiva lo stesso token). Revoca dell'owner = stato `Revoked`, non rinnovabile finché non si
  sblocca.
- **OCSP fail-closed** alla verifica; nel ricontrollo un OCSP irraggiungibile non invalida nulla (B2).
- **Firmatario separato** (UCL-08): chiave dell'attestatore, `UNIQ_PEPPER`, `CERT_REF_KEY` in un processo systemd senza
  rete, con limiti; il backend si rifiuta di partire con segreti nel suo `.env`.
- **Mainnet** (2026-10-27): testnet abbandonato (A1), deploy normale senza Nick factory (A2), stessa chiave
  dell'attestatore del testnet (A3, UCL-48 accettato), 5 LYX iniziali sull'attestatore (M1), database testnet cancellato
  senza copie (M2), paternità dalla pagina admin (M3), pochi minuti di fermo senza avviso (M4).
- **Metadati** serviti dal nostro dominio, niente IPFS.
- **Wallet**: computer = estensione UP Browser + UP Wallet con QR; telefono = app LUKSO Universal Profiles (in evidenza)
  + UP Wallet. Pagina admin solo da computer con l'estensione. WalletConnect con il client Reown vendorizzato (SRI,
  telemetria spenta); progetto Reown condiviso con Cross_Chain.
- **HTTP/2** non attivato (vale per tutti i siti del server con l'nginx attuale). **Backup esterni** rinviati (UCL-25).
- Informativa privacy datata 27 ottobre 2026; e-mail che le persone ci scrivono: massimo 12 mesi.
- Nessuna clausola "non è consulenza legale" nel repository (richiesta dell'owner).
- Logo LUKSO nel footer, con nota in `NOTICE` (nessuna approvazione implicita).

## 5. Cose in attesa

| Cosa | Da chi | Per cosa |
|---|---|---|
| Rinnovo del certificato HTTPS di `ocsp.cie.interno.gov.it` | Ministero dell'Interno / IPZS | riprendere i collegamenti e il ricontrollo revoche |
| Servizio di verifica di Blockscout | LUKSO / Blockscout | verifica completa del sorgente |
| Decisione su migliorie A/B/C | owner | vedi §3.2 |
| Home ChainIntegrate nel nuovo sistema di account | owner | §3.4 |
| Cancellazione del branch `claude/kind-mayer-ijya65` | owner | §3.5 |
| UCL-42: copia di lavoro Windows con CRLF (`git rm --cached -r .` poi `git reset --hard`, o un clone nuovo) | owner | fine riga coerenti |
| Rinnovo TLS del nostro sito (certbot, scadenza 2027-01-13, rinnovo automatico) [supposto che funzioni: non verificato] | server | controllare dopo metà gennaio |
| Tester con altri eID europei | community | fase "EU eID" |

## 6. Repository, server e comandi

- **Repository**: `github.com/ChainIntegrate/up-cie-link`, si lavora su **`main`** (regola del progetto). Il nome
  `ChainIntegrate/eudi-up-verify` reindirizza allo stesso repository (stesso id GitHub) [verificato].
- **Struttura**: `contracts/` (Hardhat 3), `backend/` (Node/Express), `signer/` (firmatario), `frontend/` (pagine
  statiche), `deploy/` (PM2, systemd, nginx), `spike/`, `docs/` (italiano; `docs/audit/` con i tre audit e il
  tracciamento UCL-01…54).
- **Server**: VPS di ChainIntegrate presso Aruba (indirizzo e accesso SSH nel gestore di password dell'owner). Codice
  `/var/www/up-cie-link`, utente `up-cie-link`, database `/var/lib/up-cie-link/`, backup `/var/backups/up-cie-link/`,
  firmatario `/opt/up-cie-link-signer` con segreti in `/etc/up-cie-link/signer.env` (root 600). Dettagli in
  `docs/operations.md` §1.
- **Dove sono i segreti**: chiave dell'attestatore, `UNIQ_PEPPER`, `CERT_REF_KEY` → `/etc/up-cie-link/signer.env` e
  copia fuori dal server (gestore di password); URL e chiave del nodo RPC → `backend/.env` e `backend/monitor.env` sul
  server e gestore di password; credenziali SMTP → `backend/.env`; chiave privata age dei backup → fuori dal server;
  chiave di deploy e RPC per Hardhat → segreti di GitHub Codespaces; accesso alla UP owner → estensione UP Browser
  dell'owner. Non scrivere mai nel repository IP, utente SSH, versioni esatte, altri progetti del server, dominio del
  nodo RPC.
- **Aggiornare il sito** (sulla VPS, un comando alla volta):
  `cd /var/www/up-cie-link && sudo -u up-cie-link -H git pull --ff-only && sudo -u up-cie-link -H git log --oneline -1`;
  se cambia il backend: `sudo -u up-cie-link -H pm2 reload up-cie-link` (e `npm ci --omit=dev` se cambia il lock);
  il frontend e il monitor non richiedono riavvii; se cambia `signer/`: reinstallare da un clone nuovo (§2.3b di
  `docs/operations.md`).
- **Contratti**: deploy e verifica da Codespaces (`npm run deploy:<net>`, `npm run verify:<net>`, mainnet con
  `CONFIRM_MAINNET=yes`); `contracts/deployments/<rete>.json` è la fonte di verità e va committato.
- **Controlli utili**: `node src/monitor.js --dry-run` in `backend/` come utente del servizio; log con
  `pm2 logs up-cie-link --lines 50 --nostream`; firmatario con `journalctl -u up-cie-link-signer`.
- **Ambiente cloud** `up-cie-link` (account dell'owner): creato il 2026-12-18 per raggiungere
  `ocsp.cie.interno.gov.it`; da tenere o cancellare nelle impostazioni. Da quel cloud estero il server del Ministero non
  completa la connessione TLS [verificato], probabilmente per un filtro sugli IP non italiani [supposto].

## 7. Collegamenti con gli altri progetti ChainIntegrate

- **Cross_Chain** (`github.com/ChainIntegrate/Cross_Chain`): pagina web UP Wallet e guida cross-chain
  (`crosschain-lukso.chainintegrate.it/up-crosschain-guide.html`, sezione "Strumenti"), da cui UP CIE Link rimanda per
  preparare l'app. Stesso progetto Reown (WalletConnect Project ID pubblico) e stessi file vendorizzati del client.
- **up-wallet-android** (`github.com/ChainIntegrate/up-wallet-android`): app Android, prototipo 0.9.x fuori dal Play
  Store, "wallet del manutentore, a proprio rischio"; ultima release vista `v0.9.4` [verificato il 2026-10-28].
- **Home ChainIntegrate** (`www.chainintegrate.it`): elenca i progetti live; UP CIE Link non c'è ancora (§3.4).
- **Nodo RPC LUKSO** di ChainIntegrate: usato dal backend con una chiave dedicata.
- Esiste anche `ChainIntegrate/up-onboarding` [supposto: visto solo nel nome di un commit di Cross_Chain].

## 8. Problemi noti e cose da non toccare

- OCSP del Ministero giù (§3.1): non cambiare il trasporto OCSP senza decisione dell'owner.
- **Non modificare i metadati** in `frontend/metadata/` senza poi "Aggiorna i metadati" dalla pagina admin (hash
  on-chain); mantenere il dominio finché esistono bollini.
- **Non sovrascrivere** `/etc/nginx/sites-available/up-cie-link` con il template (modificato da certbot): confrontare e
  riportare a mano.
- **Non cambiare `UNIQ_PEPPER`/`CERT_REF_KEY`**: romperebbe "una persona, una UP" e il ricontrollo revoche (il backend
  confronta il pepper check `dcdf…0121`).
- Il firmatario si reinstalla solo da un clone nuovo, mai da `/var/www`.
- `docs/audit/README.md` (UCL-43) riporta la versione esatta del sistema operativo del server: contrasta con la regola
  "niente versioni esatte nel repository"; da valutare con l'owner [segnalazione, non modificato].
- Riepilogo giornaliero: i conteggi "lasciati a metà" sono differenze sulla finestra di 24 ore (minimo zero).
- `security.txt` scade il 2027-10-19.

## 9. Come preferisce lavorare l'owner

- Conversazione e documenti in **italiano**, commit e README in **inglese**; niente identificativi di modello nei
  commit.
- **Discutere e confermare prima di implementare**; il silenzio non è un sì: ripetere le domande non risposte.
  Proposte numerate (es. M-1, M-2, A/B/C) con una raccomandazione; l'owner conferma per codice.
- Dire chiaramente cosa è verificato e cosa no; non dichiarare provato ciò che ha provato solo un test automatico.
- **Comandi per la VPS uno alla volta**, con cosa aspettarsi in uscita; l'owner incolla l'output.
- Prima di ogni commit `git status`: niente `.env`, `.db`, `.p7m`.
- Mai dati sensibili del server o di altri progetti nel repository; mai segreti in chat.
- Prova di persona sui dispositivi reali (computer, telefono Android, app LUKSO) e riferisce; apprezza screenshot e
  verifiche visive prima del rilascio.
- Testi per i social: brevi, in inglese per la community LUKSO, in italiano per LinkedIn; niente toni promozionali
  eccessivi.

## File non salvati nei repository

Nessuno [verificato il 2026-12-27]: nessuna modifica locale, nessuno stash, nessun branch locale non inviato, nessun
task programmato, nessuna PR seguita. Andati persi con un cambio di container (non recuperabili da qui): la bozza
dell'`index.html` della home ChainIntegrate (§3.4) e i cloni di consultazione di `up-wallet-android` e del pacchetto
`@lukso/up-modal`.
