export interface Category {
  slug: string;
  name: string;
  icon: string;
  count: number;
  tagline: string;
  intro: string;
  bestFor: string[];
}

export interface EventType {
  slug: string;
  name: string;
  icon: string;
  count: number;
  intro?: string;
  bestFor?: string[];
}

export interface Country {
  slug: string;
  name: string;
  flag: string;
  count: number;
  intro?: string;
}

export interface Magician {
  slug: string;
  name: string;
  city: string;
  country: string;
  countrySlug: string;
  photo: string;
  categories: string[]; // category slugs
  events: string[]; // event slugs
  rating: number;
  reviewCount: number;
  shortBio: string;
  bio: string;
  yearsActive: string;
  languages: string;
  showreel?: string;
  gallery: string[];
  website?: string;
  socials?: { instagram?: string; youtube?: string; facebook?: string; tiktok?: string; linkedin?: string };
  reviews: Review[];
}

export interface Review {
  rating: number;
  text: string;
  author: string;
  event: string;
  city: string;
  date: string;
}

export interface ResourceArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
}

export interface FAQ {
  q: string;
  a: string;
}

export const categories: Category[] = [
  { slug: "close-up", name: "Close-Up Magic", icon: "🃏", count: 47,
    tagline: "Magic that happens right in your hands.",
    intro: "Close-up magicians perform inches away from your guests — no stage, no distance, just pure impossibility happening right before their eyes. Cards, coins, rings, and borrowed objects vanish, transform, and reappear. Perfect for cocktail receptions, dinner parties, and any event where you want a truly personal, interactive experience.",
    bestFor: ["Weddings", "Cocktail Parties", "Dinner Parties", "Corporate Networking", "VIP Events"] },
  { slug: "stage", name: "Stage Magic", icon: "🎭", count: 44,
    tagline: "Spectacular performances for large audiences.",
    intro: "Stage magicians command a room. Think grand illusions, dramatic reveals, audience volunteers, and jaw-dropping spectacles that work from the front row to the back. Whether it's a full theatre production or a spotlight performance at your gala dinner, stage magic transforms any event into an unforgettable show.",
    bestFor: ["Corporate Galas", "Awards Shows", "Theatre Shows", "Festivals", "Company Parties"] },
  { slug: "mentalism", name: "Mentalism", icon: "🧠", count: 32,
    tagline: "Mind-reading. Prediction. Psychological illusion.",
    intro: "Mentalists don't just perform magic — they get inside your head. Drawing on psychology, misdirection, and years of skill, a mentalist will seemingly read minds, predict choices before they're made, and reveal information no one could possibly know. Sophisticated, cerebral, and endlessly fascinating for adult audiences.",
    bestFor: ["Corporate Events", "Dinner Parties", "Private Parties", "VIP Gatherings", "Cocktail Receptions"] },
  { slug: "comedy", name: "Comedy Magic", icon: "🎙️", count: 26,
    tagline: "Magic with a punchline.",
    intro: "Comedy magicians blend sharp humour with genuine sleight of hand for a double-hit of entertainment. The magic is real — and so is the laughter. Masters of timing, crowd work, and keeping any audience in stitches from start to finish.",
    bestFor: ["Christmas Parties", "Corporate Events", "Private Parties", "After-Dinner Entertainment", "Team Building"] },
  { slug: "parlor", name: "Parlor Magic", icon: "🪑", count: 29,
    tagline: "Intimate theatre for mid-sized groups.",
    intro: "Parlor magic sits between close-up and full stage — designed for rooms of 20 to 100 people where everyone gets a front-row experience. A favourite for dinner party entertainment, private functions, and corporate evenings where a full stage show isn't practical.",
    bestFor: ["Dinner Parties", "Private Functions", "Corporate Dinners", "Cocktail Events", "Private Parties"] },
  { slug: "strolling", name: "Strolling Magic", icon: "🚶", count: 24,
    tagline: "Magic that moves through the crowd.",
    intro: "Strolling magicians roam freely through your event, performing for small groups of 3–8 people at a time. Spontaneous moments of astonishment happening naturally throughout the evening. Perfect for keeping guests entertained during a drinks reception or networking event.",
    bestFor: ["Wedding Receptions", "Cocktail Parties", "Corporate Networking", "Trade Shows", "Festival Events"] },
  { slug: "virtual", name: "Virtual / Online", icon: "💻", count: 4,
    tagline: "Magic through the screen — for real.",
    intro: "Virtual magicians have mastered the art of performing live through video calls — Zoom, Teams, Google Meet — delivering real, impossible moments directly to your audience wherever they are in the world. Ideal for remote teams and global audiences.",
    bestFor: ["Online Events", "Virtual Team Building", "Remote Corporate Events", "Global Conferences"] },
  { slug: "illusionist", name: "Illusionist", icon: "🎪", count: 2,
    tagline: "Grand-scale illusion and showmanship.",
    intro: "Headline illusionists deliver large-scale spectacle — vanishes, transformations, and visual moments built to fill a theatre or arena.",
    bestFor: ["Galas", "Theatre Shows", "Award Ceremonies", "Festivals"] },
  { slug: "family", name: "Family Magic", icon: "👨‍👩‍👧", count: 6,
    tagline: "Magic for every age in the room.",
    intro: "Family magicians design shows that play equally well to children and adults — perfect for mixed-age celebrations where you want everyone laughing together.",
    bestFor: ["Family Celebrations", "Anniversaries", "Bar/Bat Mitzvahs", "Festivals"] },
  { slug: "technology", name: "Tech Magic", icon: "📱", count: 4,
    tagline: "Magic that lives in your phone.",
    intro: "Tech magicians weave smartphones, apps, and digital interactions into their performances — modern, surprising, and perfect for tech-forward audiences.",
    bestFor: ["Product Launches", "Tech Conferences", "Corporate Events"] },
  { slug: "kids", name: "Kids' Magic", icon: "🎩", count: 3,
    tagline: "Specialist entertainers for young audiences.",
    intro: "Kids' magicians are trained specifically for young audiences — age-appropriate humour, plenty of interaction, and pacing that keeps children fully engaged.",
    bestFor: ["Kids' Birthdays", "School Shows", "Family Events"] },
  { slug: "magic-teacher", name: "Magic Teacher", icon: "🎓", count: 4,
    tagline: "Learn the craft from working professionals.",
    intro: "Magic teachers offer lessons, workshops, and team-building sessions where guests learn real sleight of hand.",
    bestFor: ["Team Building", "Workshops", "Private Lessons"] },
];

export const events: EventType[] = [
  { slug: "wedding", name: "Wedding", icon: "💒", count: 42,
    intro: "A wedding magician can transform your reception from a lovely evening into an extraordinary one. While guests wait for photos, a strolling close-up magician keeps the mood lively. During the drinks reception, magic provides a natural icebreaker for guests who don't yet know each other. For the wedding breakfast, a parlor or after-dinner magician can deliver a seated performance that becomes the entertainment highlight of the day. On Spellbound, you'll find close-up magicians, stage performers, mentalists, and strolling entertainers — all experienced at weddings.",
    bestFor: ["Drinks reception", "Wedding breakfast", "Evening reception", "After-dinner entertainment"] },
  { slug: "corporate-event", name: "Corporate Event", icon: "🏢", count: 69,
    intro: "Corporate magic has become one of the most sought-after forms of business entertainment. A skilled magician doesn't just entertain — they create talking points, break the ice between colleagues, and make your event memorable in a way a DJ alone cannot. Every corporate magician on Spellbound has experience working in professional environments.",
    bestFor: ["Annual dinners", "Awards", "Product launches", "Conferences", "Networking", "Trade shows", "Team building"] },
  { slug: "adult-birthday-party", name: "Adult Birthday Party", icon: "🎂", count: 37 },
  { slug: "christmas-party", name: "Christmas Party", icon: "🎄", count: 32,
    intro: "Christmas parties have one job: be unforgettable. Strolling magic warms up the crowd, while after-dinner or parlor shows give the evening a natural entertainment centrepiece. Comedy magicians are especially popular for Christmas events. December fills up fast — book early.",
    bestFor: ["Office Christmas parties", "Festive cocktail events", "Family celebrations"] },
  { slug: "cocktail-party", name: "Cocktail Party", icon: "🥂", count: 25 },
  { slug: "private-party", name: "Private Party", icon: "🔒", count: 46 },
  { slug: "vip-party", name: "VIP Party", icon: "🏆", count: 33 },
  { slug: "trade-show", name: "Trade Show", icon: "📊", count: 15 },
  { slug: "dinner-party", name: "Dinner Party", icon: "🍽️", count: 17 },
  { slug: "team-building", name: "Team Building", icon: "🤝", count: 15 },
  { slug: "keynote-speaking", name: "Keynote / Conference", icon: "🎤", count: 15 },
  { slug: "online-event", name: "Online Event", icon: "🌐", count: 6 },
  { slug: "anniversary-party", name: "Anniversary Party", icon: "🎉", count: 10 },
  { slug: "awards-show", name: "Awards Show", icon: "🏅", count: 22 },
  { slug: "graduation-party", name: "Graduation Party", icon: "🎓", count: 3 },
  { slug: "halloween-party", name: "Halloween Party", icon: "🎃", count: 2 },
  { slug: "kids-birthday-party", name: "Kids' Birthday Party", icon: "🎈", count: 3 },
  { slug: "yacht-party", name: "Yacht Party", icon: "🛥️", count: 8 },
  { slug: "new-years-party", name: "New Year's Party", icon: "🌙", count: 2 },
  { slug: "bar-bat-mitzvah", name: "Bar / Bat Mitzvah", icon: "🕍", count: 4 },
  { slug: "school-show", name: "School Show", icon: "🏫", count: 3 },
  { slug: "festival-show", name: "Festival Show", icon: "🎶", count: 10 },
  { slug: "nightclub", name: "Nightclub", icon: "🌃", count: 3 },
  { slug: "company-retreat", name: "Company Retreat", icon: "🏖️", count: 18 },
];

export const countries: Country[] = [
  { slug: "united-kingdom", name: "United Kingdom", flag: "🇬🇧", count: 25,
    intro: "The United Kingdom has one of the most vibrant and competitive professional magic scenes in the world. From London's West End to Edinburgh's Fringe Festival, British magicians perform at the highest level across every style. On Spellbound, you'll find UK-based performers available for weddings, corporate events, Christmas parties, and private functions across England, Scotland, Wales, and Northern Ireland." },
  { slug: "united-states", name: "United States", flag: "🇺🇸", count: 25,
    intro: "From Las Vegas show-stoppers to New York close-up specialists, the United States is home to an exceptional roster of professional magicians. Spellbound covers performers from coast to coast for events of every scale." },
  { slug: "canada", name: "Canada", flag: "🇨🇦", count: 8 },
  { slug: "australia", name: "Australia", flag: "🇦🇺", count: 6 },
  { slug: "new-zealand", name: "New Zealand", flag: "🇳🇿", count: 2 },
  { slug: "germany", name: "Germany", flag: "🇩🇪", count: 2 },
  { slug: "france", name: "France", flag: "🇫🇷", count: 2 },
  { slug: "singapore", name: "Singapore", flag: "🇸🇬", count: 2 },
  { slug: "norway", name: "Norway", flag: "🇳🇴", count: 2 },
  { slug: "israel", name: "Israel", flag: "🇮🇱", count: 2 },
];

const sampleReviews: Review[] = [
  { rating: 5, text: "Absolutely incredible. Our guests are still talking about it weeks later.", author: "Priya S.", event: "Wedding", city: "London", date: "Mar 2026" },
  { rating: 5, text: "Professional, polished and totally unforgettable. Worth every penny.", author: "Rachel T.", event: "Corporate Conference", city: "New York", date: "Feb 2026" },
  { rating: 5, text: "Seamless from first email to final trick. Cannot recommend highly enough.", author: "James M.", event: "Private Party", city: "Manchester", date: "Jan 2026" },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80`;
const gallery = (ids: string[]) => ids.map(id => `https://images.unsplash.com/${id}?w=1200&q=80`);

export const magicians: Magician[] = [
  { slug: "james-hartwell", name: "James Hartwell", city: "London", country: "United Kingdom", countrySlug: "united-kingdom",
    photo: photo("photo-1507003211169-0a1dd7228f2d"),
    categories: ["close-up", "mentalism"], events: ["wedding", "corporate-event", "cocktail-party", "private-party", "dinner-party", "vip-party"],
    rating: 4.9, reviewCount: 48,
    shortBio: "London close-up specialist with 15+ years performing at weddings and corporate events.",
    bio: "James Hartwell is a London-based close-up magician with over 15 years of professional experience performing at weddings, corporate dinners, and private events across the UK and Europe. Known for his sharp wit and effortless sleight of hand, James specialises in intimate performances that leave guests genuinely baffled.\n\nHis style blends classic card and coin magic with original material developed over a decade of working in some of London's most prestigious venues. James has performed for FTSE 100 boards, royal households, and weddings from the Cotswolds to the South of France.\n\nClients consistently describe his work as elegant, warm, and impossibly clever — the kind of entertainment that becomes the talking point of the evening.",
    yearsActive: "15+ years", languages: "English, French",
    showreel: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    gallery: gallery(["photo-1542131-3a8d09dc1e1b", "photo-1511795409834-ef04bbd61622", "photo-1492684223066-81342ee5ff30"]),
    website: "https://example.com", socials: { instagram: "#", youtube: "#", facebook: "#" },
    reviews: sampleReviews,
  },
  { slug: "elena-vance", name: "Elena Vance", city: "New York", country: "United States", countrySlug: "united-states",
    photo: photo("photo-1438761681033-6461ffad8d80"),
    categories: ["mentalism", "stage"], events: ["corporate-event", "awards-show", "keynote-speaking", "vip-party"],
    rating: 5.0, reviewCount: 32,
    shortBio: "NYC mentalist known for stunning corporate audiences with cerebral, theatrical work.",
    bio: "Elena Vance is one of New York's most in-demand mentalists, performing for Fortune 500 audiences across North America. Her work blends psychology, suggestion, and theatre — leaving rooms of 300+ people genuinely speechless.\n\nElena has headlined corporate galas, product launches, and private dinners for some of the world's most recognisable brands. Her after-dinner cabaret has become a signature highlight of the conference circuit.",
    yearsActive: "12 years", languages: "English, Spanish",
    showreel: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    gallery: gallery(["photo-1516450360452-9312f5e86fc7", "photo-1470229722913-7c0e2dbbafd3", "photo-1505236858219-8359eb29e329"]),
    socials: { instagram: "#", youtube: "#" },
    reviews: sampleReviews,
  },
  { slug: "marcus-cole", name: "Marcus Cole", city: "Sydney", country: "Australia", countrySlug: "australia",
    photo: photo("photo-1500648767791-00dcc994a43e"),
    categories: ["comedy", "strolling"], events: ["wedding", "christmas-party", "private-party", "corporate-event"],
    rating: 4.8, reviewCount: 56,
    shortBio: "Sydney's go-to comedy magician — sharp, hilarious, and impossible to look away from.",
    bio: "Marcus Cole brings comedy and magic together in equal measure. With 10 years on the Sydney circuit, he's become the first call for Christmas parties, weddings, and corporate events where the brief is simple: keep the room laughing.\n\nHis strolling sets work the room with ease, while his after-dinner cabaret routinely steals the show.",
    yearsActive: "10 years", languages: "English",
    gallery: gallery(["photo-1531058020387-3be344556be6", "photo-1492684223066-81342ee5ff30"]),
    socials: { instagram: "#", facebook: "#" },
    reviews: sampleReviews,
  },
  { slug: "sophia-laurent", name: "Sophia Laurent", city: "Paris", country: "France", countrySlug: "france",
    photo: photo("photo-1494790108377-be9c29b29330"),
    categories: ["parlor", "close-up"], events: ["dinner-party", "cocktail-party", "private-party", "wedding"],
    rating: 4.9, reviewCount: 29,
    shortBio: "Parisian parlor magician with an elegant, theatrical style perfect for intimate events.",
    bio: "Sophia Laurent performs across France and Europe, specialising in parlor magic for dinner parties, private functions, and corporate evenings. Her shows have a distinctly theatrical sensibility — classic, refined, and quietly astonishing.",
    yearsActive: "9 years", languages: "French, English, Italian",
    gallery: gallery(["photo-1502920917128-1aa500764cbd", "photo-1517457373958-b7bdd4587205"]),
    socials: { instagram: "#" },
    reviews: sampleReviews,
  },
  { slug: "david-park", name: "David Park", city: "Toronto", country: "Canada", countrySlug: "canada",
    photo: photo("photo-1472099645785-5658abf4ff4e"),
    categories: ["stage", "illusionist"], events: ["awards-show", "festival-show", "corporate-event"],
    rating: 4.7, reviewCount: 41,
    shortBio: "Stage illusionist headlining galas and festivals across North America.",
    bio: "David Park is a stage illusionist with two decades of touring credits across North America. He headlines corporate galas, festivals, and theatrical residencies, building large-scale spectacle around classic illusion and modern visual design.",
    yearsActive: "20 years", languages: "English, Korean",
    gallery: gallery(["photo-1470229722913-7c0e2dbbafd3", "photo-1516280440614-37939bbacd81"]),
    reviews: sampleReviews,
  },
  { slug: "ben-fischer", name: "Ben Fischer", city: "Berlin", country: "Germany", countrySlug: "germany",
    photo: photo("photo-1463453091185-61582044d556"),
    categories: ["close-up", "comedy"], events: ["corporate-event", "wedding", "trade-show"],
    rating: 4.8, reviewCount: 22,
    shortBio: "Berlin close-up magician working corporate and wedding circuits across Germany.",
    bio: "Ben Fischer is one of Germany's most active close-up magicians, performing across Berlin, Munich, and Hamburg. His work is tight, modern, and built for the corporate floor — trade shows, networking events, and post-conference cocktail receptions.",
    yearsActive: "8 years", languages: "German, English",
    gallery: gallery(["photo-1521737604893-d14cc237f11d"]),
    reviews: sampleReviews,
  },
  { slug: "amelia-stone", name: "Amelia Stone", city: "Manchester", country: "United Kingdom", countrySlug: "united-kingdom",
    photo: photo("photo-1487412720507-e7ab37603c6f"),
    categories: ["family", "kids"], events: ["kids-birthday-party", "school-show", "anniversary-party"],
    rating: 4.9, reviewCount: 67,
    shortBio: "Family magician trusted by hundreds of parents and schools across the North West.",
    bio: "Amelia Stone has spent the last 12 years specialising in family entertainment — kids' birthdays, school shows, and mixed-age celebrations. Her shows are warm, fast-paced, and pitched perfectly for the room.",
    yearsActive: "12 years", languages: "English",
    gallery: gallery(["photo-1517457373958-b7bdd4587205", "photo-1531058020387-3be344556be6"]),
    reviews: sampleReviews,
  },
  { slug: "oliver-bright", name: "Oliver Bright", city: "Los Angeles", country: "United States", countrySlug: "united-states",
    photo: photo("photo-1492562080023-ab3db95bfbce"),
    categories: ["virtual", "close-up"], events: ["online-event", "corporate-event", "team-building"],
    rating: 4.9, reviewCount: 38,
    shortBio: "LA-based virtual magic specialist building remote experiences for global teams.",
    bio: "Oliver Bright designed his entire show around the video call. From Fortune 100 onboarding sessions to global town halls, he delivers genuinely impossible moments through the screen — interactive, polished, and built for remote teams.",
    yearsActive: "7 years", languages: "English",
    gallery: gallery(["photo-1516280440614-37939bbacd81"]),
    reviews: sampleReviews,
  },
  { slug: "ravi-patel", name: "Ravi Patel", city: "Singapore", country: "Singapore", countrySlug: "singapore",
    photo: photo("photo-1519085360753-af0119f7cbe7"),
    categories: ["close-up", "parlor"], events: ["wedding", "corporate-event", "vip-party"],
    rating: 5.0, reviewCount: 19,
    shortBio: "Singapore-based magician working luxury weddings and corporate events across Asia.",
    bio: "Ravi Patel works the luxury circuit across Southeast Asia, performing at high-end weddings, corporate functions, and private VIP events. His sets are elegant, multilingual, and tailored to international audiences.",
    yearsActive: "11 years", languages: "English, Hindi, Mandarin",
    gallery: gallery(["photo-1502685104226-ee32379fefbe"]),
    reviews: sampleReviews,
  },
  { slug: "isabella-rossi", name: "Isabella Rossi", city: "Auckland", country: "New Zealand", countrySlug: "new-zealand",
    photo: photo("photo-1534528741775-53994a69daeb"),
    categories: ["mentalism", "parlor"], events: ["corporate-event", "dinner-party", "private-party"],
    rating: 4.8, reviewCount: 24,
    shortBio: "Auckland mentalist delivering intelligent, theatrical performances for adult audiences.",
    bio: "Isabella Rossi performs intelligent, character-driven mentalism for corporate audiences and private events across New Zealand and Australia. Her show is theatrical, thoughtful, and unmistakably modern.",
    yearsActive: "9 years", languages: "English, Italian",
    gallery: gallery(["photo-1492684223066-81342ee5ff30"]),
    reviews: sampleReviews,
  },
  { slug: "henrik-nilsen", name: "Henrik Nilsen", city: "Oslo", country: "Norway", countrySlug: "norway",
    photo: photo("photo-1506794778202-cad84cf45f1d"),
    categories: ["stage", "comedy"], events: ["corporate-event", "awards-show", "christmas-party"],
    rating: 4.7, reviewCount: 18,
    shortBio: "Oslo stage performer blending comedy, magic and live theatre for corporate galas.",
    bio: "Henrik Nilsen has been a fixture on the Scandinavian corporate circuit for over a decade, mixing comedy, magic, and theatre into a polished after-dinner act.",
    yearsActive: "13 years", languages: "Norwegian, English",
    gallery: gallery(["photo-1492684223066-81342ee5ff30"]),
    reviews: sampleReviews,
  },
  { slug: "noa-cohen", name: "Noa Cohen", city: "Tel Aviv", country: "Israel", countrySlug: "israel",
    photo: photo("photo-1544005313-94ddf0286df2"),
    categories: ["close-up", "mentalism"], events: ["wedding", "corporate-event", "cocktail-party"],
    rating: 4.9, reviewCount: 27,
    shortBio: "Tel Aviv mentalist and close-up magician working international audiences.",
    bio: "Noa Cohen performs across Israel and Europe, specialising in close-up and mentalism for weddings, corporate events, and private functions. Her style is warm, sharp, and effortlessly bilingual.",
    yearsActive: "10 years", languages: "Hebrew, English",
    gallery: gallery(["photo-1502720433255-614171a1835e"]),
    reviews: sampleReviews,
  },
];

export const testimonials = [
  { text: "We hired a close-up magician for our wedding reception through Spellbound and it was the single best entertainment decision we made. Guests are still talking about it six months later.", author: "Priya & Daniel S.", event: "Wedding — London, UK" },
  { text: "We needed something memorable for our annual conference. The mentalist we booked left our 300 attendees completely stunned. Seamless process from search to show night.", author: "Rachel T., Event Manager", event: "Corporate Conference — New York, USA" },
  { text: "My daughter's 8th birthday was absolutely magical — literally! The kids' entertainer kept 25 children completely engaged for over two hours. Worth every penny.", author: "Sam & Claire O.", event: "Kids' Birthday — Sydney, Australia" },
];

export const faqs: { group: string; items: FAQ[] }[] = [
  { group: "Booking Process", items: [
    { q: "How do I find a magician on Spellbound?", a: "Use the search bar on our homepage or the Magicians page to filter by event type, magic category, and location. Browse the results, click into profiles that interest you, watch their showreels, read their reviews, and use the enquiry form on their profile to get in touch. It's completely free and there's no account required." },
    { q: "Does Spellbound charge a booking fee?", a: "No, never. Spellbound is a free discovery platform. We connect clients with performers — all booking arrangements and payments are made directly between you and the magician. We take no commission and charge no fees to event clients." },
    { q: "How long does it take to hear back from a magician?", a: "Most professional magicians respond within 24 hours. If you haven't heard back within 48 hours, check your spam folder or try contacting them through their website link." },
    { q: "What happens after I send an enquiry?", a: "The magician receives your enquiry directly and will respond to your email address. From there it's a direct conversation between you — discussing event details, availability, pricing, and any specific requirements. Once you're both happy, you agree a booking directly with the performer." },
  ]},
  { group: "Pricing", items: [
    { q: "How much does it cost to hire a magician?", a: "Prices vary depending on the performer's experience, performance style, duration, and location. As a general guide: strolling or close-up magic for a 2-hour event starts from around £250–£500. Parlor or after-dinner performances typically range from £400–£1,200. Headline stage acts or well-known performers can command £1,500–£5,000+. Always request a quote directly from the performer." },
    { q: "Are there any hidden costs?", a: "Spellbound charges nothing. The performer may charge for travel outside a certain radius, parking, or accommodation if your event is far from their base — but this is discussed and agreed before you commit." },
    { q: "Do magicians require a deposit?", a: "Most professional performers require a deposit (typically 25–50% of the total fee) to secure a booking date. The balance is usually due shortly before the event." },
  ]},
  { group: "Types of Magic & Events", items: [
    { q: "What type of magic is best for a wedding?", a: "Close-up or strolling magic during the drinks reception is the most popular wedding choice — it entertains guests naturally as they mingle, requires no stage, and works in any venue. A parlor or after-dinner show works well as seated entertainment. Mentalists are increasingly popular for evening receptions." },
    { q: "What type of magic is best for a corporate event?", a: "It depends on the format. For networking events and receptions, strolling or close-up magic is ideal. For after-dinner entertainment, a mentalist or parlor performer works beautifully. For a headline conference act, a stage magician delivers maximum impact." },
    { q: "Are magicians only for adults?", a: "Not at all. Kids' magic is a dedicated specialism performed by entertainers trained for young audiences. Both adult and family types are clearly labelled on our platform." },
    { q: "Can a magician perform virtually, over video call?", a: "Yes — and it genuinely works. Virtual magicians have developed performances specifically for Zoom, Microsoft Teams, and Google Meet. Objects vanish on camera. Cards are selected and revealed across screens in real time." },
  ]},
  { group: "Practical Logistics", items: [
    { q: "How far in advance should I book a magician?", a: "For weddings and large corporate events, 3–6 months in advance is recommended — particularly in peak season (May–July or November–December). For smaller events, 4–8 weeks is usually sufficient." },
    { q: "What should I look for when choosing a magician?", a: "Watch their showreel first — it tells you more than any description. Read reviews from previous clients, especially for events similar to yours. Check their experience and ask about performance space requirements and public liability insurance." },
    { q: "Do magicians need a specific performance space?", a: "It depends on the style. Close-up and strolling magicians need no dedicated space. Parlor performers need a small cleared area and ideally seating arranged in a semi-circle. Stage magicians need a proper performance area with appropriate lighting." },
  ]},
  { group: "For Magicians", items: [
    { q: "How do I list my profile on Spellbound?", a: "Visit our 'List Your Profile' page, complete the submission form, and our team will review your application within 2–3 business days. We verify that all performers are genuine professionals before approving listings." },
    { q: "Is it free to list my profile?", a: "Yes. A basic listing is completely free and includes your profile page, bio, category tags, and enquiry form. Premium plans are available for performers who want priority placement and additional features." },
    { q: "Does Spellbound take a commission on bookings I receive?", a: "Never. Spellbound does not charge performers a commission on any bookings generated through the platform. You keep 100% of every fee you agree with clients." },
  ]},
];

export const homepageFaqs: FAQ[] = [
  { q: "How do I find a magician near me?", a: "Use our search bar at the top of the page. Enter your event type and preferred magic style, then browse the results filtered to your location. Every magician listing includes their city and country so you know exactly where they're based." },
  { q: "Is it free to use Spellbound?", a: "Completely free for event clients. There are no search fees, no booking commissions, and no hidden charges. You browse, contact the magician directly, and handle payment with them personally." },
  { q: "How much does hiring a magician typically cost?", a: "Pricing depends on the performer's experience, type of show, duration, and location. Close-up or strolling magic for a 2-hour event typically starts from £250–£600. Stage or headline acts can range from £800 to £5,000+." },
  { q: "Are magicians suitable for adult events or just children?", a: "The vast majority of performers on Spellbound specialise in adult entertainment — corporate events, weddings, dinner parties, and VIP gatherings. Kids' magic is a specific niche clearly labelled so you can choose the right fit instantly." },
];

export const resourceArticles: ResourceArticle[] = [
  { slug: "how-to-book-wedding-magician", title: "How to Book a Magician for a Wedding (Complete Guide)",
    excerpt: "Everything couples need to know about choosing and booking the perfect wedding magician — timing, styles, pricing, and the questions to ask.",
    category: "Wedding", date: "May 12, 2026", readTime: "8 min",
    image: photo("photo-1519741497674-611481863552"),
    body: [
      "A wedding magician is one of the most reliable ways to make your reception genuinely memorable. Unlike a band or DJ, magic gives every guest a personal moment — a one-to-one interaction with the entertainer that becomes a story they retell for years.",
      "The most popular slot is the drinks reception. Guests are mingling, the atmosphere is relaxed, and a strolling close-up magician keeps energy high without competing with the schedule. After-dinner is the second most popular spot, where a parlor or stage performer can deliver a seated showpiece for the whole room.",
      "Budget honestly: expect £400–£1,200 for an experienced close-up magician working a 2-hour set, more for headline acts or destination travel. Book 6+ months ahead for peak season weddings.",
      "When you contact a performer, share your venue, guest count, and the moments you'd most like covered. Watch their showreel before anything else — it tells you more than any bio.",
    ],
  },
  { slug: "types-of-magic-explained", title: "The Different Types of Magic Explained",
    excerpt: "Close-up, stage, mentalism, parlor and more — a clear guide to every performing style and which event each one suits best.",
    category: "Guides", date: "May 5, 2026", readTime: "6 min",
    image: photo("photo-1503066211613-c17ebc9daef0"),
    body: [
      "Magic isn't a single skill — it's a family of distinct performing arts, each suited to different events, audiences, and venues. Knowing the difference will save you a lot of time.",
      "Close-up magic happens in your hands. It's intimate, interactive, and works in any space. Stage magic is the opposite — big visual spectacle for rooms of 100+ people. Mentalism is psychological illusion: mind-reading, prediction, and the most cerebral of the styles. Parlor sits between close-up and stage, designed for 20–100 people. Strolling magic moves through the crowd, performing for small groups at a time.",
    ],
  },
  { slug: "how-much-does-a-magician-cost", title: "How Much Does It Cost to Hire a Magician in 2026?",
    excerpt: "A realistic breakdown of professional magician pricing across event types, durations, and experience levels.",
    category: "Pricing", date: "Apr 28, 2026", readTime: "5 min",
    image: photo("photo-1554224155-8d04cb21cd6c"),
    body: [
      "Magician pricing varies more than any other category of event entertainment. Here's a realistic breakdown.",
      "Close-up and strolling magic for a 2-hour event: £250–£600 for newer performers, £600–£1,200 for established names. Parlor and after-dinner shows: £400–£1,800. Stage and headline acts: £1,500–£5,000+. Celebrity-level performers can command significantly more.",
    ],
  },
  { slug: "close-up-vs-stage-magic", title: "Close-Up Magic vs Stage Magic: What's the Difference?",
    excerpt: "Which style suits your event? A side-by-side comparison of the two most-booked performing formats.",
    category: "Guides", date: "Apr 20, 2026", readTime: "4 min",
    image: photo("photo-1492684223066-81342ee5ff30"),
    body: ["Close-up is intimate, interactive, and needs no setup. Stage is spectacle, designed for everyone watching together. Most events benefit from one or the other — occasionally both."],
  },
  { slug: "magician-corporate-event", title: "10 Reasons to Hire a Magician for Your Corporate Event",
    excerpt: "Why magic outperforms most other forms of corporate entertainment — and how to make it work for your event.",
    category: "Corporate", date: "Apr 14, 2026", readTime: "6 min",
    image: photo("photo-1511795409834-ef04bbd61622"),
    body: ["Magic creates talking points, breaks ice between strangers, and works in any format — from networking to after-dinner cabaret."],
  },
  { slug: "what-is-a-mentalist", title: "What Is a Mentalist? Everything You Need to Know",
    excerpt: "An introduction to the most cerebral, talked-about category in modern magic.",
    category: "Mentalism", date: "Apr 8, 2026", readTime: "5 min",
    image: photo("photo-1531746020798-e6953c6e8e04"),
    body: ["Mentalists use psychology, suggestion, and skill to seemingly read minds and predict the future. It's the most-requested style for corporate dinners."],
  },
];

export const stats = {
  magicians: "200+",
  events: "30+",
  countries: "20+",
  fees: "No Booking Fees",
};
