# Kotisivun muokkaaminen Sanityssa

## Avaa muokkausnäkymä

1. Avaa sivuston Sanity Studio osoitteessa `/studio` (paikallisessa kehityksessä `http://localhost:3000/studio`).
2. Kirjaudu Sanity-tunnuksellasi. Tilaa Elämään -organisaation ylläpitäjä voi lisätä tarvittaessa muita käyttäjiä.
3. Valitse vasemmalta **Etusivu** tai jokin oma sivu. Etusivun osiot ovat erillisissä muokkausnäkymissä. **Palvelut**, **Minusta**, **Yhteydenotto** ja **Asiakaspalautteet** ovat omia sivujaan, joiden tekstit, kuvat ja hakukonekuvaukset voi muokata erikseen.

## Muokkaa tekstiä tai kuvaa

- Valitse vasemmasta valikosta muokattava osio. Sivuston tiedot ja valikot, etusivun sisällöt sekä kuvat on jaettu omiin näkymiinsä.
- Muuta tekstiä suoraan kentässä. Otsikoissa rivinvaihto tekee uuden rivin.
- Kuvan voi vaihtaa valitsemalla kuvan ja lataamalla uuden tai valitsemalla Sanityyn jo ladatun kuvan. Täytä aina myös **Kuvan kuvaus**; sitä käytetään ruudunlukijoissa.
- Kuvan rajauspistettä voi siirtää kuvan hotspot-työkalulla. Korttien, palveluiden, kysymysten ja kuvien järjestystä voi muuttaa vetämällä.
- Tallenna muutos **Publish / Julkaise** -painikkeella, kun haluat sen näkyviin julkiselle sivulle. Keskeneräinen luonnos ei näy tavallisille kävijöille.

## Muokkaa erillisiä sivuja

- Valitse vasemmalta **Palvelut**, **Minusta**, **Yhteydenotto** tai **Asiakaspalautteet**. Jokaisella sivulla on omat sisältönsä, eikä niiden muokkaaminen muuta etusivua.
- Sivun sisältöön kuuluvat otsikot, tekstit, kuvat, palvelupaketit tai asiakaspalautteet. Avaa **Hakukonenäkyvyys**-välilehti, jos haluat muuttaa selaimen otsikkoa tai hakukonekuvausta.
- **Portfolio** on valikossa tulevaa sisältöä varten.

## Esikatsele ennen julkaisua

1. Avaa Studio-valikosta **Presentation**- tai esikatselutyökalu.
2. Esikatselutyökalussa voi siirtyä etusivun lisäksi erillisille sivuille. Muutokset näkyvät luonnoksina reaaliajassa ennen julkaisua.
3. Klikkaa esikatselussa muokattavaa tekstiä, jos haluat siirtyä vastaavaan kenttään. Kaikki kuvat ja tekstit voi aina muokata myös niiden omilta välilehdiltä.

## Ensimmäinen käyttöönotto tai uusi kehitysympäristö

Projektin tunnukset ovat `.env.example`-tiedostossa. Kopioi se `.env.local`-tiedostoksi. Lisää siihen Sanityn **Viewer-oikeuden** API-token kohtaan `SANITY_API_READ_TOKEN`. Älä käytä selaimessa tai julkaistussa koodissa kirjoitusoikeuden tokenia.

Alkuperäinen sivusisältö ja kuvat tuodaan kerran komennolla `npm run seed:sanity`. Tähän tarvitaan tilapäisesti `SANITY_API_WRITE_TOKEN`; poista se `.env.local`-tiedostosta tuonnin jälkeen. Komento julkaisee alkusisällön, joten älä suorita sitä uudelleen sen jälkeen, kun sisältöä on jo muokattu Sanityssa.

Jos sivuston sisältö on jo tuotu vanhaan **Kotisivun sisältö** -dokumenttiin, kopioi ensin `.env.local`-tiedostoon tilapäinen kirjoitusoikeuden token ja aja `npm run migrate:sanity-homepage`. Tämä luo vanhasta dokumentista erilliset osiodokumentit. Vanhaa dokumenttia ei poisteta eikä olemassa olevia osiodokumentteja ylikirjoiteta. Poista kirjoitustunniste heti komennon jälkeen.

Kun etusivun osiot on tuotu, luo neljän erillisen sivun alkuperäiset sisällöt komennolla `npm run seed:sanity-pages`. Komento kopioi etusivun palvelu-, esittely-, yhteydenotto- ja asiakaskokemustiedot uusiksi dokumenteiksi vain, jos niitä ei vielä ole. Näin sivujen muokkaaminen pysyy toisistaan riippumattomana. Lisää kirjoitustunniste tilapäisesti `.env.local`-tiedostoon ja poista se komennon jälkeen.

Käynnistä paikallinen sivusto komennolla `npm run dev` ja avaa sitten `/studio`.

## Julkaisu verkkoon

Julkaisuympäristöön lisätään nämä ympäristömuuttujat:

- `NEXT_PUBLIC_SANITY_PROJECT_ID=oy9vsyel`
- `NEXT_PUBLIC_SANITY_DATASET=production`
- `NEXT_PUBLIC_SANITY_PREVIEW_URL` = sivuston julkinen osoite ilman loppupolkua
- `NEXT_PUBLIC_SANITY_STUDIO_URL` = sama osoite ja `/studio`
- `SANITY_API_READ_TOKEN` = vain lukuoikeuden token

Lisää myös sivuston julkinen verkkotunnus Sanity-projektin API CORS -asetuksiin. Kun verkkosivuston uusi versio on julkaistu, Studio löytyy sen osoitteesta `/studio`. Sisällön julkaiseminen Sanityssa ei vaadi sivuston uudelleenjulkaisua.
