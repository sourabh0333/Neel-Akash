/**
 * ─────────────────────────────────────────────────────────────
 *  PENGUIN BEACH CAMP — single source of truth.
 *  Everything the owner may want to change lives in this file.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /**
   * The live address — every canonical URL, the sitemap and robots.txt are
   * built from it. Set NEXT_PUBLIC_SITE_URL to the real domain when the site
   * goes live (e.g. https://penguinbeachcamp.in); the fallback is only a
   * placeholder and must not be what search engines see.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://penguinbeachcamp.example",
  name: "Penguin Beach Camp",
  /**
   * The camp's former name, which its Google Maps listing still carries.
   * Named in the structured data so search ties the old listing to the
   * camp as it is now; drop it once the listing is renamed.
   */
  googleName: "Neel Akash Tourist Camp",
  // The same name written in Bengali script (a transliteration, not a
  // translation) — shown beside the English in the nav, intro and footer.
  nameBn: "পেঙ্গুইন বিচ ক্যাম্প",
  tagline: "Where the blue sky ends and the sea begins",
  description:
    "A sea-facing beach retreat on Mousuni Island — tents, cottages and bonfire nights on the edge of the Bay of Bengal, three hours from Kolkata.",

  owner: {
    name: "Bijoy Jana",
    role: "Proprietor",
    phone: "+91 98325 15735",
    phoneRaw: "+919832515735",
    whatsapp: "919832515735",
    /**
     * Every number guests can call, the main one first. The others are
     * shown beside the main number wherever the site offers a call.
     * `whatsapp` (digits only) marks a number that is also on WhatsApp.
     */
    phones: [
      { display: "+91 98325 15735", raw: "+919832515735", whatsapp: "919832515735" },
      { display: "+91 92391 81660", raw: "+919239181660", whatsapp: "919239181660" },
      { display: "+91 80016 96332", raw: "+918001696332" },
    ] as { display: string; raw: string; whatsapp?: string }[],
  },

  location: {
    village: "Kusumtala",
    island: "Mousuni Island",
    block: "Namkhana",
    district: "South 24 Parganas",
    state: "West Bengal",
    pin: "743357",
    country: "India",
    // Approximate: Kusumtala, on the island's west shore — refine once the
    // exact plot is surveyed.
    lat: 21.6667,
    lng: 88.2,
    full: "Kusumtala, Mousuni Island, Namkhana, South 24 Parganas, West Bengal 743357",
    // The camp's own pin on Google Maps (still under its former name), so
    // "Open in Google Maps" and its directions land on the camp itself.
    // Update the query if the listing is renamed to Penguin Beach Camp.
    mapsQuery: "Neel+Akash+Tourist+Camp+Mousuni+Island",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Neel+Akash+Tourist+Camp+Mousuni+Island",
  },

  stats: [
    { value: "120", unit: "km", label: "from Kolkata" },
    { value: "4.5", unit: "km", label: "of open beach" },
    { value: "12", unit: "", label: "tents & cottages" },
    { value: "24/7", unit: "", label: "power & water" },
  ],
} as const;

/* ── Accommodation ─────────────────────────────────────────── */

export type Stay = {
  id: string;
  name: string;
  kicker: string;
  blurb: string;
  price: number;
  /** Regular price, shown struck through when `price` is a discount. */
  originalPrice?: number;
  priceNote: string;
  /** Whether the price includes the full meal plan in `meals`. */
  mealsIncluded: boolean;
  capacity: string;
  features: string[];
  image: string;
  /** Where the photograph's subject sits (CSS object-position), for wide crops. */
  focus?: string;
  /** More photographs of the stay, shown on its own page and in the gallery. */
  photos?: { src: string; alt: string; tall?: boolean }[];
};

export const stays: Stay[] = [
  {
    id: "sea-facing-tent",
    name: "Sea-Facing Tent",
    kicker: "01 — Closest to the water",
    blurb:
      "Canvas pitched on the sand, mouth open to the Bay. You will hear the tide turn at three in the morning and you will not mind.",
    price: 900,
    priceNote: "per person / night",
    mealsIncluded: true,
    capacity: "2 – 3 guests",
    features: ["Direct beach access", "Attached washroom", "Power & fan", "Mosquito nets"],
    image:
      "/images/tent-sunset-view.jpg",
    // The sunset sits in the upper half; keep it in a wide crop.
    focus: "45% 12%",
    photos: [
      { src: "/images/tent-sunset-view.jpg", alt: "The view from inside the tent at sunset: bedding in front, the sky over the bamboo railing" },
      { src: "/images/camp-tent.jpg", alt: "A dome tent made up with bedding under the canopy", tall: true },
    ],
  },
  {
    id: "cottage",
    name: "Cottage",
    kicker: "02 — A proper room",
    blurb:
      "Bright painted walls, a double bed made up with fresh sheets and a blanket, a fan, and a bathroom of your own through the inner door. The quiet upgrade for anyone who wants a door that latches.",
    price: 1200,
    priceNote: "per person / night",
    mealsIncluded: true,
    capacity: "2 – 4 guests",
    features: ["Attached bathroom", "Double bed", "Wall fan", "Veranda outside"],
    image:
      "/images/room-tiedye-wide.jpg",
    focus: "50% 55%",
    photos: [
      { src: "/images/room-tiedye-wide.jpg", alt: "A cottage room: double bed with an orange tie-dye cover, wall fan, AC and the bathroom door" },
      { src: "/images/room-mandala-wide.jpg", alt: "Another cottage room, with a mandala bedspread, pink and green walls and its own bathroom" },
      { src: "/images/room-tiedye-bed.jpg", alt: "The double bed made up with a folded blanket under a wall fan", tall: true },
      { src: "/images/room-patchwork-wide.jpg", alt: "A cottage room with a patchwork bedspread, pillows and a folded blanket" },
      { src: "/images/room-tiedye-door.jpg", alt: "Looking in from the door: the bed, the tiled floor and the bathroom beyond" },
      { src: "/images/room-patchwork-door.jpg", alt: "The patchwork room from the doorway, with the bathroom straight ahead", tall: true },
      { src: "/images/room-mandala-bed.jpg", alt: "The mandala room's bed beneath the wall fan and the AC", tall: true },
      { src: "/images/room-patchwork-fan.jpg", alt: "The patchwork room's bed and wall fan against pink, green and yellow walls", tall: true },
      { src: "/images/room-bathroom.jpg", alt: "An attached bathroom: western toilet, shower and tap", tall: true },
      { src: "/images/cottage-veranda.jpg", alt: "The cottage veranda at night, strung with coloured lights", tall: true },
    ],
  },
  {
    id: "group-special",
    name: "Group Special",
    kicker: "03 — Bring everyone",
    blurb:
      "Friends, family or the whole office: one flat price for the group, instead of counting heads at the gate.",
    price: 3000,
    originalPrice: 4000,
    priceNote: "per night",
    // Not yet confirmed with the owner — don't promise meals until it is.
    mealsIncluded: false,
    capacity: "Whole group",
    features: ["One price for the whole group", "Book directly by phone or WhatsApp"],
    image:
      "/images/room-group.jpg",
    focus: "50% 60%",
    photos: [
      { src: "/images/room-group.jpg", alt: "A room made up for a group: a large bed with four pillows, a towel and a folded blanket, wall fan and AC" },
      { src: "/images/camp-gazebo.jpg", alt: "The thatched hut with its bamboo seating, strung with lights" },
    ],
  },
];

/* ── Experiences ───────────────────────────────────────────── */

export type Experience = {
  index: string;
  title: string;
  time: string;
  copy: string;
  image: string;
};

export const experiences: Experience[] = [
  {
    index: "I",
    title: "Sunrise over the Chinai",
    time: "05:20",
    copy:
      "The river side wakes first. Fishing boats push off in the half-light while the island is still the colour of ash and rose.",
    image:
      "/images/beach-sun-horizon.jpg",
  },
  {
    index: "II",
    title: "The long walk at low tide",
    time: "09:00",
    copy:
      "When the water pulls back it leaves kilometres of hard, mirrored sand. Red crabs scatter. The horizon does not.",
    image:
      "/images/beach-wide-day.jpg",
  },
  {
    index: "III",
    title: "Boats to Kakramarir Chor",
    time: "15:30",
    copy:
      "A country boat, an hour of brown water, and a sandbar full of migratory birds that have not learned to be afraid of people.",
    image:
      "/images/beach-boats-nets.jpg",
  },
  {
    index: "IV",
    title: "Bonfire and barbecue",
    time: "19:45",
    copy:
      "Driftwood, a guitar if someone brought one, fish off the coals, and a sky doing what it cannot do over Kolkata.",
    image:
      "/images/camp-bonfire.jpg",
  },
];

/* ── Kitchen ───────────────────────────────────────────────── */

export const kitchen = {
  heading: "The kitchen",
  copy:
    "Everything is cooked to order by the family, on the day it is bought. The fish came off a boat this morning; nobody here is pretending otherwise.",
};

export type Dish = {
  name: string;
  bn: string;
  note: string;
  image: string;
};

export type Meal = {
  time: string;
  label: string;
  bn: string;
  dishes: Dish[];
};

/**
 * The stay's running order, transcribed from the camp's own menu card:
 * arrival, lunch, evening snacks, dinner, then breakfast the next morning.
 * Meals are served, not ordered. Each `bn` is the card's wording; items the
 * card lists without a photo of their own are folded into the nearest dish.
 */
export const meals: Meal[] = [
  {
    time: "Arrival",
    label: "Welcome",
    bn: "প্রথমে",
    dishes: [
      {
        name: "Welcome Drink",
        bn: "ওয়েলকাম ড্রিংক",
        note: "Something cold the moment you arrive",
        image: "/images/camp-welcome-daab.jpg",
      },
    ],
  },
  {
    time: "13:30",
    label: "Lunch",
    bn: "দুপুরের খাবার",
    dishes: [
      {
        name: "Bhaat, Dal & Sabji",
        bn: "ভাত, ডাল, সব্জী, আমের চাট, স্যালাড ও পাঁপড়",
        note: "Rice, dal and the day's vegetables, with aamer chaat (mango chutney), salad and papad",
        image: "/images/dish-posto.jpg",
      },
      {
        name: "Pomfret",
        bn: "পমপ্লেট",
        note: "Pomfret from the bay",
        image: "/images/dish-paturi.jpg",
      },
      {
        name: "Chingri",
        bn: "চিংড়ি",
        note: "Prawns from the bay",
        image: "/images/dish-malaikari.jpg",
      },
    ],
  },
  {
    time: "17:30",
    label: "Evening snacks",
    bn: "বিকেলের চা",
    dishes: [
      {
        name: "Cha, Muri & Veg Pakora",
        bn: "চা, মুড়ি ও ভেজ পকোড়া",
        note: "Tea, puffed rice and hot vegetable fritters, taken facing the water",
        image: "/images/dish-telebhaja.jpg",
      },
    ],
  },
  {
    time: "21:00",
    label: "Dinner",
    bn: "রাতের খাবার",
    dishes: [
      {
        name: "Bhaat or Roti, Dal & Sabji",
        bn: "ভাত/রুটি, ডাল ও সব্জী",
        note: "Rice or roti, dal and the day's vegetables",
        image: "/images/dish-mangsho.jpg",
      },
      {
        name: "Chicken",
        bn: "চিকেন",
        note: "Chicken, to go with the rice or roti",
        image: "/images/dish-kalia.jpg",
      },
    ],
  },
  {
    time: "08:30",
    label: "Next morning",
    bn: "পরের দিন সকালে",
    dishes: [
      {
        name: "Luchi & Aloor Torkari",
        bn: "চা, বিস্কুট, লুচি, আলুর তরকারী ও ডিম সেদ্ধ",
        note: "Puffed fried bread and potato curry, with a boiled egg — and tea and biscuits to start",
        image: "/images/dish-luchi.jpg",
      },
    ],
  },
];

/* ── Getting here ──────────────────────────────────────────── */

/** For guests coming by road instead of the train. */
export const drivingRoute = ["Diamond Harbour", "Kakdwip", "Namkhana Bridge", "7 Mile", "Hujjaiter Ghat"];

/**
 * The ghat everyone crosses from, on the Bakkhali road side of the Chinai —
 * "Hujjaiter Kheya Ghat" on Google Maps. Locally it is also written Hujuter
 * or Hujjuti, so those are named once on the page for anyone searching.
 */
export const ghat = {
  name: "Hujjaiter Ghat",
  full: "Hujjaiter Kheya Ghat",
  aka: "Hujuter or Hujjuti Ghat",
  landmark: "7 Mile",
  /**
   * What is waiting there, shown wherever the site talks about arriving.
   * Photos are placeholders until the owner sends pictures of the parking
   * and the counter; replace the files and keep the names.
   */
  facilities: [
    {
      id: "parking",
      title: "Car parking",
      place: "Indira Gandhi Car Parking Centre",
      where: "On the road, a short walk before the ghat",
      price: "₹100",
      priceNote: "per night",
      text: "Cars and bikes stay on this side of the Chinai. Leave yours at the Indira Gandhi Car Parking Centre, on the road a short walk before the ghat, and walk down to the boat.",
      image: "/images/arrive-parking.jpg",
      alt: "A motorbike parked for the night",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Indira+Gandhi+Car+Parking+Centar+Hujjaiter+Kheya+Ghat",
    },
    {
      id: "booking",
      title: "Our booking counter",
      place: "Penguin Beach Camp counter",
      where: "At Hujjaiter Kheya Ghat",
      price: undefined,
      priceNote: undefined,
      text: "Penguin Beach Camp has its own counter at the ghat. Turn up without a booking and we will sort out a tent or cottage there and then.",
      image: "/images/arrive-booking.jpg",
      alt: "The camp garden at night, lit up beyond the tables",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hujjaiter+Kheya+Ghat",
    },
  ],
};

/**
 * The route, leg by leg. `from`/`to` name the stations on the route map and
 * the tickets; `minutes` drives the trip clock (approximate, like `duration`).
 */
export const journey = [
  {
    step: "01",
    mode: "Rail",
    title: "Sealdah → Namkhana",
    from: "Sealdah",
    to: "Namkhana",
    minutes: 180,
    detail:
      "The Namkhana Local runs from Sealdah South. Roughly three hours through the delta.",
    duration: "≈ 3 hrs",
  },
  {
    step: "02",
    mode: "Road",
    title: "Namkhana → Hujjaiter Ghat",
    from: "Namkhana",
    to: "Hujjaiter Ghat",
    minutes: 35,
    detail:
      "A toto or auto from the station over the Namkhana Bridge, down the Bakkhali road to 7 Mile, then right to Hujjaiter Kheya Ghat. Car parking is just before the ghat; our booking counter is at the ghat.",
    duration: "≈ 35 min",
  },
  {
    step: "03",
    mode: "River",
    title: "Cross the Chinai",
    from: "Hujjaiter Ghat",
    to: "Mousuni Island",
    minutes: 15,
    detail:
      "A country boat across the Chinai to Mousuni, landing by Kusumtala. Boats run with the tide, so tell us your train and we will time it for you.",
    duration: "≈ 15 min",
  },
  {
    step: "04",
    mode: "Arrival",
    title: "Kusumtala → Penguin Beach Camp",
    from: "Mousuni Island",
    to: "Penguin Beach Camp",
    minutes: 15,
    detail:
      "A toto due west through Kusumtala, past the paddy and the betel groves, to the camp on the island's west shore. We meet you at the ghat if you let us know you are coming.",
    duration: "≈ 15 min",
  },
];

/* ── Gallery ───────────────────────────────────────────────── */

/**
 * The photo strip (Home) and the first frames of the gallery wall.
 * `ratio` is width ÷ height — it sets each frame's width in the strip.
 * `group` files a frame on the gallery wall (default "Island").
 */
export const gallery: { src: string; alt: string; place: string; ratio: number; group?: "Island" | "Camp" }[] = [
  {
    src: "/images/beach-wide-day.jpg",
    alt: "The open beach at low tide: wet sand, the surf, and the sea wall stretching away",
    place: "Baliara",
    ratio: 1.45,
  },
  {
    src: "/images/beach-boats-nets.jpg",
    alt: "Country boats drawn up on the sand, fish drying on blue nets",
    place: "The boats",
    ratio: 0.8,
  },
  {
    src: "/images/beach-sun-boat.jpg",
    alt: "The sun low over the bay, a country boat on the water and wet sand gleaming",
    place: "Bay of Bengal",
    ratio: 1.2,
  },
  {
    src: "/images/camp-garden-night.jpg",
    alt: "The camp garden at night: umbrella tables, the thatched hut and the lit heart bench",
    place: "The garden",
    ratio: 1.42,
    group: "Camp",
  },
  {
    src: "/images/camp-dusk.jpg",
    alt: "The camp at dusk among the casuarinas, its fences outlined in blue and gold light",
    place: "At dusk",
    ratio: 0.85,
    group: "Camp",
  },
  {
    src: "/images/camp-heart-bench.jpg",
    alt: "The lit bamboo heart bench in the camp garden at night",
    place: "The camp",
    ratio: 1.33,
    group: "Camp",
  },
];

/**
 * Every photograph on the site in one list, for the /gallery page's wall:
 * the island roll, then each stay and each part of the day. Swap a picture in
 * `gallery`, `stays` or `experiences` and the wall follows.
 */
export type Photo = { src: string; alt: string; title: string; group: "Island" | "Camp" | "Stays" | "Days" };

/** The camp itself after dark, beyond the frames already used elsewhere. */
const camp: Photo[] = [
  {
    src: "/images/camp-garden-table.jpg",
    alt: "An umbrella table on the lawn at night, the heart bench glowing beyond",
    title: "Tables on the lawn",
    group: "Camp",
  },
  {
    src: "/images/camp-night-walk.jpg",
    alt: "The path past the cottage veranda to the thatched hut, fences strung with lights",
    title: "The walk to the hut",
    group: "Camp",
  },
  {
    src: "/images/camp-canopy-deck.jpg",
    alt: "Guests at green tables on the bamboo deck under the lit canopy at night",
    title: "Evenings on the deck",
    group: "Camp",
  },
  {
    src: "/images/camp-canopy-entrance.jpg",
    alt: "Lamp-lit brick steps up to the canopy deck, glowing green at night",
    title: "Steps to the deck",
    group: "Camp",
  },
  {
    src: "/images/camp-canopy-stairs.jpg",
    alt: "Lit bamboo stairs climbing to the striped canopy",
    title: "Up to the canopy",
    group: "Camp",
  },
  {
    src: "/images/camp-overview.jpg",
    alt: "The camp at night from above: the lit cottage row, the thatched hut and the garden inside bamboo fences",
    title: "The camp at night",
    group: "Camp",
  },
  {
    src: "/images/camp-heart-bench-close.jpg",
    alt: "The bamboo heart bench outlined in gold light, with the lit bamboo stairs behind it",
    title: "The heart bench",
    group: "Camp",
  },
  {
    src: "/images/camp-stairs.jpg",
    alt: "Bamboo steps edged in purple light, climbing up under the striped canopy",
    title: "The bamboo stairs",
    group: "Camp",
  },
  {
    src: "/images/camp-heart-garden.jpg",
    alt: "The heart bench lit yellow behind a young palm in the camp garden",
    title: "Behind the palm",
    group: "Camp",
  },
  {
    src: "/images/camp-night-path.jpg",
    alt: "A sandy path between lit bamboo fences, leading up the steps under the casuarinas",
    title: "The path in",
    group: "Camp",
  },
  {
    src: "/images/camp-heart-palms.jpg",
    alt: "The glowing heart bench behind the palms in the camp garden",
    title: "The garden",
    group: "Camp",
  },
  {
    src: "/images/camp-welcome-daab.jpg",
    alt: "A green coconut with a straw, held up in front of the lit heart bench",
    title: "Welcome drink",
    group: "Camp",
  },
];

export const photos: Photo[] = [
  ...gallery.map((g) => ({ src: g.src, alt: g.alt, title: g.place, group: g.group ?? ("Island" as const) })),
  ...camp,
  ...stays.map((s) => ({ src: s.image, alt: s.name, title: s.name, group: "Stays" as const })),
  // Each stay's own photo set, less the one already shown above.
  ...stays.flatMap((s) =>
    (s.photos ?? [])
      .filter((p) => p.src !== s.image)
      .map((p) => ({ src: p.src, alt: p.alt, title: s.name, group: "Stays" as const }))
  ),
  ...experiences.map((e) => ({ src: e.image, alt: e.title, title: e.title, group: "Days" as const })),
];

/* ── Voices ────────────────────────────────────────────────── */

export type Testimonial = {
  quote: string;
  name: string;
  initials: string;
  from: string;
  stay: string;
  when: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We went for the beach and stayed for the kitchen. Three days and we never once looked at a menu — Bijoy-da just kept bringing things.",
    name: "Anirban & Rituparna",
    initials: "AR",
    from: "Kolkata",
    stay: "Cottage",
    when: "December 2025",
  },
  {
    quote:
      "The tent is ten steps from the water. Ten. I have paid four times as much elsewhere to be four hundred metres away.",
    name: "Shreya M.",
    initials: "SM",
    from: "Bengaluru",
    stay: "Sea-Facing Tent",
    when: "November 2025",
  },
  {
    quote:
      "Took my parents, who do not camp. They now tell everyone about the boat ride to the bird island. Worth the ferry, worth the toto.",
    name: "Devjit Roy",
    initials: "DR",
    from: "Durgapur",
    stay: "Group Special",
    when: "February 2026",
  },
  {
    quote:
      "No television, no lift lobby, no buffet. Just the tide coming in and someone asking whether we wanted more tea. I slept eleven hours.",
    name: "Farhana Q.",
    initials: "FQ",
    from: "Kolkata",
    stay: "Sea-Facing Tent",
    when: "January 2026",
  },
];

/* ── Nav ───────────────────────────────────────────────────── */

/** The header menu. Every item is its own page. */
export const navLinks = [
  { label: "The Island", href: "/island" },
  { label: "Stays", href: "/stays" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Days Here", href: "/days-here" },
  { label: "Getting Here", href: "/getting-here" },
  { label: "Contact", href: "/contact" },
];

/** One page per stay, under /stays. */
export const stayLinks = stays.map((s) => ({ label: s.name, href: `/stays/${s.id}` }));

/** Every page except home, for the sitemap. */
export const pages = [...navLinks, ...stayLinks];
