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

### Etusivun ilmoituspalkki

- Valitse **Etusivu → Aloitus** ja etsi **Ilmoituspalkki**.
- Kirjoita **Ilmoituksen teksti** ja ota **Näytä ilmoitus** käyttöön. Ilmoitus näkyy etusivun alussa, kun teksti ei ole tyhjä.
- Voit muokata tekstiä tai piilottaa ilmoituksen poistamalla valinnan. Julkaise muutokset **Publish / Julkaise** -painikkeella.
- Ilmoitus on erillinen etusivun pääotsikosta ja esittelytekstistä eikä näy muilla sivuilla.

### Palvelupaketit ja yrityspalvelut

- Valitse **Palvelut → Palvelupaketit ja aiheet**. Palvelupakettien otsikko ja yhteinen kuvaus näkyvät pakettien yläpuolella; sivun aloituksen johdanto on erillinen.
- Lisää, muokkaa ja järjestä palvelupaketit samassa näkymässä. Etusivun palvelupaketit muokataan erikseen kohdassa **Etusivu → Palvelut ja hinnasto**.
- Avaa **Palvelut yrityksille**, kirjoita kuvaus ja valitse **Näytä yrityspalvelut**. Hintatieto on vapaaehtoinen. Painike vie yhteydenottosivulle.

### Ennen ja jälkeen -kuvat

- Valitse **Asiakaspalautteet → Asiakaspalautteet ja kuvat**. Lisää kohdassa **Ennen ja jälkeen -kuvaparit** kohteen nimi sekä erilliset ennen- ja jälkeen-kuvat; Canva-kollaasia ei tarvita.
- Kirjoita molemmille kuville oma kuvaus ja säädä tarvittaessa rajausta. Sivusto näyttää koko valitun rajauksen. Kuvapareja voi lisätä useita ja järjestää vetämällä.
- Saman näkymän **Pääkuva** ja **Pienempi kuva** ovat erillisiä koristekuvia. Etusivun asiakaskokemusten kuvat ovat toisessa muokkausnäkymässä eivätkä päivity automaattisesti asiakaspalautesivulle.
- Julkaise muutokset vasta, kun ne ovat valmiit. Luonnoksia voi tarkastella Presentation-esikatselussa.

### Instagram-kuvat

- Valitse **Etusivu → Instagram-kuvat**. Voit piilottaa osion sekä muokata otsikkoa, tekstiä, Instagram-profiilin osoitetta ja profiililinkin tekstiä.
- Valitse **Automaattinen Behold-syöte**, kun sivuston ylläpitäjä on yhdistänyt Instagram-tilin Beholdiin ja asettanut syötteen osoitteen palvelimelle. Muussa tapauksessa käytetään käsin valittuja kuvia.
- Säilytä tai lisää käsin valittuja kuvia varalle: ne näkyvät, jos automaattista syötettä ei saada käyttöön. Kuvat voi järjestää vetämällä. Muista julkaista muutokset.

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
- `SANITY_API_READ_TOKEN` = vain lukuoikeuden token

Studio ja esikatselu käyttävät automaattisesti sen sivuston osoitetta, jolta Studio avataan. `NEXT_PUBLIC_SANITY_PREVIEW_URL`- ja `NEXT_PUBLIC_SANITY_STUDIO_URL`-muuttujia tarvitaan vain, jos esikatselun pitää avata jokin toinen osoite. Älä aseta niihin julkaisuympäristössä `localhost`-osoitetta.

Lisää myös sivuston julkinen verkkotunnus Sanity-projektin API CORS -asetuksiin, jotta reaaliaikaiset päivitykset toimivat. Kun verkkosivuston uusi versio on julkaistu, Studio löytyy sen osoitteesta `/studio`. Sisällön julkaiseminen Sanityssa ei vaadi sivuston uudelleenjulkaisua; jos reaaliaikainen yhteys ei toimi, välimuisti päivittyy aikaperusteisesti.
