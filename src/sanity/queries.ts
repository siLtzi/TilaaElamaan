import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY = defineQuery(`
  {
    "_id": "siteContent",
    "settings": coalesce(
      *[_id == "homeSettings"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].settings
    ),
    "navigation": coalesce(
      *[_id == "homeNavigation"][0]{
        ...,
        "storiesLink": coalesce(storiesLink, "Asiakaspalautteet"),
        "headerLogoUrl": headerLogo.asset->url,
        "footerLogoUrl": footerLogo.asset->url,
        "loaderLogoUrl": loaderLogo.asset->url
      },
      *[_type == "siteContent" && _id == "siteContent"][0].navigation{
        ...,
        "storiesLink": coalesce(storiesLink, "Asiakaspalautteet"),
        "headerLogoUrl": headerLogo.asset->url,
        "footerLogoUrl": footerLogo.asset->url,
        "loaderLogoUrl": loaderLogo.asset->url
      }
    ),
    "hero": coalesce(
      *[_id == "homeHero"][0]{
        ...,
        mainImage { ..., asset },
        smallImage { ..., asset }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].hero{
        ...,
        mainImage { ..., asset },
        smallImage { ..., asset }
      }
    ),
    "manifesto": coalesce(
      *[_id == "homeManifesto"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].manifesto
    ),
    "pillars": coalesce(
      *[_id == "homePillars"][0]{
        ...,
        items[] { ..., image { ..., asset } }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].pillars{
        ...,
        items[] { ..., image { ..., asset } }
      }
    ),
    "moments": coalesce(
      *[_id == "homeMoments"][0]{
        ...,
        image { ..., asset }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].moments{
        ...,
        image { ..., asset }
      }
    ),
    "about": coalesce(
      *[_id == "homeAbout"][0]{
        ...,
        portrait { ..., asset }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].about{
        ...,
        portrait { ..., asset }
      }
    ),
    "services": coalesce(
      *[_id == "homeServices"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].services
    ),
    "stories": coalesce(
      *[_id == "homeStories"][0]{
        ...,
        mainImage { ..., asset },
        smallImage { ..., asset }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].stories{
        ...,
        mainImage { ..., asset },
        smallImage { ..., asset }
      }
    ),
    "faq": coalesce(
      *[_id == "homeFaq"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].faq
    ),
    "contact": coalesce(
      *[_id == "homeContact"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].contact
    ),
    "instagram": coalesce(
      *[_id == "homeInstagram"][0]{
        ...,
        images[] { image { ..., asset } }
      },
      *[_type == "siteContent" && _id == "siteContent"][0].instagram{
        ...,
        images[] { image { ..., asset } }
      }
    ),
    "footer": coalesce(
      *[_id == "homeFooter"][0],
      *[_type == "siteContent" && _id == "siteContent"][0].footer
    )
  }
`);

export const SERVICES_PAGE_QUERY = defineQuery(`
  *[_id == "servicesPage"][0]{
    ...,
    heroImage { ..., asset }
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_id == "aboutPage"][0]{
    ...,
    portrait { ..., asset }
  }
`);

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_id == "contactPage"][0]{
    ...,
    image { ..., asset }
  }
`);

export const TESTIMONIALS_PAGE_QUERY = defineQuery(`
  *[_id == "testimonialsPage"][0]{
    ...,
    mainImage { ..., asset },
    smallImage { ..., asset },
    comparisons[] { ..., beforeImage { ..., asset }, afterImage { ..., asset } }
  }
`);
