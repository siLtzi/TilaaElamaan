import { defineField, defineType } from "sanity";

const imageField = (name: string, title: string, description: string, group?: string) =>
  defineField({
    name,
    title,
    type: "image",
    description,
    group,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Kuvan kuvaus",
        type: "string",
        description: "Kuvaile kuva lyhyesti ruudunlukijoita varten.",
        validation: (Rule) => Rule.required(),
      }),
    ],
    validation: (Rule) => Rule.required(),
  });

const textField = (name: string, title: string, description: string, group?: string) =>
  defineField({
    name,
    title,
    type: "text",
    description,
    group,
    validation: (Rule) => Rule.required(),
  });

export const siteContentSchema = defineType({
  name: "siteContent",
  title: "Kotisivun sisältö",
  type: "document",
  groups: [
    { name: "settings", title: "Sivuston tiedot" },
    { name: "navigation", title: "Valikot ja logot" },
    { name: "hero", title: "Etusivun aloitus" },
    { name: "manifesto", title: "Ajatus" },
    { name: "pillars", title: "Kodin merkitys" },
    { name: "moments", title: "Tunnistatko nämä?" },
    { name: "about", title: "Esittely" },
    { name: "services", title: "Palvelut ja hinnasto" },
    { name: "stories", title: "Asiakaskokemukset" },
    { name: "faq", title: "Usein kysyttyä" },
    { name: "contact", title: "Yhteydenotto" },
    { name: "instagram", title: "Instagram-kuvat" },
    { name: "footer", title: "Alatunniste" },
  ],
  fields: [
    defineField({
      name: "settings",
      title: "Sivuston perustiedot",
      type: "object",
      group: "settings",
      description: "Sivun nimi ja hakukoneissa näkyvä kuvaus.",
      fields: [
        defineField({
          name: "siteName",
          title: "Sivuston nimi",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "seoTitle",
          title: "Sivun otsikko selaimessa",
          type: "string",
          description: "Näkyy esimerkiksi selaimen välilehdessä ja hakutuloksissa.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "seoDescription",
          title: "Kuvaus hakukoneille",
          type: "text",
          rows: 3,
          description: "Lyhyt kuvaus, joka voi näkyä hakukoneiden tuloksissa.",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "navigation",
      title: "Valikot ja logot",
      type: "object",
      group: "navigation",
      description: "Ylä- ja alatunnisteen nimet, valikkotekstit sekä logot.",
      fields: [
        defineField({
          name: "brandName",
          title: "Yrityksen nimi",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "headerLogo",
          title: "Yläpalkin logo",
          type: "file",
          description: "Lataa SVG-logo. Voit valita kentästä uuden tiedoston tai ladata sellaisen.",
          options: { accept: ".svg,image/svg+xml" },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "footerLogo",
          title: "Alatunnisteen logo",
          type: "file",
          description: "Lataa SVG-logo vaaleaa alatunnistetta varten.",
          options: { accept: ".svg,image/svg+xml" },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "loaderLogo",
          title: "Aloitusanimaation logo",
          type: "file",
          description: "Lataa SVG-logo, jota näytetään sivun aloitusanimaatiossa.",
          options: { accept: ".svg,image/svg+xml" },
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "skipLink",
          title: "Saavutettavuuslinkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "headerLabel",
          title: "Päävalikon saavutettava nimi",
          type: "string",
          description: "Nimi, jonka ruudunlukija kertoo päävalikosta.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "mobileMenuLabel",
          title: "Mobiilivalikon saavutettava nimi",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "footerLabel",
          title: "Alatunnisteen valikon saavutettava nimi",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "menuOpenLabel",
          title: "Avaa valikko -painikkeen teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "menuCloseLabel",
          title: "Sulje valikko -painikkeen teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "ideaLink",
          title: "Ajatus-linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "aboutLink",
          title: "Esittely-linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "faqLink",
          title: "Usein kysyttyä -linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "servicesLink",
          title: "Palvelut-linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "storiesLink",
          title: "Asiakaspalautteet-linkin teksti",
          type: "string",
          initialValue: "Asiakaspalautteet",
        }),
        defineField({
          name: "priceDockLabel",
          title: "Näytössä pysyvän hinnasto-linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "contactLink",
          title: "Yhteydenotto-linkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "hero",
      title: "Etusivun aloitus",
      type: "object",
      group: "hero",
      description: "Sivun ensimmäinen näkymä ja sen kaksi kuvaa.",
      fields: [
        defineField({
          name: "announcement",
          title: "Ilmoituspalkki",
          type: "object",
          description: "Etusivun yläreunassa näkyvä ilmoitus esimerkiksi lomasta tai poikkeavista aukioloajoista.",
          fields: [
            defineField({
              name: "enabled",
              title: "Näytä ilmoitus",
              type: "boolean",
              initialValue: false,
              description: "Ota ilmoitus näkyviin tai piilota se. Julkaise muutos, jotta se näkyy sivustolla.",
            }),
            defineField({
              name: "message",
              title: "Ilmoituksen teksti",
              type: "text",
              rows: 3,
              description: "Kirjoita asiakkaille näytettävä ilmoitus. Tyhjää ilmoitusta ei näytetä.",
            }),
          ],
        }),
        textField("title", "Pääotsikko", "Kirjoita haluamasi rivit erikseen."),
        textField("intro", "Lyhyt esittelyteksti", "Näkyy pääotsikon alla."),
        defineField({
          name: "primaryButton",
          title: "Ensisijainen painike",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "secondaryButton",
          title: "Toissijainen linkki",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        imageField("mainImage", "Pääkuva", "Suuri kuva etusivun aloituksessa."),
        imageField("smallImage", "Pienempi kuva", "Pieni pyöreä kuva pääkuvan edessä."),
      ],
    }),
    defineField({
      name: "manifesto",
      title: "Ajatus",
      type: "object",
      group: "manifesto",
      fields: [
        textField("quote", "Pääteksti", "Sivun suuri, helposti muokattava ajatus."),
        textField("note", "Lyhyt nostoteksti", "Näkyy päätekstin alla oikealla."),
      ],
    }),
    defineField({
      name: "pillars",
      title: "Kodin merkitys",
      type: "object",
      group: "pillars",
      fields: [
        textField("title", "Osion otsikko", "Esimerkiksi: Kun kotiin tulee tilaa, sitä tulee myös elämään."),
        defineField({
          name: "items",
          title: "Neljän teeman kortit",
          type: "array",
          description: "Muokkaa otsikkoa, tekstiä tai kuvaa. Voit järjestää kortit vetämällä niitä.",
          validation: (Rule) => Rule.required().min(1),
          of: [{
            type: "object",
            name: "pillar",
            title: "Teemakortti",
            fields: [
              defineField({ name: "title", title: "Otsikko", type: "string", validation: (Rule) => Rule.required() }),
              defineField({ name: "text", title: "Kuvausteksti", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
              imageField("image", "Kuva", "Kortin kuva ja sen saavutettava kuvaus."),
              defineField({
                name: "shape",
                title: "Kuvan muoto",
                type: "string",
                options: {
                  list: [
                    { title: "Pehmeäkulmainen", value: "soft" },
                    { title: "Kaari", value: "arch" },
                    { title: "Ympyrä", value: "circle" },
                  ],
                  layout: "radio",
                },
                initialValue: "soft",
                validation: (Rule) => Rule.required(),
              }),
            ],
            preview: { select: { title: "title", media: "image" } },
          }],
        }),
      ],
    }),
    defineField({
      name: "moments",
      title: "Tunnistatko nämä?",
      type: "object",
      group: "moments",
      fields: [
        textField("title", "Osion otsikko", "Näkyy osion vasemmassa reunassa."),
        textField("intro", "Johdantoteksti", "Lyhyt teksti otsikon alla."),
        defineField({
          name: "items",
          title: "Arjen tilanteet",
          type: "array",
          validation: (Rule) => Rule.required().min(1),
          of: [{ type: "text", rows: 2 }],
        }),
        textField("closingText", "Lopputeksti", "Näkyy listan jälkeen."),
        imageField("image", "Osion kuva", "Kuva osion vasemmassa reunassa."),
      ],
    }),
    defineField({
      name: "about",
      title: "Esittely",
      type: "object",
      group: "about",
      fields: [
        textField("title", "Otsikko", "Esittelyosion pääotsikko."),
        defineField({
          name: "paragraphs",
          title: "Esittelytekstit",
          type: "array",
          validation: (Rule) => Rule.required().min(1),
          of: [{ type: "text", rows: 4 }],
        }),
        defineField({
          name: "linkText",
          title: "Yhteydenottolinkin teksti",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
        imageField("portrait", "Esittelykuva", "Muotokuva tai muu esittelyssä käytettävä kuva."),
      ],
    }),
    defineField({
      name: "services",
      title: "Palvelut ja hinnasto",
      type: "object",
      group: "services",
      fields: [
        textField("title", "Osion otsikko", "Esimerkiksi Palvelut ja hinnasto."),
        textField("intro", "Johdantoteksti", "Näkyy otsikon vieressä."),
        defineField({
          name: "packages",
          title: "Palvelupaketit",
          type: "array",
          description: "Voit muokata pakettien järjestystä vetämällä niitä.",
          validation: (Rule) => Rule.required().min(1),
          of: [{
            type: "object",
            name: "servicePackage",
            title: "Palvelupaketti",
            fields: [
              defineField({ name: "name", title: "Palvelun nimi", type: "string", validation: (Rule) => Rule.required() }),
              defineField({ name: "description", title: "Kuvaus", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
              defineField({
                name: "includes",
                title: "Mitä palvelu sisältää?",
                type: "array",
                validation: (Rule) => Rule.required().min(1),
                of: [{ type: "string" }],
              }),
              defineField({ name: "priceLabel", title: "Hinnan otsikko", type: "string", validation: (Rule) => Rule.required() }),
              defineField({ name: "price", title: "Hinta tai hintatieto", type: "string", validation: (Rule) => Rule.required() }),
              defineField({
                name: "featured",
                title: "Korosta tätä palvelua",
                type: "boolean",
                description: "Valitse tämä yhdelle paketille, jos haluat sen näkyvän korostettuna.",
                initialValue: false,
              }),
              defineField({ name: "linkText", title: "Linkin teksti", type: "string", validation: (Rule) => Rule.required() }),
            ],
            preview: { select: { title: "name", subtitle: "price" } },
          }],
        }),
        defineField({
          name: "focusAreas",
          title: "Mitä voin auttaa järjestämään?",
          type: "array",
          validation: (Rule) => Rule.required().min(1),
          of: [{ type: "string" }],
        }),
        defineField({ name: "focusLabel", title: "Aihealueiden otsikko", type: "string", validation: (Rule) => Rule.required() }),
      ],
    }),
    defineField({
      name: "stories",
      title: "Asiakaskokemukset",
      type: "object",
      group: "stories",
      fields: [
        defineField({
          name: "sectionLabel",
          title: "Osion saavutettava nimi",
          type: "string",
          description: "Nimi, jonka ruudunlukija kertoo osiosta.",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "quotes",
          title: "Asiakaskokemukset",
          type: "array",
          description: "Muokkaa kokemusten tekstejä ja niiden alle tulevia nimiä.",
          validation: (Rule) => Rule.required().min(1),
          of: [{
            type: "object",
            name: "testimonial",
            title: "Asiakaskokemus",
            fields: [
              defineField({ name: "quote", title: "Kokemuksen teksti", type: "text", rows: 5, validation: (Rule) => Rule.required() }),
              defineField({ name: "attribution", title: "Nimi tai kuvaus", type: "string", validation: (Rule) => Rule.required() }),
            ],
            preview: { select: { title: "attribution", subtitle: "quote" } },
          }],
        }),
        imageField("mainImage", "Suuri kuva", "Asiakaskokemusten vieressä näkyvä suuri kuva."),
        imageField("smallImage", "Pieni kuva", "Asiakaskokemusten vieressä näkyvä pieni kuva."),
      ],
    }),
    defineField({
      name: "faq",
      title: "Usein kysyttyä",
      type: "object",
      group: "faq",
      fields: [
        textField("title", "Osion otsikko", "Näkyy osion vasemmassa reunassa."),
        textField("intro", "Johdantoteksti", "Lyhyt teksti otsikon alla."),
        defineField({
          name: "items",
          title: "Kysymykset ja vastaukset",
          type: "array",
          description: "Muokkaa kysymyksiä, vastauksia tai niiden järjestystä.",
          validation: (Rule) => Rule.required().min(1),
          of: [{
            type: "object",
            name: "faqItem",
            title: "Kysymys ja vastaus",
            fields: [
              defineField({ name: "question", title: "Kysymys", type: "string", validation: (Rule) => Rule.required() }),
              defineField({ name: "answer", title: "Vastaus", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
            ],
            preview: { select: { title: "question", subtitle: "answer" } },
          }],
        }),
      ],
    }),
    defineField({
      name: "contact",
      title: "Yhteydenotto",
      type: "object",
      group: "contact",
      fields: [
        textField("title", "Osion otsikko", "Yhteydenottolomakkeen pääotsikko."),
        textField("intro", "Johdantoteksti", "Lyhyt ohje ennen lomaketta."),
        defineField({ name: "nameLabel", title: "Nimi-kentän nimi", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "emailLabel", title: "Sähköposti-kentän nimi", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "challengeLabel", title: "Aihevalinnan nimi", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "challengePlaceholder", title: "Aihevalinnan ohjeteksti", type: "string", validation: (Rule) => Rule.required() }),
        defineField({
          name: "challenges",
          title: "Valittavat aiheet",
          type: "array",
          validation: (Rule) => Rule.required().min(1),
          of: [{ type: "string" }],
        }),
        defineField({ name: "messageLabel", title: "Viestikentän nimi", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "emailButton", title: "Sähköpostipainikkeen teksti", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "copyButton", title: "Kopiointipainikkeen teksti", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "draftFieldLabel", title: "Kopioitavan viestin kentän nimi", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "emailSubject", title: "Sähköpostin otsikko", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "copiedMessage", title: "Viestin kopioinnin onnistumisviesti", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "copyFallbackMessage", title: "Viestin kopioinnin varaviesti", type: "string", validation: (Rule) => Rule.required() }),
        defineField({ name: "noEmailNote", title: "Ohje, kun sähköpostiosoitetta ei ole asetettu", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
      ],
    }),
    defineField({
      name: "instagram",
      title: "Instagram-kuvat",
      type: "object",
      group: "instagram",
      fields: [
        defineField({ name: "enabled", title: "Näytä Instagram-osio", type: "boolean", description: "Piilota tai näytä Instagram-osio. Jos valintaa ei ole asetettu, osio näkyy." }),
        defineField({
          name: "source",
          title: "Kuvien lähde",
          type: "string",
          description: "Automaattinen syöte tarvitsee palvelimen Behold-asetuksen. Jos syöte ei ole saatavilla, käytetään käsin valittuja kuvia.",
          options: { list: [{ title: "Automaattinen Behold-syöte", value: "automatic" }, { title: "Käsin valitut kuvat", value: "manual" }], layout: "radio" },
        }),
        defineField({ name: "profileUrl", title: "Instagram-profiilin osoite", type: "url", description: "Lisää yrityksen Instagram-profiilin https-osoite.", validation: (Rule) => Rule.uri({ scheme: ["https"] }) }),
        defineField({ name: "linkText", title: "Profiililinkin teksti", type: "string", description: "Esimerkiksi Seuraa Instagramissa." }),
        defineField({ name: "title", title: "Osion otsikko", type: "string", validation: (Rule) => Rule.required() }),
        textField("note", "Kuvien yhteydessä näkyvä teksti", "Esimerkiksi huomautus, jos Instagram-julkaisuja ei vielä näytetä."),
        defineField({
          name: "images",
          title: "Näytettävät kuvat",
          type: "array",
          description: "Käsin valitut kuvat toimivat myös automaattisen syötteen varasisältönä. Järjestä kuvat vetämällä.",
          of: [{
            type: "object",
            name: "instagramImage",
            title: "Instagram-kuva",
            fields: [
              imageField("image", "Kuva", "Neliömäinen Instagram-esikatselukuva."),
            ],
            preview: { select: { title: "image.alt", media: "image" } },
          }],
        }),
      ],
    }),
    defineField({
      name: "footer",
      title: "Alatunniste",
      type: "object",
      group: "footer",
      fields: [
        textField("statement", "Alatunnisteen pääteksti", "Näkyy alatunnisteen yläosassa."),
        defineField({ name: "backToTop", title: "Takaisin alkuun -linkin teksti", type: "string", validation: (Rule) => Rule.required() }),
      ],
    }),
  ],
  preview: {
    select: { title: "settings.siteName" },
    prepare({ title }) {
      return { title: title || "Kotisivun sisältö", subtitle: "Kaikki sivun tekstit ja kuvat yhdessä paikassa" };
    },
  },
});

const homepageSections = [
  { name: "homeSettings", title: "Sivuston tiedot", field: "settings" },
  { name: "homeNavigation", title: "Valikot ja logot", field: "navigation" },
  { name: "homeHero", title: "Aloitus", field: "hero" },
  { name: "homeManifesto", title: "Ajatus", field: "manifesto" },
  { name: "homePillars", title: "Kodin merkitys", field: "pillars" },
  { name: "homeMoments", title: "Tunnistatko nämä?", field: "moments" },
  { name: "homeAbout", title: "Esittely", field: "about" },
  { name: "homeServices", title: "Palvelut ja hinnasto", field: "services" },
  { name: "homeStories", title: "Asiakaskokemukset", field: "stories" },
  { name: "homeFaq", title: "Usein kysyttyä", field: "faq" },
  { name: "homeContact", title: "Yhteydenotto", field: "contact" },
  { name: "homeInstagram", title: "Instagram-kuvat", field: "instagram" },
  { name: "homeFooter", title: "Alatunniste", field: "footer" },
] as const;

export const homepageSectionSchemas = homepageSections.map(({ name, title, field }) => {
  const section = siteContentSchema.fields.find((item) => item.name === field);

  if (!section) {
    throw new Error(`Missing legacy homepage section schema: ${field}`);
  }

  const sectionFields = "fields" in section ? section.fields : undefined;

  if (!sectionFields) {
    throw new Error(`Homepage section schema must define fields: ${field}`);
  }

  return defineType({
    name,
    title,
    type: "document",
    fields: sectionFields,
  });
});

export const homepageSectionNavigation = homepageSections.map(({ name, title }) => ({
  name,
  title,
}));

const pageMetadataFields = [
  defineField({
    name: "seoTitle",
    title: "Sivun otsikko selaimessa",
    type: "string",
    description: "Näkyy esimerkiksi selaimen välilehdessä ja hakutuloksissa.",
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: "seoDescription",
    title: "Kuvaus hakukoneille",
    type: "text",
    rows: 3,
    description: "Lyhyt kuvaus, joka voi näkyä hakukoneiden tuloksissa.",
    validation: (Rule) => Rule.required(),
  }),
];

const pageSchemas = [
  defineType({
    name: "servicesPage",
    title: "Palvelut",
    type: "document",
    groups: [
      { name: "page", title: "Sivun sisältö", default: true },
      { name: "services", title: "Palvelupaketit ja aiheet" },
      { name: "seo", title: "Hakukonenäkyvyys" },
    ],
    fields: [
      ...pageMetadataFields.map((field) => ({ ...field, group: "seo" })),
      defineField({ name: "title", title: "Pääotsikko", type: "text", rows: 2, group: "page", validation: (Rule) => Rule.required() }),
      textField("intro", "Johdantoteksti", "Näkyy sivun pääotsikon alla.", "page"),
      imageField("heroImage", "Sivun pääkuva", "Kuva sivun aloituksessa.", "page"),
      defineField({ name: "packagesTitle", title: "Palvelupakettien otsikko", type: "string", group: "services", initialValue: "Palvelupaketit", description: "Näkyy palvelupakettien yläpuolella. Oletuksena Palvelupaketit." }),
      defineField({ name: "packagesIntro", title: "Palvelupakettien yhteinen kuvaus", type: "text", rows: 5, group: "services", description: "Kuvaa kaikkia palvelupaketteja. Voit jakaa tekstin kappaleisiin rivinvaihdoilla." }),
      defineField({
        name: "packages",
        title: "Palvelupaketit",
        type: "array",
        group: "services",
        description: "Voit muokata pakettien järjestystä vetämällä niitä.",
        validation: (Rule) => Rule.required().min(1),
        of: [{
          type: "object",
          name: "servicePackage",
          title: "Palvelupaketti",
          fields: [
            defineField({ name: "name", title: "Palvelun nimi", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", title: "Kuvaus", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
            defineField({ name: "includes", title: "Mitä palvelu sisältää?", type: "array", validation: (Rule) => Rule.required().min(1), of: [{ type: "string" }] }),
            defineField({ name: "priceLabel", title: "Hinnan otsikko", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "price", title: "Hinta tai hintatieto", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "featured", title: "Korosta tätä palvelua", type: "boolean", initialValue: false }),
            defineField({ name: "linkText", title: "Linkin teksti", type: "string", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        }],
      }),
      defineField({
        name: "businessServices",
        title: "Palvelut yrityksille",
        type: "object",
        group: "services",
        description: "Erillinen kortti palvelupakettien alla. Kortti näkyy, kun se on otettu käyttöön ja kuvaus on kirjoitettu.",
        fields: [
          defineField({ name: "enabled", title: "Näytä yrityspalvelut", type: "boolean", initialValue: false }),
          defineField({ name: "title", title: "Otsikko", type: "string", initialValue: "Palvelut yrityksille", description: "Oletuksena Palvelut yrityksille." }),
          defineField({ name: "description", title: "Kuvaus", type: "text", rows: 4, description: "Kerro yrityksille tarjottavista palveluista." }),
          defineField({ name: "linkText", title: "Painikkeen teksti", type: "string", initialValue: "Pyydä tarjous", description: "Painike vie yhteydenottosivulle." }),
          defineField({ name: "price", title: "Hintatieto", type: "string", description: "Vapaaehtoinen hintatieto." }),
        ],
      }),
      defineField({ name: "focusAreas", title: "Mitä voin auttaa järjestämään?", type: "array", group: "services", validation: (Rule) => Rule.required().min(1), of: [{ type: "string" }] }),
      defineField({ name: "focusLabel", title: "Aihealueiden otsikko", type: "string", group: "services", validation: (Rule) => Rule.required() }),
    ],
  }),
  defineType({
    name: "aboutPage",
    title: "Minusta",
    type: "document",
    groups: [
      { name: "page", title: "Sivun sisältö", default: true },
      { name: "seo", title: "Hakukonenäkyvyys" },
    ],
    fields: [
      ...pageMetadataFields.map((field) => ({ ...field, group: "seo" })),
      defineField({ name: "title", title: "Pääotsikko", type: "text", rows: 2, group: "page", validation: (Rule) => Rule.required() }),
      textField("intro", "Johdantoteksti", "Näkyy esittelysivun alussa.", "page"),
      defineField({ name: "paragraphs", title: "Esittelytekstit", type: "array", group: "page", validation: (Rule) => Rule.required().min(1), of: [{ type: "text", rows: 4 }] }),
      defineField({ name: "linkText", title: "Yhteydenottolinkin teksti", type: "string", group: "page", validation: (Rule) => Rule.required() }),
      imageField("portrait", "Esittelykuva", "Muotokuva tai muu esittelyssä käytettävä kuva.", "page"),
    ],
  }),
  defineType({
    name: "contactPage",
    title: "Yhteydenotto",
    type: "document",
    groups: [
      { name: "page", title: "Sivun sisältö", default: true },
      { name: "form", title: "Yhteydenottolomake" },
      { name: "seo", title: "Hakukonenäkyvyys" },
    ],
    fields: [
      ...pageMetadataFields.map((field) => ({ ...field, group: "seo" })),
      defineField({ name: "title", title: "Pääotsikko", type: "text", rows: 2, group: "page", validation: (Rule) => Rule.required() }),
      textField("intro", "Johdantoteksti", "Näkyy ennen yhteydenottolomaketta.", "page"),
      imageField("image", "Sivun kuva", "Kuva yhteydenottolomakkeen vieressä.", "page"),
      defineField({ name: "nameLabel", title: "Nimi-kentän nimi", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "emailLabel", title: "Sähköposti-kentän nimi", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "challengeLabel", title: "Aihevalinnan nimi", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "challengePlaceholder", title: "Aihevalinnan ohjeteksti", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "challenges", title: "Valittavat aiheet", type: "array", group: "form", validation: (Rule) => Rule.required().min(1), of: [{ type: "string" }] }),
      defineField({ name: "messageLabel", title: "Viestikentän nimi", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "emailButton", title: "Sähköpostipainikkeen teksti", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "copyButton", title: "Kopiointipainikkeen teksti", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "draftFieldLabel", title: "Kopioitavan viestin kentän nimi", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "emailSubject", title: "Sähköpostin otsikko", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "copiedMessage", title: "Viestin kopioinnin onnistumisviesti", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "copyFallbackMessage", title: "Viestin kopioinnin varaviesti", type: "string", group: "form", validation: (Rule) => Rule.required() }),
      defineField({ name: "noEmailNote", title: "Ohje, kun sähköpostiosoitetta ei ole asetettu", type: "text", rows: 2, group: "form", validation: (Rule) => Rule.required() }),
    ],
  }),
  defineType({
    name: "testimonialsPage",
    title: "Asiakaspalautteet",
    type: "document",
    groups: [
      { name: "page", title: "Sivun sisältö", default: true },
      { name: "testimonials", title: "Asiakaspalautteet ja kuvat" },
      { name: "seo", title: "Hakukonenäkyvyys" },
    ],
    fields: [
      ...pageMetadataFields.map((field) => ({ ...field, group: "seo" })),
      defineField({ name: "title", title: "Pääotsikko", type: "text", rows: 2, group: "page", validation: (Rule) => Rule.required() }),
      textField("intro", "Johdantoteksti", "Näkyy asiakaspalautesivun alussa.", "page"),
      defineField({ name: "sectionLabel", title: "Palautteiden otsake", type: "string", group: "testimonials", validation: (Rule) => Rule.required() }),
      defineField({
        name: "quotes",
        title: "Asiakaspalautteet",
        type: "array",
        group: "testimonials",
        description: "Voit muokata palautteiden järjestystä vetämällä niitä.",
        validation: (Rule) => Rule.required().min(1),
        of: [{
          type: "object",
          name: "testimonial",
          title: "Asiakaspalaute",
          fields: [
            defineField({ name: "quote", title: "Palautteen teksti", type: "text", rows: 5, validation: (Rule) => Rule.required() }),
            defineField({ name: "attribution", title: "Nimi tai kuvaus", type: "string", validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: "attribution", subtitle: "quote" } },
        }],
      }),
      imageField("mainImage", "Pääkuva", "Sivun alussa näkyvä koristekuva, ei ennen–jälkeen-kuva.", "testimonials"),
      imageField("smallImage", "Pienempi kuva", "Palautteiden otsakkeen vieressä näkyvä koristekuva.", "testimonials"),
      defineField({ name: "comparisonsTitle", title: "Muutoskuvien osion otsikko", type: "string", group: "testimonials", initialValue: "Ennen ja jälkeen", description: "Näkyy muutoskuvien yläpuolella." }),
      defineField({
        name: "comparisons",
        title: "Ennen ja jälkeen -kuvaparit",
        type: "array",
        group: "testimonials",
        description: "Lisää jokaiselle kohteelle erilliset kuvat. Voit vaihtaa kohteiden järjestystä vetämällä.",
        of: [{
          type: "object",
          name: "comparison",
          title: "Muutoskuvapari",
          fields: [
            defineField({ name: "title", title: "Kohteen nimi", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "description", title: "Kohteen kuvaus", type: "text", rows: 3 }),
            imageField("beforeImage", "Ennen-kuva", "Lisää kuva ennen muutosta ja kirjoita kuvan kuvaus."),
            imageField("afterImage", "Jälkeen-kuva", "Lisää kuva muutoksen jälkeen ja kirjoita kuvan kuvaus."),
          ],
          preview: { select: { title: "title", media: "afterImage" } },
        }],
      }),
    ],
  }),
];

export const pageSingletonNavigation = [
  { name: "servicesPage", title: "Palvelut", route: "/palvelut" },
  { name: "aboutPage", title: "Minusta", route: "/minusta" },
  { name: "contactPage", title: "Yhteydenotto", route: "/yhteydenotto" },
  { name: "testimonialsPage", title: "Asiakaspalautteet", route: "/asiakaspalautteet" },
] as const;

export const schemaTypes = [...homepageSectionSchemas, ...pageSchemas, siteContentSchema];
