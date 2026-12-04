# Fix Cleaning – website

Exacte kopie van fixcleaning.nl, gebouwd met [Astro](https://astro.build) en gepubliceerd via GitHub Pages.

## Publiceren
Elke push naar `main` bouwt de site en zet hem online (zie `.github/workflows/deploy.yml`).
Eénmalig instellen: **Settings → Pages → Source: GitHub Actions**.

Adres: https://buraks1990.github.io/fixcleaning/

## Waar staat wat
- `src/inhoud/<pagina>/main.html` – de inhoud (tekst, foto's) van elke pagina
- `src/inhoud/<pagina>/head.html` – titel en omschrijving voor Google
- `src/parts/header.html` en `src/parts/footer.html` – menu en footer (voor alle pagina's)
- `public/_astro/` – opmaak (CSS), lettertypes en foto's
- Nieuwe pagina? Maak een nieuwe map in `src/inhoud/` met `head.html`, `main.html` en `opties.json`.

## Offerteformulier
Het formulier verstuurt naar `/verzenden.php`. GitHub Pages kan geen PHP uitvoeren, dus op
GitHub Pages werkt versturen niet. Op een webhost met PHP (zoals de huidige van fixcleaning.nl) wel.
Alternatief: een dienst als Formspree; vervang dan `action="/verzenden.php"` in de `main.html`-bestanden.

## Eigen domein
Voor fixcleaning.nl zelf: zet in de workflow bij `npm run build` de omgevingsvariabele `BASE_PATH: /`,
voeg het domein toe in Settings → Pages en zet een bestand `public/CNAME` met `fixcleaning.nl`.

## Lokaal
```bash
npm install
npm run dev
```
