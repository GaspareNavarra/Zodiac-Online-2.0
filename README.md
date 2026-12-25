# Oroscopo App

PWA mobile che mostra l'oroscopo giornaliero, settimanale, mensile e annuale di onlyoroscopo.com, con classifica dei segni, cielo del momento e scheda di ogni segno, e una grafica che puoi personalizzare.

## Avvio

```
npm start        # oppure: node server.js
```

Apri http://localhost:3000. Serve solo Node 18 o più recente, senza dipendenze.

## Come funziona

- `server.js` legge i dati contenuti nelle pagine del sito, senza eseguirne il codice. L'elenco dei 12 segni (testo e valutazioni) arriva con una sola richiesta per periodo e viene salvato in `data/` (`latest.json` per il giornaliero, `settimanale-latest.json` ecc. per gli altri, più un archivio).
- Il dettaglio di un segno (amore, lavoro, fortuna, consiglio, affinità, cielo) e la sua scheda si scaricano solo quando apri quel segno e restano in memoria.
- I dati si rinnovano dopo un'ora e allo scoccare della mezzanotte. Se il sito non risponde, l'app mostra gli ultimi salvati con un avviso.
- Se il sito cambia di nuovo struttura, il punto da aggiornare è in `server.js`: `LIST_PAGES`, `fetchList`, `fetchDetail` e `fetchProfile`.
- La webapp chiama `/api/oroscopo?period=giornaliero|settimanale|mensile|annuale` per l'elenco, aggiunge `&sign=ariete` per il dettaglio e `&when=prima|ora|dopo` per ieri, oggi e domani (o settimana e mese); `/api/segno?sign=ariete` dà la scheda del segno. Il service worker tiene in cache l'ultima versione, così l'app si legge anche offline.

## Personalizzare la grafica

- **Dall'app**: tocca il pulsante con la tavolozza in alto a destra. Puoi scegliere tra 6 temi, cambiare i 5 colori, il tipo di carattere, lo stile delle valutazioni, la dimensione del testo, l'arrotondamento e il cielo stellato. Le scelte si salvano nel browser. Con "Copia tema" e "Incolla tema" le passi da un dispositivo all'altro.
- **Dal codice**: i valori di partenza sono in `public/theme.css`, il layout è in `public/app.css` e i temi predefiniti stanno in `PRESETS` dentro `public/app.js`.
- **Icone**: cambia i colori in cima a `tools/make-icons.js` e lancia `npm run icons`.

## Installarla sul telefono (PWA)

Il browser permette di installare una PWA solo su **HTTPS** oppure su `localhost`. Hai due strade:

1. **Pubblicarla online** su un servizio che esegue Node (Render, Railway, Fly.io, un VPS…): il server è già pronto e usa la variabile `PORT`.
2. **Provarla al volo** con un tunnel HTTPS verso il PC, per esempio `npx cloudflared tunnel --url http://localhost:3000`, e aprire sul telefono l'URL che ti dà.

Poi: Android/Chrome → menu → *Installa app*. iPhone/Safari → Condividi → *Aggiungi alla schermata Home*.

L'app installata si aggiorna da sola: a ogni apertura, e quando torna in primo piano, prende l'ultima versione pubblicata. Va reinstallata solo per cambiare l'icona o il nome sulla schermata Home.
