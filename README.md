# agosteeno Lab

Esperimenti interattivi statici, pubblicati con GitHub Pages.

## Struttura

    lab-blog/
    ├── assets/
    │   └── css/
    │       └── common.css
    ├── linear-vs-logarithmic/
    │   ├── index.html
    │   ├── app.js
    │   ├── style.css
    │   └── data.js
    ├── market-weight-vs-equal-weight/
    │   ├── index.html
    │   ├── app.js
    │   └── style.css
    └── README.md

Ogni esperimento vive nella propria directory e usa index.html, app.js, style.css e, quando serve, data.js. Gli stili condivisi stanno in assets/css/common.css. I percorsi tra directory sono relativi, così ogni esperimento resta statico e portabile.

## Convenzioni

- HTML per contenuti e struttura; JavaScript per interazioni e calcoli; CSS specifico per la presentazione del singolo esperimento.
- Dati separati dalla logica quando hanno una consistenza propria.
- Nessun framework, backend o processo di build: bastano file statici.
- Conservare identità grafica, spiegazioni, fonti e limiti metodologici dell'esperimento.

## Linear vs Logarithmic

Aprire linear-vs-logarithmic/index.html nel browser. Su GitHub Pages l'indirizzo previsto è:

<https://agosteeno.github.io/lab-blog/linear-vs-logarithmic/>

Il dataset contiene le chiusure annuali nominali dell'S&amp;P 500 dal 1957 al 2025, senza dividendi né inflazione. La pagina confronta due periodi di pari durata su scala lineare e logaritmica.

## Market Weight vs Equal Weight

Aprire market-weight-vs-equal-weight/index.html nel browser. Su GitHub Pages l'indirizzo previsto è:

<https://agosteeno.github.io/lab-blog/market-weight-vs-equal-weight/>

Scenario didattico con sei società immaginarie. I controlli confrontano distribuzione dei pesi, concentrazione delle prime tre società, rendimento simulato e ripartizione geografica iniziale.
