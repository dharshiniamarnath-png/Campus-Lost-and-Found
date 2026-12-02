const Item = require('./models/Item');

function makeSvgPhoto(bg1, bg2, iconText, label, sublabel) {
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

const SEED_ITEMS = [
  {
    type: 'FOUND',
    title: 'Student ID Card — B.Tech ECE (2023-27)',
    category: 'ID Cards & Wallets',
    location: 'Central Library',
    date: '2026-11-30',
    description: 'Found near the 2nd floor digital catalogue terminal with a blue university lanyard.',
    imageUrl: makeSvgPhoto('#1e3a8a', '#3b82f6', '🪪', 'University Student ID Card', 'Blue Lanyard • Central Library'),
    reporterName: 'Ananya S (Library Volunteer)',
    reporterContact: '+91 98409 11204 • Library Helpdesk',
    securityPrompt: 'Confirm the student roll number or date of birth printed on the card.',
    status: 'FOUND',
    resolvedBy: null,
  },
  {
    type: 'LOST',
    title: 'OnePlus Buds Pro 2 (Matte Black Case)',
    category: 'Electronics',
    location: 'Main Canteen',
    date: '2026-12-01',
    description: 'Left on the corner table near the juice counter around 1:30 PM. Has a small scratch near the hinge.',
    imageUrl: makeSvgPhoto('#111827', '#374151', '🎧', 'OnePlus Buds Pro 2', 'Matte Black Charging Case'),
    reporterName: 'Rohan Verma (Mech 2nd Yr)',
    reporterContact: 'rohan.v24@campus.edu.in',
    securityPrompt: "Device Bluetooth name appears as 'Rohan-BudsPro'.",
    status: 'LOST',
    resolvedBy: null,
  },
  {
    type: 'FOUND',
    title: 'Casio fx-991EX ClassWiz Scientific Calculator',
    category: 'Books & Lab Gear',
    location: 'CS & IT Block',
    date: '2026-12-01',
    description: 'Found inside Seminar Hall 2 after the morning Data Structures lab exam.',
    imageUrl: makeSvgPhoto('#065f46', '#10b981', '🧮', 'Casio fx-991EX ClassWiz', 'Found in Seminar Hall 2'),
    reporterName: 'Prof. Meenakshi K',
    reporterContact: 'Staff Room 304, CS Block',
    securityPrompt: 'Name/initials etched on the back sliding cover.',
    status: 'FOUND',
    resolvedBy: null,
  },
  {
    type: 'FOUND',
    title: 'Hostel Room Keys + Brass Compass Keychain',
    category: 'Keys & Accessories',
    location: 'OAT / Open Air Theatre',
    date: '2026-11-29',
    description: 'Set of 3 keys on a steel ring with a miniature brass compass charm. Deposited at Main Gate Security.',
    imageUrl: makeSvgPhoto('#78350f', '#d97706', '🔑', 'Keyring + Brass Compass', 'Deposited at Security Gate 1'),
    reporterName: 'Deepak Kumar (Hostel B)',
    reporterContact: 'Security Gate 1 Desk',
    securityPrompt: 'State the room number tag engraved on the middle key.',
    status: 'FOUND',
    resolvedBy: null,
  },
  {
    type: 'RESOLVED',
    title: 'Wildcraft Navy Laptop Backpack (15.6 inch)',
    category: 'Bags & Apparel',
    location: 'Main Gate / Bus Bay',
    date: '2026-11-28',
    description: 'Contains Engineering Graphics record book and USB-C charger.',
    imageUrl: makeSvgPhoto('#312e81', '#6366f1', '🎒', 'Wildcraft Navy Backpack', 'Returned to Owner'),
    reporterName: 'Siddharth M',
    reporterContact: 'Returned via Transport Office',
    securityPrompt: 'Verified record book roll number.',
    status: 'RESOLVED',
    resolvedBy: 'Harish K (Civil 1st Yr)',
  },
];

const seedItems = async ({ onlyIfEmpty = false } = {}) => {
  if (onlyIfEmpty) {
    const count = await Item.countDocuments();
    if (count > 0) return [];
  } else {
    await Item.deleteMany({});
  }
  return Item.insertMany(SEED_ITEMS);
};

module.exports = { SEED_ITEMS, seedItems };
