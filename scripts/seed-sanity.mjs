import { readFile } from "node:fs/promises";
import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN in .env.local.");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-09",
  useCdn: false,
  token,
});

const assetsToImport = [
  { filename: "ikkunavalo.webp", type: "image", title: "Kuivakukat ikkunavalossa" },
  { filename: "liinavaatteet.webp", type: "image", title: "Järjestetyt liinavaatteet" },
  { filename: "aamu.webp", type: "image", title: "Aamuvalo makuuhuoneessa" },
  { filename: "pola3.jpg", type: "image", title: "Pyyhkeet korissa" },
  { filename: "ranta.webp", type: "image", title: "Tyyni järvimaisema" },
  { filename: "pola4.jpg", type: "image", title: "Järjestetty vaatehuone" },
  { filename: "henkilokuva-placeholder.webp", type: "image", title: "Esittelykuva" },
  { filename: "pola1.jpg", type: "image", title: "Lastenhuoneen säilytyshylly" },
  { filename: "TElogo2.svg", type: "file", title: "Yläpalkin logo" },
  { filename: "TElogo.svg", type: "file", title: "Alatunnisteen logo" },
];

const assetIds = {};

for (const asset of assetsToImport) {
  const assetType = asset.type === "image" ? "sanity.imageAsset" : "sanity.fileAsset";
  const existing = await client.fetch(
    '*[_type == $assetType && originalFilename == $filename][0]._id',
    { assetType, filename: asset.filename },
  );

  if (existing) {
    assetIds[asset.filename] = existing;
    continue;
  }

  const bytes = await readFile(new URL(`../public/images/${asset.filename}`, import.meta.url));
  const uploaded = await client.assets.upload(asset.type, bytes, {
    filename: asset.filename,
    title: asset.title,
  });
  assetIds[asset.filename] = uploaded._id;
  console.log(`Uploaded ${asset.title}`);
}

const image = (filename, alt) => ({
  _type: "image",
  asset: { _type: "reference", _ref: assetIds[filename] },
  alt,
});
const file = (filename) => ({
  _type: "file",
  asset: { _type: "reference", _ref: assetIds[filename] },
});
const keyed = (key, value) => ({ _key: key, ...value });

const siteContent = {
  _id: "siteContent",
  _type: "siteContent",
  settings: {
    siteName: "Tilaa elämään",
    seoTitle: "Tilaa elämään | Ammattijärjestäjä kotiin",
    seoDescription: "Koulutettu ammattijärjestäjä auttaa, kun tavarat eivät löydä paikkaansa tai järjestäminen tuntuu vaikealta. Aloitetaan vaikka yhdestä kaapista.",
  },
  navigation: {
    brandName: "Tilaa elämään",
    headerLogo: file("TElogo2.svg"),
    footerLogo: file("TElogo.svg"),
    loaderLogo: file("TElogo.svg"),
    skipLink: "Siirry sisältöön",
    headerLabel: "Päävalikko",
    mobileMenuLabel: "Mobiilivalikko",
    footerLabel: "Alatunnisteen valikko",
    menuOpenLabel: "Avaa valikko",
    menuCloseLabel: "Sulje valikko",
    ideaLink: "Ajatus",
    aboutLink: "Minusta",
    faqLink: "Kysyttyä",
    servicesLink: "Palvelut & hinnasto",
    storiesLink: "Asiakaspalautteet",
    priceDockLabel: "Hinnasto",
    contactLink: "Ota yhteyttä",
  },
  hero: {
    title: "Tilaa sinne,\nmissä elämä\ntapahtuu.",
    intro: "Autan sinua luomaan kaunista arkea, jossa on helppo hengittää. Voidaan aloittaa vaikka yhdestä kaapista — ilman kiirettä ja ilman arvostelua.",
    primaryButton: "Palvelut & hinnasto",
    secondaryButton: "Lue lisää",
    mainImage: image("ikkunavalo.webp", "Kuivakukkia maljakossa auringonvalossa ikkunan edessä"),
    smallImage: image("liinavaatteet.webp", "Pyyhkeitä siisteissä pinoissa kaapissa"),
  },
  manifesto: {
    quote: "Hyvä ja tyytyväisyyttä tuova elämä ei välttämättä vaadi lisää uutta, vaan tilaa ja pysähtymistä sen äärelle, mikä on jo tärkeää.",
    note: "Arkea on eniten. Siksi kodin kannattaa toimia juuri sinulle.",
  },
  pillars: {
    title: "Kun kotiin tulee tilaa,\nsitä tulee myös elämään.",
    items: [
      keyed("koti", {
        title: "Koti",
        text: "Selkeyttä, helppoutta ja toimivuutta arkeen.",
        image: image("aamu.webp", "Aamuvalo makuuhuoneessa ja vaaleansininen pussilakana"),
        shape: "soft",
      }),
      keyed("aika", {
        title: "Aika",
        text: "Tilaa olemiselle, tilaa olennaiselle.",
        image: image("pola3.jpg", "Rullattuja pyyhkeitä korissa"),
        shape: "arch",
      }),
      keyed("mieli", {
        title: "Mieli",
        text: "Vähemmän visuaalista ja kognitiivista kuormaa.",
        image: image("ranta.webp", "Tyyni järvimaisema illalla"),
        shape: "circle",
      }),
      keyed("kuluttaminen", {
        title: "Kuluttaminen",
        text: "Vähemmän tarpeetonta, enemmän kiitollisuutta olemassa olevaan.",
        image: image("pola4.jpg", "Valoisa ja järjestetty vaatehuone"),
        shape: "soft",
      }),
    ],
  },
  moments: {
    title: "Kuulostaako\ntutulta?",
    intro: "Et ole ainoa. Usein järjestäminen ei jää kiinni tahdosta, vaan siitä, ettei yksin enää jaksa miettiä mistä aloittaisi.",
    items: [
      "Kaappien ovet eivät meinaa mahtua kiinni, mutta silti tuntuu, ettei tarvittavaa tai päällepantavaa löydy.",
      "Olet järjestänyt saman eteisen tai keittiön tason monta kertaa, ja kaaos palaa aina takaisin.",
      "Kotona on kohtia, joiden ohi kuljet nopeasti ja joiden ajatteleminenkin väsyttää.",
      "Muuttolaatikot, pieneksi jääneet vaatteet tai varasto odottavat parempaa hetkeä, jota ei vain tule.",
      "Haluaisit luopua turhasta, mutta päätösten tekeminen yksin tuntuu raskaalta.",
    ],
    closingText: "Koko kotia ei tarvitse laittaa kerralla kuntoon. Joskus jo yksi selkeä kaappi keventää koko viikkoa.",
    image: image("aamu.webp", "Pehmeä aamuvalo makuuhuoneessa"),
  },
  about: {
    title: "Tervetuloa järjestyksen ja harmonian äärelle.",
    paragraphs: [
      "Hei, olen Ella — koulutettu ammattijärjestäjä. Tavoitteeni ei ole rakentaa näyttelykotia, vaan auttaa sinua löytämään järjestys, joka kestää oikeaa arkea.",
      "Käymme tavaroita läpi rauhassa sinun tahtiisi. Sinä päätät aina, mitä pidät ja mistä olet valmis luopumaan. Minä tuon mukanani selkeän suunnitelman, toiset silmät ja kädet avuksi.",
    ],
    linkText: "Laita viestiä",
    portrait: image("henkilokuva-placeholder.webp", "Ella asettelee kukkia maljakkoon"),
  },
  services: {
    title: "Palvelut &\nhinnasto.",
    intro: "Aloitetaan siitä, mikä arjessa tuntuu nyt raskaimmalta. Kotona tehtävästä työstä voi hyödyntää kotitalousvähennyksen (40 % työn osuudesta).",
    packages: [
      keyed("alkukartoitus", {
        name: "Alkukartoitus",
        description: "Katsotaan tilanne rauhassa läpi kotonasi tai etänä. Saat selkeän ajatuksen siitä, mistä kannattaa aloittaa ja paljonko aikaa järjestämiseen menee.",
        includes: ["Tapaaminen kotonasi tai etänä", "Arvio kestosta ja etenemisestä", "Ei sido sinua mihinkään"],
        priceLabel: "Hinta",
        price: "Julkaistaan pian",
        featured: false,
        linkText: "Kysy lisää",
      }),
      keyed("jarjestelyapu", {
        name: "Järjestelyapu kotiin",
        description: "Järjestetään yhdessä vaatekaappi, eteinen, keittiö tai muu arkea kuormittava kohta. Karsitaan, etsitään tavaroille paikat ja lajitellaan kierrätykseen lähtevät.",
        includes: ["Yhdessä karsiminen ja järjestäminen", "Arjessa toimivat säilytysratkaisut", "Kierrätyksen ja lahjoitusten lajittelu"],
        priceLabel: "Hinta",
        price: "Julkaistaan pian",
        featured: true,
        linkText: "Kysy lisää",
      }),
      keyed("isompi-kokonaisuus", {
        name: "Isompi kokonaisuus",
        description: "Kun haluat laittaa kuntoon useamman tilan, koko kodin tai kaipaat apua muuton ja elämänmuutoksen keskelle. Edetään pala kerrallaan.",
        includes: ["Useampi käynti sinun tahdissasi", "Selkeä järjestys tila kerrallaan", "Vinkit järjestyksen ylläpitoon"],
        priceLabel: "Hinta",
        price: "Julkaistaan pian",
        featured: false,
        linkText: "Kysy lisää",
      }),
    ],
    focusAreas: ["Kaapit ja komerot", "Eteinen", "Keittiö", "Vaatehuone", "Lastenhuone", "Varasto", "Muutto"],
    focusLabel: "Autan esimerkiksi",
  },
  stories: {
    sectionLabel: "Asiakaskokemukset",
    quotes: [
      keyed("asiakas", {
        quote: "Järjestelykonsultin kotiin päästäminen ja kurjan tilanteen esittely tuntui etukäteen nololta, mutta myös positiiviselta — nyt saan toiset silmät ja aivot tarkistamaan tilan. Työskentely oli helppoa ja luontevaa. Ella tarttui rivakasti toimeen, ja hänen kanssaan oli helppo päättää, mitä säästetään ja mitä laitetaan kierrätykseen.",
        attribution: "Asiakas",
      }),
      keyed("vaatehuone", {
        quote: "Lähtötilanne oli enemmän kuin surullinen. Vaatehuone oli ajan saatossa kuin pommin jäljiltä, eikä aika ja jaksaminen riittänyt aloittamiseen, kun ei enää jaksanut edes ajatella mihin pitäisi tarttua.",
        attribution: "Asiakas, vaatehuone",
      }),
    ],
    mainImage: image("liinavaatteet.webp", "Pyyhkeet järjestettynä kaappiin"),
    smallImage: image("pola1.jpg", "Lastenhuoneen hylly ja säilytyskorit"),
  },
  faq: {
    title: "Usein\nkysyttyä.",
    intro: "Moni miettii samoja asioita ennen ensimmäistä viestiä. Tässä suorat vastaukset.",
    items: [
      keyed("siivous", {
        question: "Pitääkö koti siivota ennen tapaamista?",
        answer: "Ei tarvitse siivota eikä järjestellä etukäteen. On oikeastaan vain hyödyllistä nähdä tilanne sellaisena kuin se arjessa on — ilman arvostelua.",
      }),
      keyed("luopuminen", {
        question: "Pitääkö minun luopua tavaroistani?",
        answer: "Ei tarvitse. Sinä päätät aina, mitä pidät ja mistä olet valmis luopumaan. Autan sinua punnitsemaan vaihtoehtoja rauhassa, mutta en koskaan painosta heittämään mitään pois.",
      }),
      keyed("hinta", {
        question: "Mitä palvelu maksaa ja saako siitä kotitalousvähennyksen?",
        answer: "Tarkat hinnat julkaistaan pian kohtaan Palvelut & hinnasto. Kotona tehtävästä järjestelytyöstä voit hyödyntää kotitalousvähennyksen (40 % työn osuudesta). Kerron aina etukäteen arvion kestosta, eikä lisätunteja tehdä ilman sopimista.",
      }),
      keyed("ammattijarjestaja", {
        question: "Mitä ammattijärjestäjä oikeastaan tekee?",
        answer: "Autan sinua käymään tavaroita läpi, karsimaan tarpeetonta ja löytämään säilytyspaikat, jotka toimivat omassa arjessasi. Toimin rinnallasi niin, että työ oikeasti etenee.",
      }),
      keyed("yksi-kaappi", {
        question: "Voinko varata avun vain yhdelle kaapille tai huoneelle?",
        answer: "Ehdottomasti. Koko kotia ei tarvitse laittaa kerralla kuntoon — usein jo yksi toimiva eteinen tai vaatekaappi keventää arkea yllättävän paljon.",
      }),
      keyed("alku", {
        question: "Miten pääsemme alkuun?",
        answer: "Laita viestiä alla olevalla lomakkeella ja kerro lyhyesti, mikä kotona mietityttää. Sinun ei tarvitse tietää vielä tarkkaa pakettia — mietitään se yhdessä.",
      }),
    ],
  },
  contact: {
    title: "Mihin kaipaisit\ntilaa?",
    intro: "Kerro lyhyesti, mikä kotona kaipaisi apua. Sinun ei tarvitse tietää vielä tarkkaa palvelua — mietitään se yhdessä. Yhteydenotto ei sido mihinkään.",
    nameLabel: "Nimi",
    emailLabel: "Sähköposti",
    challengeLabel: "Missä kaipaisit eniten apua?",
    challengePlaceholder: "Valitse, jos haluat",
    challenges: ["Tavaraa kertyy liikaa", "Tavaroille on vaikea löytää paikkoja", "En saa aloitettua järjestämistä", "Muu asia"],
    messageLabel: "Kerro vähän tilanteestasi",
    emailButton: "Jatka sähköpostiin",
    copyButton: "Kopioi viesti",
    draftFieldLabel: "Kopioitava viesti",
    emailSubject: "Yhteydenotto – Tilaa elämään",
    copiedMessage: "Viesti kopioitu. Voit liittää sen sähköpostiin.",
    copyFallbackMessage: "Kopioi viesti alla olevasta kentästä.",
    noEmailNote: "Viesti ei lähde automaattisesti. Voit kopioida tekstin ja lähettää sen itse.",
  },
  instagram: {
    title: "Instagram",
    note: "Esimerkkikuvat – Instagram-julkaisut tulevat tähän myöhemmin.",
    images: [
      keyed("ikkunavalo", { image: image("ikkunavalo.webp", "Kuivakukat ikkunavalossa") }),
      keyed("vaatehuone", { image: image("pola4.jpg", "Järjestetty vaatehuone") }),
      keyed("aamu", { image: image("aamu.webp", "Aamuvalo makuuhuoneessa") }),
      keyed("pyyhkeet", { image: image("pola3.jpg", "Pyyhkeet korissa") }),
      keyed("liinavaatteet", { image: image("liinavaatteet.webp", "Järjestetyt liinavaatteet") }),
    ],
  },
  footer: {
    statement: "Selkeys ja kauneus voi asua myös sinun kodissasi.",
    backToTop: "Takaisin alkuun",
  },
};

await client.createOrReplace(siteContent);
console.log("Published the initial homepage content in Sanity.");
