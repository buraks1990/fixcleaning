// Centrale inhoud van de website. Pas hier teksten, diensten en contactgegevens aan.

export const site = {
  name: 'Fix Cleaning',
  description:
    'Gevelreiniging, glasbewassing en gebouwonderhoud voor bedrijfspanden, winkels, gemeenten en VvE’s.',
  // Vul je eigen gegevens in; lege velden worden niet getoond.
  phone: '',
  email: '',
  whatsapp: '',
  // Formulier-endpoint (bijv. https://formspree.io/f/xxxx). Leeg = het formulier opent een e-mail naar `email`.
  formEndpoint: '',
};

export const usps = [
  'Eén aanspreekpunt voor gevel, glas, dak en hal',
  'Inspectie op locatie vóór de offerte',
  'Reinigen, voegen en impregneren in één opdracht',
];

export interface Service {
  slug: string;
  title: string;
  h1: string;
  short: string;
  intro: string;
  image: string;
  when: string[];
  spec: [string, string][];
  steps: [string, string][];
  faq: [string, string][];
}

export const services: Service[] = [
  {
    slug: 'gevelreiniging',
    title: 'Gevelreiniging',
    h1: 'Gevelreiniging voor bedrijven, winkels en VvE’s',
    short: 'Algen, roet en verkeersvuil weg, met een methode die past bij steen en voeg.',
    intro:
      'Elke gevel vraagt om een eigen aanpak. Wij kiezen de methode per geveltype: mild genoeg voor de steen en de voegen, krachtig genoeg voor algen, roet en verkeersvuil.',
    image: 'gevelreiniging.webp',
    when: [
      'Groene of zwarte aanslag onder vensterbanken en waterslagen',
      'Een vuile onderste meter door verkeer en opspattend water',
      'Kalkuitbloei of roestvlekken op metselwerk',
      'De gevel moet schoon zijn vóór voegen, schilderen of impregneren',
    ],
    spec: [
      ['Methode', 'Lage druk, stoom, chemisch of fijnstralen, afgestemd op het materiaal'],
      ['Geschikt voor', 'Baksteen, natuursteen, beton, stucwerk en panelen'],
      ['Frequentie', 'Gemiddeld eens per 3 tot 7 jaar'],
      ['Overlast', 'Afzetting, bescherming van kozijnen en beplanting, werk buiten openingstijden mogelijk'],
      ['Combineert met', 'Impregneren, voegwerk en graffiti verwijderen'],
    ],
    steps: [
      ['Beoordelen', 'We bekijken steen, voeg, vervuiling en bereikbaarheid.'],
      ['Proefvlak', 'We testen de methode op een onopvallende plek.'],
      ['Reinigen', 'Van boven naar beneden, met bescherming van kozijnen en groen.'],
      ['Opleveren', 'Samen nalopen, met advies over bescherming en onderhoud.'],
    ],
    faq: [
      ['Beschadigt reinigen de steen of de voegen?', 'Niet als de methode klopt. Daarom zetten we eerst een proefvlak en kiezen we de druk en het middel per gevel.'],
      ['Moet de gevel daarna geïmpregneerd worden?', 'Niet altijd. Bij poreuze steen of een gevel die snel weer groen wordt, adviseren we het wel.'],
      ['Kunnen jullie hoge gevels bereiken?', 'Ja, met een hoogwerker, steiger of met valbeveiliging vanaf het dak.'],
    ],
  },
  {
    slug: 'glasbewassing',
    title: 'Glasbewassing',
    h1: 'Glasbewassing voor winkels, kantoren en VvE’s',
    short: 'Etalages, ramen en glazen gevels streeploos schoon, op een vaste dag.',
    intro:
      'Wij wassen etalages, kantoorramen en glazen gevels. We plannen zo dat uw zaak gewoon open kan blijven.',
    image: 'medewerker-borst.webp',
    when: [
      'Etalages die na een week al dof ogen',
      'Kantoren of complexen zonder vast glasbewassingsschema',
      'Oplevering na een verbouwing, met cementsluier en stickerresten',
      'Hoge ramen die zonder hulpmiddelen niet veilig te bereiken zijn',
    ],
    spec: [
      ['Methode', 'Traditioneel met wisser en spons, of met een telescoopsteel en osmosewater voor streeploos drogen op hoogte'],
      ['Geschikt voor', 'Etalages, ramen, kozijnen, glazen gevels, lichtstraten en luifels'],
      ['Frequentie', 'Winkels vaak elke 1 à 2 weken, kantoren en VvE’s maandelijks of per kwartaal'],
      ['Overlast', 'Vroeg in de ochtend of na sluitingstijd, zodat de etalage open blijft'],
      ['Combineert met', 'Gevelreiniging en graffiti verwijderen'],
    ],
    steps: [
      ['Opname', 'We tellen de ramen, bekijken de bereikbaarheid en spreken binnen/buiten af.'],
      ['Planning', 'Een vaste dag en frequentie, met één aanspreekpunt voor wijzigingen.'],
      ['Wassen', 'Glas, kozijnen en vensterbanken; op hoogte met osmosewater.'],
      ['Controle', 'Klachten lossen we op bij het volgende bezoek of eerder.'],
    ],
    faq: [
      ['Werken jullie met een vast schema?', 'De meeste klanten kiezen een vaste frequentie. Een eenmalige beurt, bijvoorbeeld bij oplevering, kan ook.'],
      ['Wat is osmosewater?', 'Gezuiverd water zonder kalk en mineralen. Het droogt zonder strepen op, waardoor we hoge ramen vanaf de grond kunnen wassen met een telescoopsteel.'],
      ['Moet de winkel dicht?', 'Nee. We werken rond de openingstijden, of wassen de etalage terwijl de deur gewoon open blijft.'],
    ],
  },
  {
    slug: 'dakpannen-reinigen',
    title: 'Dakpannen reinigen',
    h1: 'Dakpannen reinigen en mos verwijderen',
    short: 'Mos en aanslag van het dak, zonder pannen te beschadigen.',
    intro:
      'Mos houdt vocht vast en verstopt dakgoten. Wij reinigen pannendaken voorzichtig en kunnen het dak daarna beschermen.',
    image: 'dakpannen.webp',
    when: [
      'Dikke mosplakken tussen en op de pannen',
      'Dakgoten die steeds verstopt raken',
      'Een dak dat er groen of zwart uitziet',
      'Voorbereiding op een coating of inspectie van het dak',
    ],
    spec: [
      ['Methode', 'Mos mechanisch verwijderen, daarna reinigen op lage druk en eventueel nabehandelen'],
      ['Geschikt voor', 'Keramische en betonnen dakpannen, leien'],
      ['Frequentie', 'Gemiddeld eens per 5 tot 8 jaar'],
      ['Overlast', 'Afzetting rond het pand, dakgoten worden na afloop schoongemaakt'],
      ['Combineert met', 'Impregneren en gevelreiniging'],
    ],
    steps: [
      ['Inspectie', 'We bekijken pannen, nokken en goten op schade.'],
      ['Mos verwijderen', 'Eerst handmatig het grove mos eraf.'],
      ['Reinigen', 'Op lage druk, zodat de toplaag van de pan heel blijft.'],
      ['Afronden', 'Goten leeg, afvoeren schoon en eventueel een beschermende behandeling.'],
    ],
    faq: [
      ['Gaan pannen niet kapot door de druk?', 'We werken op lage druk en lopen niet onnodig over het dak. Kapotte pannen melden we vooraf.'],
      ['Komt het mos snel terug?', 'Met een nabehandeling duurt het veel langer voordat er weer mos groeit.'],
    ],
  },
  {
    slug: 'graffiti-verwijderen',
    title: 'Graffiti verwijderen',
    h1: 'Graffiti verwijderen, snel en zonder schaduw',
    short: 'Graffiti weg van steen, beton en metaal, en voortaan beschermd.',
    intro:
      'Hoe sneller graffiti weg is, hoe kleiner de kans op nieuwe tags. Wij verwijderen het zonder het oppervlak aan te tasten en kunnen een anti-graffitilaag aanbrengen.',
    image: 'graffiti.webp',
    when: [
      'Tags op gevels, rolluiken of etalages',
      'Graffiti op tunnels, viaducten of straatmeubilair',
      'Schaduwen van eerdere, slecht verwijderde graffiti',
      'Locaties die steeds opnieuw worden beklad',
    ],
    spec: [
      ['Methode', 'Graffitiverwijderaar, stoom of fijnstralen, afhankelijk van ondergrond en verf'],
      ['Geschikt voor', 'Baksteen, natuursteen, beton, metaal en glas'],
      ['Frequentie', 'Eenmalig, op melding of in een vaste ronde'],
      ['Overlast', 'Kort werk, vaak binnen een paar uur klaar'],
      ['Combineert met', 'Impregneren (anti-graffiti), gevelreiniging en glasbewassing'],
    ],
    steps: [
      ['Melding', 'Stuur een foto en de locatie.'],
      ['Testen', 'We testen het middel op een klein stuk.'],
      ['Verwijderen', 'Graffiti weg, zonder schaduw achter te laten.'],
      ['Beschermen', 'Desgewenst een anti-graffitilaag voor de volgende keer.'],
    ],
    faq: [
      ['Blijft er een schaduw achter?', 'Bij de juiste methode niet of nauwelijks. Daarom testen we eerst.'],
      ['Hoe werkt een anti-graffitilaag?', 'De laag zorgt dat nieuwe graffiti niet in de steen trekt, zodat die makkelijk weer af te halen is.'],
    ],
  },
  {
    slug: 'industriele-reiniging',
    title: 'Industriële reiniging',
    h1: 'Industriële reiniging van hallen en installaties',
    short: 'Bedrijfshallen, vloeren, wanden en installaties grondig schoon.',
    intro:
      'In bedrijfshallen en magazijnen hoopt vuil zich op in hoeken waar niemand komt. Wij reinigen hallen, wanden, vloeren en installaties, ook buiten werktijd.',
    image: 'industrieel.webp',
    when: [
      'Stof en vet op wanden, balken en installaties',
      'Hardnekkig vuil op hal- of magazijnvloeren',
      'Voorbereiding op een audit of inspectie',
      'Oplevering of verhuizing van een bedrijfspand',
    ],
    spec: [
      ['Methode', 'Hogedruk, stoom, schrob-zuigen en droogijs waar nodig'],
      ['Geschikt voor', 'Bedrijfshallen, magazijnen, werkplaatsen en installaties'],
      ['Frequentie', 'Eenmalig of periodiek'],
      ['Overlast', 'Buiten werktijd of in het weekend'],
      ['Combineert met', 'Gevelreiniging en glasbewassing'],
    ],
    steps: [
      ['Opname', 'We bekijken de ruimte, het vuil en de veiligheidseisen.'],
      ['Werkplan', 'Een plan met methode, planning en afzetting.'],
      ['Reinigen', 'Van hoog naar laag, met bescherming van gevoelige apparatuur.'],
      ['Oplevering', 'Samen nalopen en eventueel een onderhoudsschema afspreken.'],
    ],
    faq: [
      ['Kan het tijdens productie?', 'Liever niet. We werken bij voorkeur buiten werktijd of tijdens een stop.'],
      ['Houden jullie rekening met veiligheidsregels?', 'Ja, de veiligheidsmaatregelen staan in het werkplan en we volgen uw huisregels.'],
    ],
  },
  {
    slug: 'zandstralen',
    title: 'Zandstralen',
    h1: 'Zandstralen en fijnstralen',
    short: 'Verf, roest en hardnekkig vuil eraf, gecontroleerd en stofarm.',
    intro:
      'Met stralen verwijderen we oude verflagen, roest en hardnekkige vervuiling. We kiezen het straalmiddel en de druk per ondergrond.',
    image: 'zandstralen.webp',
    when: [
      'Oude verf- of coatinglagen die eraf moeten',
      'Roest op staal en hekwerk',
      'Vervuiling die met reinigen niet weggaat',
      'Een ondergrond die klaar moet zijn voor een nieuwe laag',
    ],
    spec: [
      ['Methode', 'Fijnstralen of zandstralen met een straalmiddel passend bij de ondergrond'],
      ['Geschikt voor', 'Steen, beton, staal, hout en metselwerk'],
      ['Frequentie', 'Eenmalig'],
      ['Overlast', 'Afzetting en afscherming tegen stof'],
      ['Combineert met', 'Voegwerk en impregneren'],
    ],
    steps: [
      ['Beoordelen', 'We bepalen ondergrond, laagdikte en straalmiddel.'],
      ['Afschermen', 'Kozijnen, glas en omgeving worden afgeplakt.'],
      ['Stralen', 'Gecontroleerd, in delen.'],
      ['Opruimen', 'Straalmiddel en afval worden netjes afgevoerd.'],
    ],
    faq: [
      ['Is stralen niet te agressief?', 'Met fijnstralen en lage druk kan het ook op gevoelige ondergronden. We testen altijd eerst.'],
      ['Geeft het veel stof?', 'We schermen de omgeving af en werken stofarm waar dat kan.'],
    ],
  },
  {
    slug: 'impregneren',
    title: 'Impregneren',
    h1: 'Impregneren van gevels en daken',
    short: 'Een onzichtbare laag die vocht, vuil en algen buiten houdt.',
    intro:
      'Na het reinigen beschermt een impregneermiddel de gevel tegen vocht en nieuwe aanslag. De steen blijft ademen en de gevel blijft langer schoon.',
    image: 'impregneren.webp',
    when: [
      'Na een gevelreiniging, zodat het resultaat langer blijft',
      'Poreuze steen die veel water opneemt',
      'Gevels die snel weer groen worden',
      'Als bescherming tegen graffiti',
    ],
    spec: [
      ['Methode', 'Waterafstotend en dampopen middel, aangebracht op een schone en droge gevel'],
      ['Geschikt voor', 'Baksteen, natuursteen, beton en dakpannen'],
      ['Frequentie', 'Gemiddeld eens per 8 tot 10 jaar'],
      ['Overlast', 'Weinig; de gevel moet een paar dagen droog blijven'],
      ['Combineert met', 'Gevelreiniging, voegwerk en dakpannen reinigen'],
    ],
    steps: [
      ['Controleren', 'De gevel moet schoon, heel en droog zijn.'],
      ['Afschermen', 'Glas en kozijnen worden beschermd.'],
      ['Aanbrengen', 'Gelijkmatig, met de juiste hoeveelheid per m².'],
      ['Uitharden', 'We geven advies over droogtijd en onderhoud.'],
    ],
    faq: [
      ['Verandert de kleur van de gevel?', 'Nee, het middel is kleurloos.'],
      ['Kan de muur nog ademen?', 'Ja, we gebruiken dampopen middelen.'],
    ],
  },
  {
    slug: 'voegwerk',
    title: 'Voegwerk',
    h1: 'Voegwerk herstellen en vernieuwen',
    short: 'Losse of verweerde voegen uitslijpen en opnieuw voegen.',
    intro:
      'Slechte voegen laten water door en tasten het metselwerk aan. Wij slijpen oude voegen uit en voegen opnieuw, passend bij de kleur en het profiel van de gevel.',
    image: 'voegwerk.webp',
    when: [
      'Voegen die brokkelen of loslaten',
      'Vochtplekken aan de binnenkant van de muur',
      'Scheuren in het metselwerk',
      'Na het reinigen, als de voegen zichtbaar slecht blijken',
    ],
    spec: [
      ['Methode', 'Uitslijpen, schoonblazen en opnieuw voegen'],
      ['Geschikt voor', 'Baksteen en natuursteen'],
      ['Frequentie', 'Eens per 30 tot 50 jaar, plaatselijk herstel vaker'],
      ['Overlast', 'Stof bij het uitslijpen; we schermen af'],
      ['Combineert met', 'Gevelreiniging en impregneren'],
    ],
    steps: [
      ['Inspectie', 'We bepalen welke voegen hersteld moeten worden.'],
      ['Uitslijpen', 'Oude voeg eruit tot de juiste diepte.'],
      ['Voegen', 'In de kleur en het profiel van de gevel.'],
      ['Afwerken', 'Gevel schoon opleveren en eventueel impregneren.'],
    ],
    faq: [
      ['Kan alleen een deel worden hersteld?', 'Ja, plaatselijk herstel kan; we letten erop dat de kleur aansluit.'],
      ['Wat is de juiste volgorde?', 'Eerst reinigen, dan voegen, daarna impregneren.'],
    ],
  },
];

export interface Audience {
  slug: string;
  title: string;
  h1: string;
  short: string;
  intro: string;
  image: string;
  points: string[];
  services: string[];
}

export const audiences: Audience[] = [
  {
    slug: 'bedrijfspanden',
    title: 'Bedrijven en kantoren',
    h1: 'Onderhoud voor bedrijfspanden en kantoren',
    short: 'Een representatief pand, zonder dat uw bedrijf er last van heeft.',
    intro: 'Uw pand is uw visitekaartje. Wij houden gevel, glas en hal schoon, en plannen het werk buiten werktijd als dat beter uitkomt.',
    image: 'bedrijfspand.webp',
    points: ['Werk voor of na werktijd, of in het weekend', 'Eén aanspreekpunt voor gevel, glas en hal', 'Eenmalig of periodiek onderhoud'],
    services: ['gevelreiniging', 'glasbewassing', 'industriele-reiniging', 'impregneren'],
  },
  {
    slug: 'winkels',
    title: 'Winkels en winkelcentra',
    h1: 'Schone etalages voor winkels en winkelcentra',
    short: 'Vaste glasbewassing en snel weg met graffiti.',
    intro: 'Een schone etalage verkoopt. Wij wassen uw glas op een vaste dag en halen graffiti snel weg, zonder dat u dicht hoeft.',
    image: 'medewerker-borst.webp',
    points: ['Wekelijks, tweewekelijks of maandelijks', 'Voor openingstijd of na sluitingstijd', 'Eén winkel of een heel winkelcentrum'],
    services: ['glasbewassing', 'graffiti-verwijderen', 'gevelreiniging'],
  },
  {
    slug: 'gemeenten',
    title: 'Gemeenten en overheid',
    h1: 'Reiniging voor gemeenten en overheid',
    short: 'Graffiti, gevels en objecten in de openbare ruimte.',
    intro: 'Van tunnel tot gemeentehuis: wij reinigen en beschermen objecten in de openbare ruimte, eenmalig of in een vaste ronde, met rapportage voor het dossier.',
    image: 'graffiti.webp',
    points: ['Op melding met een afgesproken reactietijd', 'Foto’s voor en na, werkplan voor het dossier', 'Raamovereenkomst of aanbesteding mogelijk'],
    services: ['graffiti-verwijderen', 'gevelreiniging', 'voegwerk', 'impregneren'],
  },
  {
    slug: 'vve',
    title: 'VvE’s en beheerders',
    h1: 'Gevel- en glasonderhoud voor VvE’s',
    short: 'Een offerte die u kunt voorleggen aan de ALV.',
    intro: 'Wij maken een duidelijke offerte per onderdeel, die past in uw meerjarenonderhoudsplan. Bewoners krijgen vooraf een brief.',
    image: 'vve-complex.webp',
    points: ['Offerte per onderdeel, geschikt voor de ALV', 'Bewonersbrief vóór de uitvoering', 'Past in het meerjarenonderhoudsplan'],
    services: ['gevelreiniging', 'dakpannen-reinigen', 'voegwerk', 'glasbewassing', 'impregneren'],
  },
  {
    slug: 'organisaties',
    title: 'Scholen, zorg en organisaties',
    h1: 'Onderhoud voor scholen, zorg en organisaties',
    short: 'Werk in de vakantie of het weekend, veilig rond gebruikers.',
    intro: 'Scholen, zorglocaties, sportclubs en kerken: wij plannen het werk wanneer het gebouw leeg is en houden ingangen en looproutes vrij.',
    image: 'school.webp',
    points: ['Uitvoering in de schoolvakantie of het weekend', 'Looproutes en ingangen blijven vrij', 'Eén of meerdere gebouwen'],
    services: ['glasbewassing', 'dakpannen-reinigen', 'gevelreiniging', 'impregneren'],
  },
  {
    slug: 'particulieren',
    title: 'Particulieren',
    h1: 'Gevel, dak en ramen van uw woning',
    short: 'Ook voor uw woning, of samen met de buren.',
    intro: 'Ook particulieren kunnen bij ons terecht voor gevel, dak en ramen. Samen met de buren laten doen? Dan wordt het vaak voordeliger.',
    image: 'particulier-woning.webp',
    points: ['Rijwoning, twee-onder-een-kap of vrijstaand', 'Samen met buren of de hele straat', 'Vrijblijvende inspectie aan huis'],
    services: ['gevelreiniging', 'dakpannen-reinigen', 'glasbewassing', 'impregneren'],
  },
];

export const faqHome: [string, string][] = [
  ['Wat kost gevelreiniging of glasbewassing?', 'Dat hangt af van het oppervlak, de bereikbaarheid, de vervuiling en de methode. Na de inspectie ontvangt u een vaste prijs per onderdeel.'],
  ['Kunnen meerdere diensten in één opdracht?', 'Ja. Reinigen, voegen en impregneren plannen we in één keer, met één aanspreekpunt.'],
  ['Hebben we last van de werkzaamheden?', 'Zo min mogelijk. We werken buiten openingstijden als dat nodig is en houden ingangen vrij.'],
  ['Krijgen we een werkplan?', 'Ja, bij de offerte zit een werkplan met methode, planning, afzetting en veiligheid.'],
  ['Hoe werkt u veilig op hoogte?', 'Met een hoogwerker, steiger of valbeveiliging, afhankelijk van het pand.'],
  ['In welke regio werkt u?', 'Vermeld de locatie in uw aanvraag, dan laten we snel weten of en wanneer we kunnen komen.'],
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
