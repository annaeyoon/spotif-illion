// Prompts for the daily game. Each answer list is split into three tiers:
//   common   -> "Chart-topper"  (1 pt)
//   uncommon -> "Fan favorite"   (4 pts)
//   rare     -> "Deep cut"       (10 pts)
// Anything not in a list (but valid) counts as "Unverified" (3 pts).
// Add more answers to any list to make the game smarter.

export const POINTS = { common: 1, uncommon: 4, rare: 10, unknown: 3 }

export const TIER_LABEL = {
  common: 'Chart-topper',
  uncommon: 'Fan favorite',
  rare: 'Deep cut',
  unknown: 'Unverified',
}

export const PROMPTS = [
  {
    text: 'Name an artist or band starting with B',
    letter: 'b',
    common: ['beatles', 'beyonce', 'bruno mars', 'billie eilish', 'bob marley', 'bob dylan'],
    uncommon: ['blur', 'bjork', 'bon iver', 'bill withers', 'blondie', 'black keys'],
    rare: ['beach house', 'boygenius', 'big thief', 'black midi', 'bladee', 'bombay bicycle club'],
  },
  {
    text: 'Name an artist or band starting with M',
    letter: 'm',
    common: ['madonna', 'metallica', 'michael jackson', 'maroon 5', 'miley cyrus'],
    uncommon: ['mitski', 'muse', 'morrissey', 'massive attack', 'mgmt', 'mac demarco'],
    rare: ['mount eerie', 'mdou moctar', 'moses sumney', 'mf doom', 'men i trust', 'mannequin pussy'],
  },
  {
    text: 'Name an artist or band starting with S',
    letter: 's',
    common: ['shakira', 'sia', 'snoop dogg', 'selena gomez', 'sam smith'],
    uncommon: ['sza', 'stevie wonder', 'sade', 'santigold', 'sufjan stevens', 'st vincent'],
    rare: ['slowdive', 'snail mail', 'sudan archives', 'spiritualized', 'sleaford mods'],
  },
  {
    text: 'Name an artist or band starting with T',
    letter: 't',
    common: ['taylor swift', 'weeknd', 'tupac', 'travis scott', 'tina turner'],
    uncommon: ['tame impala', 'tyler the creator', 'tom waits', 'talking heads', 'tori amos', 'television'],
    rare: ['tirzah', 'tinariwen', 'turnstile', 'tune yards', 'thee oh sees', 'tomberlin'],
  },
  {
    text: 'Name a musical instrument',
    common: ['guitar', 'piano', 'drums', 'violin', 'bass'],
    uncommon: ['cello', 'saxophone', 'trumpet', 'flute', 'harp', 'accordion'],
    rare: ['theremin', 'hurdy gurdy', 'mellotron', 'kora', 'sitar', 'ondes martenot', 'nyckelharpa', 'glass armonica'],
  },
  {
    text: 'Name a song with a color in the title',
    common: ['purple rain', 'yellow', 'back in black', 'blue suede shoes', 'paint it black'],
    uncommon: ['blue monday', 'pink moon', 'red red wine', 'black hole sun', 'yellow submarine', 'white room'],
    rare: ['green onions', 'orange crush', 'violet hill', 'silver springs', 'grey street', 'scarlet begonias'],
  },
  {
    text: 'Name a music genre',
    common: ['pop', 'rock', 'jazz', 'hip hop', 'country', 'classical'],
    uncommon: ['funk', 'reggae', 'techno', 'shoegaze', 'disco', 'bluegrass'],
    rare: ['vaporwave', 'mathcore', 'gqom', 'hyperpop', 'zydeco', 'gabber', 'dub techno', 'city pop'],
  },
  {
    text: 'Name a city famous for its music scene',
    common: ['nashville', 'new york', 'london', 'los angeles', 'memphis'],
    uncommon: ['detroit', 'seattle', 'new orleans', 'berlin', 'kingston', 'manchester'],
    rare: ['bristol', 'athens', 'lagos', 'medellin', 'olympia', 'kinshasa', 'glasgow', 'reykjavik'],
  },
  {
    text: 'Name a female solo artist',
    common: ['adele', 'rihanna', 'lady gaga', 'ariana grande', 'dua lipa'],
    uncommon: ['lorde', 'fka twigs', 'robyn', 'kate bush', 'solange', 'bjork'],
    rare: ['arooj aftab', 'yaeji', 'nilufer yanya', 'weyes blood', 'alice coltrane', 'laurie anderson'],
  },
  {
    text: 'Name a musician known by just one name',
    common: ['prince', 'madonna', 'cher', 'bono', 'shakira'],
    uncommon: ['sade', 'enya', 'moby', 'seal', 'bjork', 'drake'],
    rare: ['burial', 'grimes', 'arca', 'sampha', 'kelela', 'kaytranada'],
  },
  {
    text: 'Name a music festival',
    common: ['coachella', 'glastonbury', 'lollapalooza', 'woodstock', 'bonnaroo'],
    uncommon: ['sxsw', 'primavera sound', 'roskilde', 'tomorrowland', 'outside lands', 'newport folk'],
    rare: ['fuji rock', 'sonar', 'haldern pop', 'pukkelpop', 'rock en seine', 'boomtown'],
  },
  {
    text: 'Name a record label',
    common: ['sony', 'universal', 'warner', 'atlantic', 'capitol'],
    uncommon: ['motown', 'def jam', 'columbia', 'island', 'sub pop', 'merge'],
    rare: ['warp', '4ad', 'stones throw', 'rough trade', 'ninja tune', 'factory'],
  },
  {
    text: 'Name a musical term (tempo, dynamics, technique...)',
    common: ['forte', 'tempo', 'crescendo', 'allegro', 'piano'],
    uncommon: ['staccato', 'legato', 'rubato', 'adagio', 'vibrato', 'ostinato'],
    rare: ['sforzando', 'fermata', 'glissando', 'tessitura', 'hemiola', 'melisma'],
  },
  {
    text: 'Name a rapper',
    common: ['eminem', 'jay z', 'kendrick lamar', 'drake', 'snoop dogg'],
    uncommon: ['nas', 'outkast', 'missy elliott', 'lauryn hill', 'ice cube', 'mf doom'],
    rare: ['billy woods', 'little simz', 'black thought', 'rapsody', 'open mike eagle', 'aesop rock'],
  },
  {
    text: 'Name a famous guitarist (full name)',
    common: ['jimi hendrix', 'eric clapton', 'jimmy page', 'slash', 'kurt cobain'],
    uncommon: ['john frusciante', 'st vincent', 'nile rodgers', 'bonnie raitt', 'django reinhardt'],
    rare: ['marc ribot', 'mary halvorson', 'sister rosetta tharpe', 'link wray', 'nels cline', 'hubert sumlin'],
  },
  {
    text: 'Name a film or game soundtrack composer (full name)',
    common: ['hans zimmer', 'john williams', 'ennio morricone'],
    uncommon: ['howard shore', 'danny elfman', 'vangelis', 'hildur gudnadottir', 'ryuichi sakamoto', 'bernard herrmann'],
    rare: ['wendy carlos', 'mica levi', 'nobuo uematsu', 'trent reznor', 'kenji kawai', 'daphne oram'],
  },
]

/** Lowercase, strip accents/punctuation and a leading "the". */
export function normalize(raw) {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/^the\s+/, '')
}

/**
 * Score an answer for a prompt.
 * Returns { invalid: true, note } if the answer shouldn't use up the turn,
 * otherwise { tier, points }.
 */
export function scoreAnswer(prompt, raw) {
  const n = normalize(raw)
  if (!n) return { invalid: true, note: 'Type an answer first.' }
  if (prompt.letter && !n.startsWith(prompt.letter)) {
    return { invalid: true, note: `Needs to start with “${prompt.letter.toUpperCase()}”.` }
  }
  for (const tier of ['common', 'uncommon', 'rare']) {
    if (prompt[tier].some((a) => normalize(a) === n)) {
      return { tier, points: POINTS[tier] }
    }
  }
  return { tier: 'unknown', points: POINTS.unknown }
}

// --- Daily selection -------------------------------------------------------

function hashString(str) {
  let h = 1779033703 ^ str.length
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return h >>> 0
}

function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Same seed string -> same 7 prompts, in the same order, for every player. */
export function pickPrompts(seedString, count = 7) {
  const rand = mulberry32(hashString(seedString))
  const pool = [...PROMPTS]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

export function todayKey() {
  const d = new Date()
  const pad = (x) => String(x).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}