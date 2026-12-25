# Diet Planner — PWA local-first

Applicazione statica, mobile-first, per programmare i pasti, sostituire le ricette e creare automaticamente la lista della spesa.

## Funzioni disponibili

- **Oggi**: 6 occasioni alimentari (colazione, pranzo, dolcetto, merenda, cena, dolcetto), ingredienti e nutrienti.
- **Settimana**: piano da lunedì a domenica e somma delle calorie rispetto al budget.
- **Ricette**: 62 ricette/alternative importate dal ricettario originale con ingredienti, quantità, tempi e valori nutrizionali stimati.
- **Sostituzioni**: cambia un pasto e aggiorna automaticamente calorie e spesa.
- **Obiettivi**: imposta calorie medie giornaliere e proteine; calcola BMR (Mifflin–St Jeor) e TDEE indicativo, se inserisci il profilo.
- **Calorie flessibili**: sposta calorie da un giorno all'altro mantenendo lo stesso budget settimanale.
- **Adattamento grammature**: varia pasta, riso, patate, legumi e altre fonti entro intervalli realistici; lascia fissi dolci, colazioni, verdure e ingredienti personalizzati. Segnala gli scarti non compensabili.
- **Spesa**: ingredienti aggregati con quantità in dispensa e acquisti già effettuati.
- **Backup**: esportazione/importazione JSON dei dati locali.

## Avvio e pubblicazione

La PWA è un sito statico: nessun npm, backend, database cloud o chiave API.

1. In GitHub, apri **Settings → Pages**.
2. In **Build and deployment**, seleziona **GitHub Actions**. È già presente il workflow `.github/workflows/pages.yml`.
3. Apri **Actions** e verifica che la distribuzione GitHub Pages sia andata a buon fine. Se necessario, esegui manualmente il workflow “Deploy Diet Planner to GitHub Pages”.
4. Apri `https://fabrizioschembari.github.io/Diet-planner/` con Safari su iPhone.
5. Condividi → **Aggiungi alla schermata Home**.

**Alternativa più semplice:** in Settings → Pages scegli **Deploy from a branch**, `main`, cartella `/(root)`; in quel caso il workflow Actions non è necessario.

## Privacy e limiti

I dati personalizzati sono salvati in **IndexedDB** sul telefono. Il repository pubblico contiene soltanto ricette generiche e il piano iniziale, non informazioni mediche, peso registrato o anamnesi. Non sono presenti analisi, account, tracker o endpoint cloud.

⚠️ Il salvataggio locale non sostituisce un backup. Usa **Obiettivi → Esporta backup JSON** e conserva periodicamente il file in File o iCloud Drive. L'archivio di Safari e quello dell'app installata possono essere distinti; importa il backup nell'ambiente effettivamente usato.

Le calorie e i macronutrienti sono **stime** fornite dal ricettario di partenza, non dati certificati per tutti i prodotti. Mancano valori sistematici dei grassi saturi. Le indicazioni energetiche non sostituiscono la valutazione di un professionista abilitato.

## Sviluppo

Prima versione in HTML/CSS/JavaScript nativi, senza build: la distribuzione pubblica carica direttamente `index.html`, `manifest.webmanifest`, `sw.js` e `icon.svg`.
