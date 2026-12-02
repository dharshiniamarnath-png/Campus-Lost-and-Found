export const CATEGORIES = [
  'ID Cards & Wallets',
  'Electronics',
  'Books & Lab Gear',
  'Keys & Accessories',
  'Bags & Apparel',
];

export const CAMPUS_LOCATIONS = [
  'Central Library',
  'Main Canteen',
  'OAT / Open Air Theatre',
  'CS & IT Block',
  'Hostel Block',
  'Main Gate / Bus Bay',
];

export function makeSvgPhoto(bg1, bg2, iconText, label, sublabel) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="360" fill="url(#g)"/>
    <rect x="36" y="36" width="528" height="288" rx="22" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
    <text x="300" y="160" text-anchor="middle" font-size="68" font-family="sans-serif">${iconText}</text>
    <text x="300" y="225" text-anchor="middle" fill="#ffffff" font-size="24" font-weight="700" font-family="sans-serif">${label}</text>
    <text x="300" y="258" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-size="16" font-family="sans-serif">${sublabel}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

export function hasCategoryMatch(item, allItems) {
  if (item.status === 'RESOLVED') return false;
  const opposite = item.status === 'LOST' ? 'FOUND' : 'LOST';
  return allItems.some(
    (other) => other._id !== item._id && other.status === opposite && other.category === item.category
  );
}
