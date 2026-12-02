// ==========================================================================
// CampusFind — Interactive Campus Lost & Found (MERN Client + Mongo Store)
// ==========================================================================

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
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const SEED_ITEMS = [
  {
    _id: "674c101a9f1b2c001a8e4101",
    type: "FOUND",
    title: "Student ID Card — B.Tech ECE (2023-27)",
    category: "ID Cards & Wallets",
    location: "Central Library",
    date: "2026-11-30",
    description: "Found near the 2nd floor digital catalogue terminal with a blue university lanyard.",
    imageUrl: makeSvgPhoto("#1e3a8a", "#3b82f6", "🪪", "University Student ID Card", "Blue Lanyard • Central Library"),
    reporterName: "Ananya S (Library Volunteer)",
    reporterContact: "+91 98409 11204 • Library Helpdesk",
    securityPrompt: "Confirm the student roll number or date of birth printed on the card.",
    status: "FOUND",
    resolvedBy: null,
    createdAt: "2026-11-30T10:15:00.000Z"
  },
  {
    _id: "674c101a9f1b2c001a8e4102",
    type: "LOST",
    title: "OnePlus Buds Pro 2 (Matte Black Case)",
    category: "Electronics",
    location: "Main Canteen",
    date: "2026-12-01",
    description: "Left on the corner table near the juice counter around 1:30 PM. Has a small scratch near the hinge.",
    imageUrl: makeSvgPhoto("#111827", "#374151", "🎧", "OnePlus Buds Pro 2", "Matte Black Charging Case"),
    reporterName: "Rohan Verma (Mech 2nd Yr)",
    reporterContact: "rohan.v24@campus.edu.in",
    securityPrompt: "Device Bluetooth name appears as 'Rohan-BudsPro'.",
    status: "LOST",
    resolvedBy: null,
    createdAt: "2026-12-01T08:40:00.000Z"
  },
  {
    _id: "674c101a9f1b2c001a8e4103",
    type: "FOUND",
    title: "Casio fx-991EX ClassWiz Scientific Calculator",
    category: "Books & Lab Gear",
    location: "CS & IT Block",
    date: "2026-12-01",
    description: "Found inside Seminar Hall 2 after the morning Data Structures lab exam.",
    imageUrl: makeSvgPhoto("#065f46", "#10b981", "🧮", "Casio fx-991EX ClassWiz", "Found in Seminar Hall 2"),
    reporterName: "Prof. Meenakshi K",
    reporterContact: "Staff Room 304, CS Block",
    securityPrompt: "Name/initials etched on the back sliding cover.",
    status: "FOUND",
    resolvedBy: null,
    createdAt: "2026-12-01T09:10:00.000Z"
  },
  {
    _id: "674c101a9f1b2c001a8e4104",
    type: "FOUND",
    title: "Hostel Room Keys + Brass Compass Keychain",
    category: "Keys & Accessories",
    location: "OAT / Open Air Theatre",
    date: "2026-11-29",
    description: "Set of 3 keys on a steel ring with a miniature brass compass charm. Deposited at Main Gate Security.",
    imageUrl: makeSvgPhoto("#78350f", "#d97706", "🔑", "Keyring + Brass Compass", "Deposited at Security Gate 1"),
    reporterName: "Deepak Kumar (Hostel B)",
    reporterContact: "Security Gate 1 Desk",
    securityPrompt: "State the room number tag engraved on the middle key.",
    status: "FOUND",
    resolvedBy: null,
    createdAt: "2026-11-29T18:20:00.000Z"
  },
  {
    _id: "674c101a9f1b2c001a8e4105",
    type: "RESOLVED",
    title: "Wildcraft Navy Laptop Backpack (15.6 inch)",
    category: "Bags & Apparel",
    location: "Main Gate / Bus Bay",
    date: "2026-11-28",
    description: "Contains Engineering Graphics record book and USB-C charger.",
    imageUrl: makeSvgPhoto("#312e81", "#6366f1", "🎒", "Wildcraft Navy Backpack", "Returned to Owner"),
    reporterName: "Siddharth M",
    reporterContact: "Returned via Transport Office",
    securityPrompt: "Verified record book roll number.",
    status: "RESOLVED",
    resolvedBy: "Harish K (Civil 1st Yr)",
    createdAt: "2026-11-28T16:05:00.000Z"
  }
];

const STORAGE_KEY = "campusfind_mern_items_v1";
let items = loadItems();
let currentStatusFilter = "ALL";
let uploadedBase64Image = "";

function loadItems() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Storage unavailable, using in-memory DB");
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ITEMS));
  return [...SEED_ITEMS];
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  updateMongoInspector();
}

function generateObjectId() {
  const hex = "0123456789abcdef";
  let id = "674d";
  for (let i = 0; i < 20; i++) id += hex[Math.floor(Math.random() * 16)];
  return id;
}

function switchView(view) {
  const feedView = document.getElementById("feedView");
  const mernView = document.getElementById("mernView");
  const feedBtn = document.getElementById("navFeedBtn");
  const mernBtn = document.getElementById("navMernBtn");

  if (view === "mern") {
    feedView.style.display = "none";
    mernView.classList.add("active");
    feedBtn.classList.remove("active");
    mernBtn.classList.add("active");
    updateMongoInspector();
  } else {
    feedView.style.display = "block";
    mernView.classList.remove("active");
    mernBtn.classList.remove("active");
    feedBtn.classList.add("active");
  }
}

function setStatusFilter(status, btnEl) {
  currentStatusFilter = status;
  document.querySelectorAll("#statusPills .pill").forEach((p) => p.classList.remove("active"));
  btnEl.classList.add("active");
  renderItems();
}

function renderStats() {
  const total = items.length;
  const lostCount = items.filter((i) => i.status === "LOST").length;
  const foundCount = items.filter((i) => i.status === "FOUND").length;
  const resolvedCount = items.filter((i) => i.status === "RESOLVED").length;

  document.getElementById("statsGrid").innerHTML = `
    <div class="stat-card">
      <div>
        <div class="stat-label">Total MongoDB Docs</div>
        <div class="stat-value">${total}</div>
      </div>
      <div class="stat-badge" style="background:#eef2ff;color:#4f46e5;">📦</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Active Lost Reports</div>
        <div class="stat-value" style="color:#dc2626;">${lostCount}</div>
      </div>
      <div class="stat-badge" style="background:#fef2f2;color:#dc2626;">🔎</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Found & Unclaimed</div>
        <div class="stat-value" style="color:#059669;">${foundCount}</div>
      </div>
      <div class="stat-badge" style="background:#ecfdf5;color:#059669;">✨</div>
    </div>
    <div class="stat-card">
      <div>
        <div class="stat-label">Items Reunited</div>
        <div class="stat-value" style="color:#2563eb;">${resolvedCount}</div>
      </div>
      <div class="stat-badge" style="background:#eff6ff;color:#2563eb;">🤝</div>
    </div>
  `;
}

function hasCategoryMatch(item) {
  if (item.status === "RESOLVED") return false;
  const opposite = item.status === "LOST" ? "FOUND" : "LOST";
  return items.some((other) => other._id !== item._id && other.status === opposite && other.category === item.category);
}

function renderItems() {
  renderStats();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const loc = document.getElementById("locationFilter").value;

  const filtered = items.filter((item) => {
    const matchesStatus = currentStatusFilter === "ALL" || item.status === currentStatusFilter;
    const matchesCat = cat === "ALL" || item.category === cat;
    const matchesLoc = loc === "ALL" || item.location === loc;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.reporterName.toLowerCase().includes(query);
    return matchesStatus && matchesCat && matchesLoc && matchesQuery;
  });

  const grid = document.getElementById("itemsGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><h3>No matching campus items found</h3><p>Try clearing your search filters or report a new lost/found item.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const badgeLabel =
        item.status === "LOST" ? "LOST ITEM" : item.status === "FOUND" ? "FOUND ON CAMPUS" : "RETURNED";
      const matchTag = hasCategoryMatch(item)
        ? `<span class="match-badge" onclick="filterByCategory('${item.category}')" title="Click to view matching category items">⚡ Potential Match</span>`
        : "";

      const actionBtn =
        item.status === "RESOLVED"
          ? `<span style="font-size:0.78rem;font-weight:700;color:#2563eb;">✓ Claimed by ${escapeHtml(item.resolvedBy || "Owner")}</span>`
          : item.status === "FOUND"
          ? `<button class="btn btn-found" style="padding:0.42rem 0.8rem;font-size:0.8rem;" onclick="openClaimModal('${item._id}')">That's Mine! Claim</button>`
          : `<button class="btn btn-primary" style="padding:0.42rem 0.8rem;font-size:0.8rem;" onclick="openClaimModal('${item._id}')">I Found This!</button>`;

      return `
        <article class="item-card">
          <div class="item-image-wrap" onclick="openLightbox('${item._id}')">
            <img src="${item.imageUrl}" alt="${escapeHtml(item.title)}" />
            <span class="status-badge badge-${item.status}">${badgeLabel}</span>
            ${matchTag}
            <span class="zoom-hint">🔍 Click to Zoom</span>
          </div>
          <div class="item-body">
            <div class="item-meta-top">
              <span class="category-tag">${escapeHtml(item.category)}</span>
              <span>${escapeHtml(item.date)}</span>
            </div>
            <h3 class="item-title">${escapeHtml(item.title)}</h3>
            <p class="item-desc">${escapeHtml(item.description)}</p>
            <div class="item-details-list">
              <div><strong>📍 Location:</strong> ${escapeHtml(item.location)}</div>
              <div><strong>👤 Posted by:</strong> ${escapeHtml(item.reporterName)}</div>
              <div><strong>🔐 Verification:</strong> ${escapeHtml(item.securityPrompt)}</div>
            </div>
            <div class="item-footer">
              <span class="mongo-id">_id: ...${item._id.slice(-6)}</span>
              ${actionBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function filterByCategory(category) {
  document.getElementById("categoryFilter").value = category;
  currentStatusFilter = "ALL";
  document.querySelectorAll("#statusPills .pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.status === "ALL");
  });
  renderItems();
}

function openReportModal(type) {
  document.getElementById("reportForm").reset();
  uploadedBase64Image = "";
  document.getElementById("imagePreview").style.display = "none";
  document.getElementById("itemType").value = type;
  document.getElementById("itemDate").value = new Date().toISOString().split("T")[0];
  document.getElementById("reportModalTitle").textContent =
    type === "LOST" ? "Report a Lost Item on Campus" : "Post a Found Item for Owner to Claim";
  document.getElementById("submitReportBtn").className = type === "LOST" ? "btn btn-lost" : "btn btn-found";
  document.getElementById("submitReportBtn").textContent =
    type === "LOST" ? "Publish Lost Alert" : "Publish Found Item";
  document.getElementById("reportModal").classList.add("open");
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    uploadedBase64Image = e.target.result;
    const prev = document.getElementById("imagePreview");
    prev.src = uploadedBase64Image;
    prev.style.display = "block";
  };
  reader.readAsDataURL(file);
}

function submitItemReport(event) {
  event.preventDefault();
  const type = document.getElementById("itemType").value;
  const title = document.getElementById("itemTitle").value.trim();
  const category = document.getElementById("itemCategory").value;
  const location = document.getElementById("itemLocation").value;
  const date = document.getElementById("itemDate").value;
  const description = document.getElementById("itemDesc").value.trim();
  const reporterName = document.getElementById("reporterName").value.trim();
  const reporterContact = document.getElementById("reporterContact").value.trim();
  const securityPrompt =
    document.getElementById("securityPrompt").value.trim() || "Verify unique marks with reporter";

  const imageUrl =
    uploadedBase64Image ||
    makeSvgPhoto(
      type === "LOST" ? "#991b1b" : "#065f46",
      type === "LOST" ? "#ef4444" : "#10b981",
      type === "LOST" ? "🔎" : "📦",
      title.slice(0, 26),
      `${location} • ${category}`
    );

  const newDoc = {
    _id: generateObjectId(),
    type,
    title,
    category,
    location,
    date,
    description,
    imageUrl,
    reporterName,
    reporterContact,
    securityPrompt,
    status: type,
    resolvedBy: null,
    createdAt: new Date().toISOString()
  };

  items.unshift(newDoc);
  saveItems();
  closeModal("reportModal");
  renderItems();
}

function openClaimModal(id) {
  const item = items.find((i) => i._id === id);
  if (!item) return;

  const isFound = item.status === "FOUND";
  document.getElementById("claimModalTitle").textContent = isFound
    ? "Verify Ownership & Claim Item"
    : "Notify Owner You Found This Item";

  document.getElementById("claimModalBody").innerHTML = `
    <div style="display:flex; gap:0.85rem; align-items:center; margin-bottom:1rem; background:#f8fafc; padding:0.75rem; border-radius:10px; border:1px solid #e2e8f0;">
      <img src="${item.imageUrl}" style="width:72px; height:54px; object-fit:cover; border-radius:8px;" />
      <div>
        <div style="font-weight:700; font-size:0.95rem;">${escapeHtml(item.title)}</div>
        <div style="font-size:0.8rem; color:#64748b;">📍 ${escapeHtml(item.location)} • ${escapeHtml(item.date)}</div>
      </div>
    </div>

    <div style="background:#fffbeb; border:1px solid #fde68a; padding:0.75rem; border-radius:8px; font-size:0.84rem; margin-bottom:1rem;">
      <strong>🔐 Security Verification Prompt:</strong><br/>
      ${escapeHtml(item.securityPrompt)}
    </div>

    <form onsubmit="confirmClaim(event, '${item._id}')">
      <div class="form-group">
        <label class="form-label">Your Full Name & Roll Number *</label>
        <input type="text" id="claimantName" class="form-control" required placeholder="e.g. Priya Nair (23CS104)" />
      </div>
      <div class="form-group">
        <label class="form-label">${isFound ? "Your Answer to Security Prompt *" : "Where can the owner collect it? *"}</label>
        <input type="text" id="claimantAnswer" class="form-control" required placeholder="Enter verification details..." />
      </div>
      <div style="background:#ecfdf5; border:1px solid #a7f3d0; padding:0.7rem; border-radius:8px; font-size:0.82rem; color:#065f46; margin-bottom:1rem;">
        <strong>Handover Contact:</strong> ${escapeHtml(item.reporterName)} (${escapeHtml(item.reporterContact)})
      </div>
      <div style="display:flex; justify-content:flex-end; gap:0.6rem;">
        <button type="button" class="btn btn-outline" onclick="closeModal('claimModal')">Cancel</button>
        <button type="submit" class="btn btn-primary">Confirm & Mark Resolved</button>
      </div>
    </form>
  `;

  document.getElementById("claimModal").classList.add("open");
}

function confirmClaim(event, id) {
  event.preventDefault();
  const claimantName = document.getElementById("claimantName").value.trim();
  const idx = items.findIndex((i) => i._id === id);
  if (idx !== -1) {
    items[idx].status = "RESOLVED";
    items[idx].resolvedBy = claimantName;
    saveItems();
    renderItems();
  }
  closeModal("claimModal");
}

function openLightbox(id) {
  const item = items.find((i) => i._id === id);
  if (!item) return;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxImg").src = item.imageUrl;
  document.getElementById("lightboxDesc").textContent = `${item.description} — Location: ${item.location} (${item.date})`;
  document.getElementById("lightboxModal").classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function resetDemoDatabase() {
  items = [...SEED_ITEMS];
  saveItems();
  renderItems();
}

function updateMongoInspector() {
  const sanitized = items.map((doc) => ({
    ...doc,
    imageUrl: doc.imageUrl.startsWith("data:image") ? doc.imageUrl.slice(0, 48) + "...[base64/svg]" : doc.imageUrl
  }));
  document.getElementById("mongoJsonPreview").textContent = JSON.stringify(sanitized, null, 2);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.getElementById("backendCodePreview").textContent = `const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus_lost_found');

const itemSchema = new mongoose.Schema({
  type: { type: String, enum: ['LOST', 'FOUND'], required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  reporterName: { type: String, required: true },
  reporterContact: { type: String, required: true },
  securityPrompt: { type: String, default: '' },
  status: { type: String, enum: ['LOST', 'FOUND', 'RESOLVED'], default: 'LOST' },
  resolvedBy: { type: String, default: null }
}, { timestamps: true });

const Item = mongoose.model('Item', itemSchema);

app.get('/api/items', async (req, res) => {
  const docs = await Item.find().sort({ createdAt: -1 });
  res.json(docs);
});

app.post('/api/items', async (req, res) => {
  const created = await Item.create(req.body);
  res.status(201).json(created);
});

app.patch('/api/items/:id/claim', async (req, res) => {
  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    { status: 'RESOLVED', resolvedBy: req.body.resolvedBy },
    { new: true }
  );
  res.json(updated);
});

app.listen(5000, () => console.log('CampusFind MERN API running on http://localhost:5000'));`;

// Initialize feed
renderItems();
