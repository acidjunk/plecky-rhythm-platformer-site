// Site-wide settings. Change these, push, done.

export const SITE = {
  name: 'Plecky',
  tagline: 'Rhythm Platformer',
  url: 'https://plecky-rhythm-platformer.com',
  price: '€5',
  priceValue: '5.00',
  currency: 'EUR',
  author: 'René Dohmen',
  linkedin: 'https://www.linkedin.com/in/renedohmen/',
  blog: 'https://renedohmen.nl/plecky-a-plectrum-with-rock-hair/',
  discord: 'https://discord.gg/DVANeVGBe',
  started: '2026',
  country: 'NL',
};

// All sign-ups (testing, bands, bugs) land in this one Formspree form.
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mpqjjpnb';

// Google Analytics 4 Measurement ID (looks like G-ABC123XYZ).
// Leave the placeholder in and no analytics code is rendered at all.
export const GA_MEASUREMENT_ID = 'G-E4M94WYP9L';

export const PLATFORMS = [
  { id: 'ios', name: 'iPhone & iPad', store: 'App Store' },
  { id: 'appletv', name: 'Apple TV', store: 'App Store' },
  { id: 'android', name: 'Android', store: 'Google Play' },
  { id: 'steam', name: 'Steam', store: 'Steam' },
  { id: 'windows', name: 'Windows', store: 'PC' },
];

// Colours straight from the game: game/assets/worlds/catalog.json
export const WORLDS = {
  tutorial: { name: 'Tutorial', bg: '#2B2233', ground: '#5A4B6E', top: '#C98F4A', accent: '#F59429' },
  rock: { name: 'Rock', bg: '#2E1A18', ground: '#6B3A2E', top: '#E8A24A', accent: '#E8A24A' },
  metal: { name: 'Metal', bg: '#1A1A1F', ground: '#3D3F47', top: '#9AA0AD', accent: '#9AA0AD' },
  blues: { name: 'Blues Rock', bg: '#1C1430', ground: '#4A2E78', top: '#D8B04A', accent: '#D8B04A' },
  death: { name: 'Death Metal', bg: '#0E0C0E', ground: '#4A1418', top: '#D9D2C0', accent: '#C8313A' },
  thrash: { name: 'Thrash Metal', bg: '#141A14', ground: '#2F4A2A', top: '#8FD14F', accent: '#8FD14F' },
  bonus: { name: 'Bonus', bg: '#1E1430', ground: '#4A3570', top: '#9C6FD6', accent: '#9C6FD6' },
  jam: { name: 'Jam', bg: '#1B1F3B', ground: '#3C4C8E', top: '#6E86E6', accent: '#4FC3E8' },
} as const;

export type WorldKey = keyof typeof WORLDS;
