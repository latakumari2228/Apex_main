// ===== Home page content =====
// Edit this file to change the booking link, ads, stories and Shark Tank photos.
// Images and videos live in the public/ folder, so '/images/ads/x.webp' means public/images/ads/x.webp.

// Booking link (Calendly or Cal.com). Leave empty to show the placeholder pop-up.
export const CALENDAR_URL = "https://calendly.com/apex-consulting-co/strategy-discussion"; // e.g. "https://calendly.com/apex/growth-audit"

// ===== Hero video (VSL) =====
// src can be EITHER:
//   • a link: YouTube, Vimeo or Loom, e.g. 'https://www.youtube.com/watch?v=XXXXXXXXXXX'
//   • a file: put it at public/videos/vsl/apex-performance-vsl.mp4 and keep the default below
// poster: optional cover image for a file, e.g. '/videos/vsl/apex-performance-vsl.jpg'.
export const VSL = {
  src: 'https://fast.wistia.net/embed/iframe/igbowbx1sw',
  poster: '',
};

// Add your creatives here. src: the image file or link. brand: brand name. note: one line on what it did.
// Stories: video is the client reel that plays in the phone (src is its cover frame, also used for the side previews).
export const FEED = [
  { src: '/images/ads/01-burger-bay-irish-track-pants.webp', brand: 'Burger Bay', note: 'Irish Track Pants · Price-drop static' },
  { src: '/images/ads/02-burger-bay-bomber-sets.webp', brand: 'Burger Bay', note: 'Bomber Sets · Sale static' },
  { src: '/images/ads/03-wabi-sabi-zoraida-blazer.webp', brand: 'Wabi Sabi', note: 'Zoraida Blazer · Celebrity look static' },
  { src: '/images/ads/04-burger-bay-rachel-tank.webp', brand: 'Burger Bay', note: 'Rachel Tank · Product launch static' },
  { src: '/images/ads/05-supervintage-winter-collection.webp', brand: 'Supervintage', note: 'Winter Collection · Collection drop' },
  { src: '/images/ads/06-musk-have-satin-kiss-dress.webp', brand: 'Musk Have', note: 'Satin Kiss Dress · Party collection static' },
  { src: '/images/ads/07-foil-collection.webp', brand: '[Brand]', note: 'Foil Collection · Offer static' },
  { src: '/images/ads/08-mids-and-lows-shades.webp', brand: 'Mids & Lows', note: 'These Shades · Product hero' },
  { src: '/images/ads/09-sneakare-shoe-cleaning-kit.webp', brand: 'Sneakare', note: 'Complete Shoe Cleaning Kit · Product explainer' }
];

export const STORIES = [
  { src: '/images/stories/01-aureva-jewels-3.jpg', video: '/videos/reels/01-aureva-jewels-3.mp4', brand: 'Aureva Jewels', note: 'Model showcase · Jewellery' },
  { src: '/images/stories/02-versaga-9.jpg', video: '/videos/reels/02-versaga-9.mp4', brand: 'Versaga', note: 'Skit · Fragrance' },
  { src: '/images/stories/03-white-chalk-1.jpg', video: '/videos/reels/03-white-chalk-1.mp4', brand: 'White Chalk', note: 'Lookbook · Fashion' },
  { src: '/images/stories/04-g-6.jpg', video: '/videos/reels/04-g-6.mp4', brand: '[Brand]', note: 'Outfit styling · Fashion' },
  { src: '/images/stories/05-video-2889.jpg', video: '/videos/reels/05-video-2889.mp4', brand: 'Wabi Sabi', note: 'Lookbook · Fashion' },
  { src: '/images/stories/06-video-44569.jpg', video: '/videos/reels/06-video-44569.mp4', brand: 'Laani', note: 'Unboxing · Fashion' },
  { src: '/images/stories/07-video-70091.jpg', video: '/videos/reels/07-video-70091.mp4', brand: '[Brand]', note: 'Lookbook · Fashion' },
  { src: '/images/stories/08-video-94867.jpg', video: '/videos/reels/08-video-94867.mp4', brand: 'Nuuk', note: 'Product demo · Home' },
  { src: '/images/stories/09-video-93978.jpg', video: '/videos/reels/09-video-93978.mp4', brand: '[Brand]', note: 'Street interview · D2C' },
  { src: '/images/stories/10-video-55256.jpg', video: '/videos/reels/10-video-55256.mp4', brand: '[Brand]', note: 'UGC · Lifestyle' }
];

// ===== Shark Tank photos: add 3 photos per brand (file or link). Leave '' to show a placeholder.
export const SHARK_PHOTOS = {
  0: ['/images/shark-tank/burger-bay-founders.webp', '/images/shark-tank/burger-bay-sharks.webp', '/images/shark-tank/market-img1.webp'], // Burger Bay: founders, sharks, deal
  1: ['/images/shark-tank/sneakare-pitch.webp', '/images/shark-tank/sneakare-founder.webp', '/images/shark-tank/sneakare-brand.webp']  // Sneakare: pitch, founder, brand
};
