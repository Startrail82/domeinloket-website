# Beheer van de website

Korte handleiding. Ze groeit mee met de site.

## Wat is dit

Een statische Astro-site (nl en en). Er draait niets op de server behalve bestanden. Zoeken en registreren van domeinnamen komt later via de app; tot dan toont de home "Binnenkort beschikbaar".

## Lokaal bekijken

```
npm install
npm run dev
```

## Een pagina of tekst aanpassen

- Interface-teksten staan in `src/i18n/ui.ts`, per taal. Pas altijd beide talen aan.
- Pagina's staan in `src/pages/[lang]/`. Een nieuwe pagina krijgt een nl- en en-versie via dezelfde `[lang]`-map.
- Bedrijfsgegevens en merknaam staan op een plaats: `src/data/company.ts`.
- Kleuren en lettertypes staan in `src/styles/tokens.css`.

## Uitrollen

Er is enkel een productie-omgeving. Een merge op `main` bouwt de site en rolt meteen uit. Je kan de uitrol ook met de hand starten: in GitHub bij Actions, "Build en uitrol", Run workflow.

In de GitHub Environment `production` zijn nodig:

- Variabelen: `SITE_URL` (`https://www.domeinloket.be`, met `https://`, zonder slash op het einde), `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_WEB_PATH` (map van de webroot, relatief aan de homemap), `GA_MEASUREMENT_ID` (optioneel, GA4-meet-ID; standaard G-9WCRNXQZNN, zie `src/data/analytics.ts`)
- Geheimen: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`

Na de upload test de workflow of `/nl/`, `/en/` en `/nl/contact/` antwoorden met 200.

## Prijzen

De home toont de prijzen uit `prijzen.json` in de webroot. Dat bestand komt niet uit GitHub: een nachtelijke taak op de hosting haalt het uit de publieke feed van de app (`/api/public/v1/prijzen`). De site rekent zelf nooit prijzen uit. Zonder `prijzen.json` toont de site "prijs volgt". De uitrol (rsync) laat `prijzen.json` met rust.

De uitrol zet `scripts/prijzen-ophalen.sh` zelf in `/data/sites/web/bluelightone/prijzen-cron/` op de hosting. Eenmalig voeg je enkel deze nachtelijke cron toe (SSH-crontab):

```
0 3 * * * /bin/sh /data/sites/web/bluelightone/prijzen-cron/prijzen-ophalen.sh /data/sites/web/bluelightone/subsites/domeinloket.be >> /data/sites/web/bluelightone/prijzen-cron/log.txt 2>&1
```

Handmatig testen: voer het script met dezelfde twee argumenten uit. Mislukt het ophalen, dan blijft het vorige `prijzen.json` staan.

## Terugdraaien

Start de workflow opnieuw op een eerdere commit, of zet die commit terug via een pull request.

## Nog te doen

- Domeinzoeker en bestellen: doorverwijzen naar de app zodra die live is.
- Prijzen uit de feed van de app (komt in een latere stap).
- Juridische links (voorwaarden, privacy, cookies) naar de app.

## Domeinen en redirects

De canonieke site is `https://www.domeinloket.be`. `public/.htaccess` stuurt alle andere hostnamen (domeinloket.be zonder www, domeinloket.com) en http door naar die adressen. Dat werkt enkel als in Combell elk van deze domeinen naar dezelfde webroot (`subsites/domeinloket.be`) wijst, en als `www.domeinloket.be` als hostnaam bij die site staat.

## Cookiebanner en Google Analytics

- De banner staat in `src/components/CookieBanner.astro` en wordt in `Base.astro` geladen. De keuze staat in localStorage (`dl_consent_v1`), niet in een cookie.
- Google Consent Mode v2: alle signalen starten op "denied". Het script van Google (gtag.js) wordt pas geladen nadat een bezoeker "Alles accepteren" kiest. Bij intrekken worden de `_ga`-cookies opgeruimd en laadt de pagina opnieuw.
- Link "Cookie-instellingen" in de footer opent de banner opnieuw.
- Het meet-ID staat in `src/data/analytics.ts` en is te overschrijven met de variabele `GA_MEASUREMENT_ID`.
- Het cookiebeleid staat in `src/content/juridisch/{nl,en}/cookies.md`.
