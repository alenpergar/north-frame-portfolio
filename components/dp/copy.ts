import type { Locale } from "@/lib/i18n";

/**
 * Homepage copy, as approved in the review preview (2026-12-03). Offer facts
 * (prices, page counts, conditions) must stay in step across both languages.
 * \u00a0 keeps one-letter Slovene words and the euro sign from wrapping alone.
 */
export const COPY = {
  "sl": {
    "skip": "Preskoči na vsebino",
    "nav": {
      "work": "Delo",
      "process": "Postopek",
      "pricing": "Paketi",
      "cta": "Brezplačen osnutek"
    },
    "hero": {
      "title": "Spletne strani za podjetja, ki želijo več.",
      "body": "Oblikujemo sodobne spletne strani, ki vaše podjetje predstavijo jasno in profesionalno. Še pred naročilom pripravimo brezplačen osnutek naslovne strani, brez obveznosti.",
      "cta": "Brezplačen osnutek naslovne strani",
      "alt": "Spletna stran Hiše Žilavec na računalniku",
      "altPhone": "Spletna stran Hiše Žilavec na telefonu",
      "desktop": "Računalnik",
      "phone": "Telefon",
      "caption": "En projekt. Vsak zaslon."
    },
    "work": {
      "title": "Izbrano delo",
      "name": "Hiše Žilavec",
      "body": "Krovstvo, kleparstvo in izdelava montažnih hiš, dejavni od leta 2008. Stran vodi dve ločeni storitveni liniji in štiri modele hiš do ene same, jasne poti do povpraševanja, za stranke po Sloveniji in Avstriji.",
      "meta": "Krovske in kleparske storitve, Robert Žilavec s.p., Gornja Radgona",
      "project": "Oglejte si projekt",
      "visit": "Obiščite spletno stran",
      "newTab": "(odpre se v\u00a0novem zavihku)"
    },
    "study": {
      "name": "VIVELLE Beauty",
      "tag": "koncept",
      "alt": "Koncept VIVELLE Beauty",
      "title": "Samoiniciativno delo, po istem merilu",
      "body": "Uredniški koncept spletne strani za luksuzni salon.",
      "link": "Oglejte si koncept"
    },
    "process": {
      "title": "Od prvega pogovora do\u00a0objave",
      "steps": [
        {
          "title": "Brezplačen osnutek",
          "body": "Osnutek vaše naslovne strani vidite, še preden karkoli naročite."
        },
        {
          "title": "Dogovor",
          "body": "Obseg, struktura in rok. Ceno poznate pred začetkom dela."
        },
        {
          "title": "Izdelava",
          "body": "Oblikovanje in razvoj z\u00a0dvema krogoma popravkov."
        },
        {
          "title": "Objava",
          "body": "Pomoč pri prvi povezavi domene in gostovanja ter 14 dni podpore."
        }
      ]
    },
    "services": {
      "title": "Kaj izdelujemo",
      "items": [
        {
          "title": "Spletne strani za podjetja",
          "body": "Celovite predstavitvene strani po meri, zasnovane za jasnost, hitrost in profesionalen prvi vtis."
        },
        {
          "title": "Enostranske strani",
          "body": "Osredotočene predstavitve za manjša podjetja, samostojne podjetnike in posamezne ponudbe."
        },
        {
          "title": "Prenova in optimizacija",
          "body": "Obstoječa stran z\u00a0modernejšim videzom, preglednejšo strukturo in boljšo izkušnjo na telefonih."
        }
      ]
    },
    "pricing": {
      "title": "Tri velikosti, cena vnaprej",
      "lead": "Enkratno plačilo, brez mesečne naročnine.",
      "body": "Vsak paket vključuje en jezik, dva kroga popravkov in 14 dni podpore po objavi.",
      "addon": "Dodatni jezik: 50\u00a0€ za vsak dodaten jezik, ne za podstran.",
      "included": "Kaj je vključeno",
      "plans": [
        {
          "key": "start",
          "pageLabel": "Obseg strani: 1",
          "name": "Start",
          "meta": "Ena stran",
          "price": "200\u00a0€",
          "body": "Za manjša podjetja in samostojne podjetnike, ki potrebujejo jasno predstavitev na spletu.",
          "features": [
            "Enostranska spletna stran",
            "Moderen odziven dizajn",
            "Prilagojeno za telefone in tablice",
            "Kontaktni podatki in povezave",
            "Kontaktni obrazec",
            "Osnovna optimizacija za Google (naslovi, opisi, hitrost)",
            "Osnovno obvestilo o\u00a0piškotkih in tehnična priprava",
            "Dva kroga popravkov pred objavo",
            "14 dni podpore po objavi (tehnične napake)"
          ],
          "choose": "Izberite Start"
        },
        {
          "key": "business",
          "pageLabel": "Obseg strani: 5",
          "name": "Business",
          "badge": "Najbolj priljubljen",
          "meta": "Do 5 podstrani",
          "price": "350\u00a0€",
          "body": "Za podjetja, ki potrebujejo bolj celovito in profesionalno spletno stran.",
          "inherits": "Vse iz paketa Start, in še:",
          "features": [
            "Do 5 podstrani",
            "Prilagojen dizajn po meri",
            "Prikaz lokacije na zemljevidu (Google Maps)",
            "Povezave z\u00a0družbenimi omrežji",
            "Napredna optimizacija hitrosti"
          ],
          "choose": "Izberite Business"
        },
        {
          "key": "premium",
          "pageLabel": "Obseg strani: 10",
          "name": "Premium",
          "meta": "Do 10 podstrani",
          "price": "550\u00a0€",
          "body": "Za podjetja, ki želijo naprednejšo in obsežnejšo spletno stran.",
          "inherits": "Vse iz paketa Business, in še:",
          "features": [
            "Do 10 podstrani",
            "Premium dizajn po meri",
            "Napredne animacije in interakcije",
            "Razširjena optimizacija za iskalnike",
            "Dodatni razdelki in funkcionalnosti po meri"
          ],
          "choose": "Izberite Premium"
        }
      ]
    },
    "faq": {
      "title": "Vprašanja",
      "items": [
        {
          "q": "Kaj je brezplačen osnutek naslovne strani?",
          "a": "Vizualni predogled vaše naslovne strani, ki ga pripravimo še pred naročilom, da vidite našo zasnovo, preden se odločite. Osnutek je brezplačen in ne obvezuje k\u00a0naročilu."
        },
        {
          "q": "Kaj potrebujete od mene za začetek?",
          "a": "Besedila in vsebino priskrbite sami. Potrebujemo še osnovne podatke o\u00a0podjetju, logotip, če ga imate, in fotografije. Pisanje besedil lahko dogovorimo posebej, kot plačljivo storitev."
        },
        {
          "q": "Koliko časa traja izdelava?",
          "a": "Enostranska stran je običajno pripravljena hitreje kot večstranska. Konkretni rok se dogovorimo na začetku, glede na obseg in hitrost pregledov z\u00a0vaše strani."
        },
        {
          "q": "Sta domena in gostovanje vključena v\u00a0ceno?",
          "a": "Nista. Imate ju v\u00a0lasti sami in ju plačate neposredno ponudniku. Pomoč pri prvi povezavi je vključena."
        },
        {
          "q": "Koliko krogov popravkov je vključenih?",
          "a": "Dva kroga popravkov pred objavo. Spremembe, ki presegajo dogovorjeni obseg, ovrednotimo posebej."
        },
        {
          "q": "Kaj vključuje podpora po objavi?",
          "a": "Vsak paket vključuje 14 dni podpore po objavi, namenjene izključno odpravi tehničnih napak na predani spletni strani. Podpora ne vključuje oblikovnih sprememb, novih vsebin ali dodatnih funkcionalnosti. Te ovrednotimo posebej."
        },
        {
          "q": "Ali ponujate mesečno vzdrževanje?",
          "a": "Ni vključeno v\u00a0noben paket. Dogovorimo ga lahko posebej."
        },
        {
          "q": "Kako je s\u00a0piškotki in GDPR?",
          "a": "Stran pripravimo z\u00a0osnovnim obvestilom o\u00a0piškotkih in tehnično pripravo, ki podpira skladnost. To ni pravni nasvet in ne nadomešča pravnega pregleda."
        }
      ]
    },
    "contact": {
      "title": "Pogovorimo se o\u00a0vaši spletni strani",
      "body": "Povejte nam o\u00a0svojem podjetju in pripravili bomo brezplačen osnutek naslovne strani, brez obveznosti.",
      "name": "Ime",
      "email": "E-pošta",
      "message": "O\u00a0vašem podjetju",
      "send": "Pošljite povpraševanje"
    },
    "footer": "Neodvisni studio za spletne strani, Slovenija"
  },
  "en": {
    "skip": "Skip to content",
    "nav": {
      "work": "Work",
      "process": "Process",
      "pricing": "Pricing",
      "cta": "Free homepage draft"
    },
    "hero": {
      "title": "Websites for businesses that want more.",
      "body": "We design modern websites that present your business clearly and professionally. Before you order, we prepare a free homepage draft, with no obligation.",
      "cta": "Get a free homepage draft",
      "alt": "The Hiše Žilavec website on a desktop screen",
      "altPhone": "The Hiše Žilavec website on a phone",
      "desktop": "Desktop",
      "phone": "Phone",
      "caption": "One project. Every screen."
    },
    "work": {
      "title": "Selected work",
      "name": "Hiše Žilavec",
      "body": "A roofing, sheet-metal and prefabricated-home business, trading since 2008. The website brings two distinct services and four house models together into one clear route to an enquiry, for customers across Slovenia and Austria.",
      "meta": "Krovske in kleparske storitve, Robert Žilavec s.p., Gornja Radgona, Slovenia",
      "project": "View project",
      "visit": "Visit website",
      "newTab": "(opens in a new tab)"
    },
    "study": {
      "name": "VIVELLE Beauty",
      "tag": "concept",
      "alt": "VIVELLE Beauty concept",
      "title": "Self-initiated work, held to the same standard",
      "body": "An editorial website concept for a luxury salon.",
      "link": "View concept"
    },
    "process": {
      "title": "From first conversation to launch",
      "steps": [
        {
          "title": "Free homepage draft",
          "body": "See a draft of your homepage before you order anything."
        },
        {
          "title": "Scope and price",
          "body": "We agree the scope, structure and timeline. You know the price before work starts."
        },
        {
          "title": "Design and build",
          "body": "Design and development, with two rounds of revisions."
        },
        {
          "title": "Launch",
          "body": "Help connecting your domain and hosting for the first time, plus 14 days of support."
        }
      ]
    },
    "services": {
      "title": "What we build",
      "items": [
        {
          "title": "Business websites",
          "body": "Custom websites designed to be clear and fast, and to make a professional first impression."
        },
        {
          "title": "One-page websites",
          "body": "A focused single page for a small business, a sole trader or one particular offer."
        },
        {
          "title": "Redesign and optimisation",
          "body": "Your existing website with a more modern look, a clearer structure and a better experience on phones."
        }
      ]
    },
    "pricing": {
      "title": "Three packages, priced upfront",
      "lead": "One-off payment. No monthly subscription.",
      "body": "Every package includes one language, two rounds of revisions and 14 days of support after launch.",
      "addon": "Extra languages: €50 each. Charged per language, not per page.",
      "included": "What’s included",
      "plans": [
        {
          "key": "start",
          "pageLabel": "Page count: 1",
          "name": "Start",
          "meta": "One page",
          "price": "€200",
          "body": "For small businesses and sole traders who need a clear online presence.",
          "features": [
            "One-page website",
            "Modern, responsive design",
            "Optimised for phones and tablets",
            "Contact details and links",
            "Contact form",
            "Basic Google optimisation (titles, descriptions, speed)",
            "Basic cookie notice and technical setup",
            "Two rounds of revisions before launch",
            "14 days of support after launch (technical fixes)"
          ],
          "choose": "Choose Start"
        },
        {
          "key": "business",
          "pageLabel": "Page count: 5",
          "name": "Business",
          "badge": "Most popular",
          "meta": "Up to 5 pages",
          "price": "€350",
          "body": "For businesses that need a more complete, professional website.",
          "inherits": "Everything in Start, plus:",
          "features": [
            "Up to 5 pages",
            "Custom design",
            "Location map (Google Maps)",
            "Social media links",
            "Advanced speed optimisation"
          ],
          "choose": "Choose Business"
        },
        {
          "key": "premium",
          "pageLabel": "Page count: 10",
          "name": "Premium",
          "meta": "Up to 10 pages",
          "price": "€550",
          "body": "For businesses that want a larger, more advanced website.",
          "inherits": "Everything in Business, plus:",
          "features": [
            "Up to 10 pages",
            "Premium custom design",
            "Advanced animations and interactions",
            "Extended search engine optimisation",
            "Additional custom sections and features"
          ],
          "choose": "Choose Premium"
        }
      ]
    },
    "faq": {
      "title": "Questions",
      "items": [
        {
          "q": "What is the free homepage draft?",
          "a": "A visual preview of your homepage, prepared before you order, so you can see our design direction before deciding. It is free, and you are under no obligation to order."
        },
        {
          "q": "What do you need from me to get started?",
          "a": "You provide the text and content. We also need some basic details about your business, photographs and your logo, if you have one. Copywriting can be arranged separately as a paid service."
        },
        {
          "q": "How long does it take?",
          "a": "A one-page site is usually ready sooner than a multi-page one. We agree a specific timeline at the start, based on scope and how quickly reviews come back from your side."
        },
        {
          "q": "Are a domain and hosting included in the price?",
          "a": "No. They belong to you, and you pay the provider directly. Help with the initial connection is included."
        },
        {
          "q": "How many rounds of revisions are included?",
          "a": "Two rounds of revisions before launch. Changes beyond the agreed scope are quoted separately."
        },
        {
          "q": "What does post-launch support cover?",
          "a": "Every package includes 14 days of support after launch, covering only the fixing of technical errors in the delivered website. It does not cover design changes, new content or additional functionality. Those are quoted separately."
        },
        {
          "q": "Do you offer monthly maintenance?",
          "a": "It is not included in any package, but it can be arranged separately."
        },
        {
          "q": "What about cookies and GDPR?",
          "a": "Sites are prepared with a basic cookie notice and technical setup that supports compliance. This is not legal advice and does not replace a legal review."
        }
      ]
    },
    "contact": {
      "title": "Let’s talk about your website",
      "body": "Tell us about your business and we’ll prepare a free homepage draft, with no obligation.",
      "name": "Name",
      "email": "Email",
      "message": "About your business",
      "send": "Send enquiry"
    },
    "footer": "Independent web design studio based in Slovenia"
  }
} as const satisfies Record<Locale, unknown>;
