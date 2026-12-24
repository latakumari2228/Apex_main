// Pages That Sell shares the logos and images of the home page (src/assets).
import apexLogo from '../../../shared/assets/logo/apex-logo.svg';
import apexLogoWhite from '../../../shared/assets/logo/apex-logo-white.svg';

export const LOGOS = { apex: apexLogo, apexWhite: apexLogoWhite };

// Brand logos: numbered files in src/assets/images/brands/ (shared with the home page) (01-natty-garb.webp, 02-burger.webp, …), shown in that order.
// The first 3 are the "Hero brand" tiles. Fix a display name here if the file name doesn't spell it right.
const BRAND_NAMES = {
  burger: 'Burger Bay',
  wobi: 'Woi Woi',
  odd: "OD'D",
  '9figr': '9FIGR',
  'aashi-co': 'Aashi.Co',
  'code-61': 'Code 61',
};

const titleCase = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
const fileSlug = (path) =>
  path
    .split('/')
    .pop()
    .replace(/\.\w+$/, '')
    .replace(/^\d+-/, '');

const brandFiles = import.meta.glob('../../../shared/assets/images/brands/*.{webp,png,jpg,jpeg,svg}', { eager: true, import: 'default' });

// Half-size copies (320px wide) in brands/320/ for the small logo tiles and for phones; the browser picks one via srcset.
const smallFiles = import.meta.glob('../../../shared/assets/images/brands/320/*.webp', { eager: true, import: 'default' });
const smallOf = (path) => smallFiles[path.replace(/\/([^/]+)$/, '/320/$1')] || null;

export const BRANDS = Object.keys(brandFiles)
  .filter((path) => /^\d{1,3}-/.test(path.split('/').pop()))
  .sort()
  .map((path) => {
    const small = smallOf(path);
    return {
      name: BRAND_NAMES[fileSlug(path)] || titleCase(fileSlug(path)),
      src: brandFiles[path],
      srcSet: small ? `${small} 320w, ${brandFiles[path]} 640w` : undefined,
    };
  });

export const HERO_BRANDS = BRANDS.slice(0, 3);
export const WALL_BRANDS = BRANDS.slice(3);

// The VSL: the first video in src/assets/video/pages-that-sell/ is used automatically.
const videoFiles = import.meta.glob('../../../shared/assets/video/pages-that-sell/*.{mp4,MP4,webm,mov}', { eager: true, import: 'default' });
export const VIDEO_FILE = Object.values(videoFiles)[0] || null;

// Optional images: put them in src/assets/images/pages-that-sell/ with these exact names and they're used.
const extraFiles = import.meta.glob('../../../shared/assets/images/pages-that-sell/*.{webp,png,jpg,jpeg}', { eager: true, import: 'default' });
const pick = (name) => {
  const key = Object.keys(extraFiles).find(
    (p) =>
      p
        .split('/')
        .pop()
        .replace(/\.\w+$/, '')
        .toLowerCase() === name,
  );
  return key ? extraFiles[key] : null;
};
export const VSL_POSTER = pick('vsl-poster');
