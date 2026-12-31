// ---------------------------------------------------------------------------
// ELIAN VOIGT — curated homepage content layer.
// This is the editorial layer on top of the catalogue data. Edit the values
// marked TODO with real addresses / URLs when they exist.
// ---------------------------------------------------------------------------

export const primaryMessage =
  'Elian Voigt writes literary fiction about language, memory, bureaucracy, ritual, grief, and the unreal.';

// External destinations -------------------------------------------------------
export const links = {
  substack: 'https://elianvoigt.substack.com',
  contactEmail: 'author@elianvoigt.com',
  pressEmail: 'author@elianvoigt.com',
  imprint: 'https://www.formaetrix.com',
  // Optional reader platforms — set to a URL to surface the link, or null to hide.
  goodreads: null,
  storygraph: null,
};

// Per-book purchase links. Seeded from the Amazon listings already on file.
// Books without links render as "Forthcoming". ASIN/ISBN live in catalogueData.
export const buyLinks = {
  'what-survives-is-proof': {
    paperback: 'https://a.co/d/09Gt0L2I',
    kindle: 'https://a.co/d/08KoophJ',
    hardcover: 'https://a.co/d/08YEEYzD',
  },
  'declensions-of-dark-water': {
    paperback: 'https://a.co/d/0bxId3Ma',
    kindle: 'https://a.co/d/028ZoDER',
    hardcover: null,
  },
  'summer-of-the-glass-bees': {
    paperback: 'https://a.co/d/007rONOS',
    kindle: 'https://a.co/d/07jt73Z2',
    hardcover: null,
  },
  'terms-of-unbeing': { paperback: 'https://www.amazon.com/s?k=9798189011627', kindle: null, hardcover: null },
  // Amazon product pages as listed on ryanpyles.com. The format column is unknown,
  // so each links the listing as a whole.
  'feast-of-the-broadcast-saints': { paperback: null, kindle: null, hardcover: null, amazon: 'https://www.amazon.com/dp/B0H2CY1PX3' },
  'the-quiet-metric': { paperback: null, kindle: null, hardcover: null, amazon: 'https://www.amazon.com/dp/B0H26WHKCJ' },
};

export const hasPurchaseLinks = (id) => {
  const l = buyLinks[id];
  return !!(l && (l.paperback || l.kindle || l.hardcover || l.amazon));
};

// Pen-and-ink illustrations in /public/covers/<id>-ink-cover.png, used as faint
// archival backdrops behind each book (the actual covers are book.coverImage).
export const localCover = (id) => `/covers/${id}-ink-cover.png`;

// Updated/final cover art for the homepage spotlight, where it isn't yet the
// catalogue coverImage. Falls through to book.coverImage when absent.
// Covers now live in the catalogue data directly; no per-book override needed.
export const featuredCovers = {};
export const featuredCover = (id) => featuredCovers[id] || null;

// Books with a dedicated immersive page (linked instead of the catalogue entry).
export const dedicatedPages = {
  'terms-of-unbeing': '/books/terms-of-unbeing',
};

// The book held up as the current release.
export const latestReleaseId = 'declensions-of-dark-water';

// Books that have a readable excerpt page (used for the "Read an excerpt" button).
export const excerptPages = {
  'declensions-of-dark-water': '/archive/declensions-of-dark-water',
};

// Suggested order of reading. The books stand alone; the order is a courtesy.
export const readingOrder = [
  { id: 'terms-of-unbeing', note: 'Begin here. A lease that outlives its signature. Identity, itemized.' },
  { id: 'declensions-of-dark-water', note: 'Language as infrastructure on an eroding coast.' },
  { id: 'the-quiet-metric', note: 'Attention as intimacy, then as control — the quietest menace in the catalogue.' },
  { id: 'what-survives-is-proof', note: 'Grief as evidence; a ledger that will not close.' },
  { id: 'summer-of-the-glass-bees', note: 'A novella. Memory archived without being kept.' },
  { id: 'feast-of-the-broadcast-saints', note: 'A burned-out producer, a livestreamed miracle, and a Network that monetizes belief.' },
];

// Fragments — actual lines drawn from the records. Honest, in lieu of
// fabricated press quotes. Attribution is the book itself.
export const fragments = [
  { quote: 'The audience arrives before the event.', source: 'Feast of the Broadcast Saints' },
  { quote: 'The heart is romantic. The numbers under it are not.', source: 'What Survives Is Proof' },
  { quote: 'Storms arrive after misdeclensions.', source: 'Declensions of Dark Water' },
  { quote: 'Marketing is just the terms with the lights turned on.', source: 'Terms of Unbeing' },
  { quote: 'Memory can be archived without being kept. The data survives. The texture does not.', source: 'Summer of the Glass Bees' },
  { quote: 'They lower the temperature of the room and call that relief.', source: 'The Quiet Metric' },
];

// Advance praise. Empty = the praise rail is hidden. Add real, attributable
// endorsements here when available, e.g.:
//   { quote: 'A masterclass in dread.', source: 'Reviewer Name, Publication' }
export const praise = [];

// About — short, mysterious. The full bio lives on /about.
export const aboutShort = [
  'Elian Voigt writes from inside the institutions that misplace us — the registry, the archive, the lease, the broadcast. The novels are quiet and exact, more interested in the form of a sentence than the volume of a scream.',
  'They concern language under pressure and memory under management: what a town forgets on purpose, what a grammar will enforce, what a contract can repossess.',
];

export const imprintNote = 'Elian Voigt is the name the fiction is published under. The imprint is FORMÆTRIX.';

// Press kit -------------------------------------------------------------------
export const pressKit = {
  oneLine: primaryMessage,
  facts: [
    { k: 'Imprint', v: 'FORMÆTRIX' },
    { k: 'Record group', v: '04 — Language Pressure' },
    { k: 'Books in print', v: 'Six' },
    { k: 'Genres', v: 'Literary horror, archival fiction, the unreal' },
  ],
};
