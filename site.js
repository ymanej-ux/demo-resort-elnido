// =====================================================================
// site.js: fills index.html with the business details from site.json
// and the menu/products from menu.json.
//
// To make a website for a NEW business you should NOT need to edit this
// file. Change site.json, menu.json and the images instead (see TEMPLATE.md).
// =====================================================================

// ---------- Small helpers ----------

// Read a value like "menu.title" from the settings object.
function get(settings, path) {
  return path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), settings);
}

// Only allow real web links (https://...). Blocks "javascript:" tricks in the data.
function isSafeUrl(url) {
  return typeof url === "string" && /^https:\/\//i.test(url.trim());
}

// Image paths: a local file ("images/x.webp") or a https:// link. No quotes or brackets,
// so the value can safely go inside CSS url("...").
function isSafeImage(src) {
  return typeof src === "string" && (isSafeUrl(src) || /^[\w\-./]+$/.test(src)) && !/["'()\\\s]/.test(src);
}

// Builds "Photo by NAME on SOURCE" with links, from a credit in site.json:
// { "name": "...", "profile": "https://...", "source": "Unsplash", "sourceUrl": "https://..." }
function makeCredit(credit, prefix) {
  const span = document.createElement("span");
  span.append(prefix || "Photo by ");
  span.append(isSafeUrl(credit.profile) ? makeLink(credit.name, credit.profile, "", true) : credit.name);
  if (credit.source) {
    span.append(" on ");
    span.append(isSafeUrl(credit.sourceUrl) ? makeLink(credit.source, credit.sourceUrl, "", true) : credit.source);
  }
  return span;
}

// "+63 912 345 6789" -> "+639123456789" for tel: links
function phoneForLink(phone) {
  return phone.replace(/[^\d+]/g, "");
}

function makeLink(text, href, className, newTab) {
  const a = document.createElement("a");
  a.textContent = text; // textContent: safe, never runs HTML from the data
  a.href = href;
  if (className) a.className = className;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener";
    const hint = document.createElement("span");
    hint.className = "visually-hidden";
    hint.textContent = " (opens in a new tab)";
    a.append(hint);
  }
  return a;
}

// Hide a whole section (and its menu link) when the client has no data for it.
function hideSection(id) {
  const section = document.getElementById(id);
  if (section) section.hidden = true;
}

// ---------- 1. Page head: title, description, colors, fonts ----------

function applyHead(s) {
  document.title = s.business.pageTitle || s.business.name;
  document.documentElement.lang = s.business.language || "en";

  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = s.business.metaDescription || "";

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor && s.colors.primary) themeColor.content = s.colors.primary;

  // site.json "colors" -> CSS variables (--color-primary, --color-bg ...)
  const cssNames = {
    primary: "--color-primary",
    primaryDark: "--color-primary-dark",
    accent: "--color-accent",
    background: "--color-bg",
    backgroundAlt: "--color-bg-alt",
    text: "--color-text",
    textSoft: "--color-text-soft",
  };
  for (const [key, cssName] of Object.entries(cssNames)) {
    if (s.colors[key]) document.documentElement.style.setProperty(cssName, s.colors[key]);
  }

  // Corner roundness for cards, photos and boxes, for example "4px" (sharp) or "20px" (soft)
  const radius = s.style && s.style.radius;
  if (/^\d{1,2}(px|rem)$/.test(radius || "")) document.documentElement.style.setProperty("--radius", radius);

  if (s.fonts.body) document.documentElement.style.setProperty("--font-body", s.fonts.body);
  if (s.fonts.heading) document.documentElement.style.setProperty("--font-heading", s.fonts.heading);

  if (isSafeUrl(s.fonts.googleFontsUrl)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = s.fonts.googleFontsUrl;
    document.head.append(link);
  }
}

// ---------- 2. Simple text: every element with data-site="some.path" ----------

function fillText(s) {
  document.querySelectorAll("[data-site]").forEach((el) => {
    const value = get(s, el.dataset.site);
    if (value) {
      el.textContent = value;
    } else {
      el.hidden = true; // empty in site.json -> do not show an empty box
    }
  });

  // The yellow "highlight" box (for example a combo or promo) only shows when it has text.
  if (!get(s, "menu.highlight")) document.getElementById("menu-highlight").hidden = true;
}

// ---------- 3. Buttons: call, Messenger, Google Maps ----------

function contactButtons(s, includeMaps) {
  const buttons = [];

  if (includeMaps && s.address.mapsQuery) {
    const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.address.mapsQuery);
    buttons.push(makeLink("Open in Google Maps", mapsUrl, "btn btn-primary", true));
  }
  if (s.contact.phone) {
    buttons.push(makeLink("Call " + s.contact.phone, "tel:" + phoneForLink(s.contact.phone), "btn btn-call"));
  }
  if (s.contact.messengerUsername) {
    const messengerUrl = "https://m.me/" + encodeURIComponent(s.contact.messengerUsername);
    buttons.push(makeLink("Message us on Facebook", messengerUrl, "btn btn-secondary", true));
  }
  return buttons;
}

function fillContact(s) {
  document.getElementById("hero-contact").append(...contactButtons(s, false));
  document.getElementById("find-actions").append(...contactButtons(s, true));

  const lines = document.getElementById("address-lines");
  s.address.lines.forEach((line, i) => {
    if (i > 0) lines.append(document.createElement("br"));
    lines.append(line);
  });

  const placeholderNotes = [];
  if (s.address.isPlaceholder) placeholderNotes.push("address");
  if (s.contact.phone && s.contact.phoneIsPlaceholder) placeholderNotes.push("phone number");
  const tag = document.getElementById("placeholder-tag");
  if (placeholderNotes.length) {
    tag.textContent = "Placeholder " + placeholderNotes.join(" and ") + ": not real yet.";
  } else {
    tag.hidden = true;
  }

  if (!s.address.lines.length && !s.contact.phone && !s.contact.messengerUsername) hideSection("find-us");
}

// ---------- 4. Social links (only the ones filled in) ----------

function fillSocial(s) {
  const names = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" };
  const list = document.getElementById("social-links");

  for (const [key, label] of Object.entries(names)) {
    if (isSafeUrl(s.social[key])) {
      const li = document.createElement("li");
      li.append(makeLink(label, s.social[key], "", true));
      list.append(li);
    }
  }
  if (s.contact.email) {
    const li = document.createElement("li");
    li.append(makeLink(s.contact.email, "mailto:" + s.contact.email));
    list.append(li);
  }
  if (!list.children.length) list.hidden = true;
}

// ---------- 5. Opening hours ----------

function fillHours(s) {
  const rows = s.hours.rows || [];
  if (!rows.length) return hideSection("hours");

  const tbody = document.getElementById("hours-rows");
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = row.days;
    const td = document.createElement("td");
    td.textContent = row.time;
    tr.append(th, td);
    tbody.append(tr);
  });
}

// ---------- 6. Gallery ----------

function fillGallery(s) {
  const images = s.gallery.images || [];
  if (!images.length) return hideSection("gallery");

  const list = document.getElementById("gallery-list");
  images.forEach((image) => {
    if (!isSafeImage(image.src)) return;
    const li = document.createElement("li");
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.alt || "";
    img.width = 600;
    img.height = 450;
    img.loading = "lazy";
    img.decoding = "async";
    figure.append(img);

    // Photo credit under the picture (for Unsplash / Pexels photos)
    if (image.credit && image.credit.name) {
      const caption = document.createElement("figcaption");
      caption.append(makeCredit(image.credit));
      figure.append(caption);
    }
    li.append(figure);
    list.append(li);
  });
}

// ---------- 6b. Big background photo behind the top (hero) section ----------

function fillHeroImage(s) {
  const hero = s.business.heroImage;
  if (!hero || !isSafeImage(hero.src)) return;

  const section = document.querySelector(".hero");
  section.style.setProperty("--hero-image", 'url("' + hero.src + '")');
  if (hero.position) section.style.setProperty("--hero-position", hero.position);
  section.classList.add("has-image");

  // The hero photo is decoration (no alt text), so its credit goes in the footer.
  if (hero.credit && hero.credit.name) {
    const p = document.getElementById("photo-credits");
    p.append(makeCredit(hero.credit, "Top photo by "), ". ");
    if (s.gallery.images && s.gallery.images.some((i) => i.credit)) p.append("Gallery photos are credited under each picture.");
    p.hidden = false;
  }
}

// ---------- 7. Menu / products / services from menu.json ----------

function formatPrice(price, m) {
  // toLocaleString adds the comma: 1500 -> "1,500"
  return price === 0 ? m.freeLabel || "Free" : (m.currency || "") + Number(price).toLocaleString("en-PH");
}

function createMenuItem(item, m) {
  const li = document.createElement("li");
  if (!item.available) li.classList.add("sold-out");

  const info = document.createElement("div");
  info.className = "dish";

  const name = document.createElement("span");
  name.className = "dish-name";
  name.textContent = item.name;
  info.append(name);

  if (item.description) {
    const desc = document.createElement("span");
    desc.className = "dish-desc";
    desc.textContent = item.description;
    info.append(desc);
  }

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = item.available ? formatPrice(item.price, m) : m.soldOutLabel || "Sold out";

  li.append(info, price);
  return li;
}

async function fillMenu(s) {
  const m = s.menu;
  if (!m || !m.groups || !m.groups.length) return hideSection("menu");

  // Build the boxes (columns) and the lists first, with "Loading..." inside.
  const grid = document.getElementById("menu-grid");
  const columns = {};
  const lists = [];
  m.groups.forEach((group) => {
    const col = group.column || 1;
    if (!columns[col]) {
      columns[col] = document.createElement("div");
      columns[col].className = "menu-group";
      grid.append(columns[col]);
    }
    const h3 = document.createElement("h3");
    h3.textContent = group.title;
    const ul = document.createElement("ul");
    ul.className = "menu-list";
    ul.dataset.category = group.category;
    ul.innerHTML = '<li class="menu-status">Loading…</li>';
    columns[col].append(h3, ul);
    lists.push(ul);
  });

  try {
    const response = await fetch("menu.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const items = await response.json();

    lists.forEach((list) => {
      list.replaceChildren(); // remove the "Loading..." line
      items
        .filter((item) => item.category === list.dataset.category)
        .forEach((item) => list.append(createMenuItem(item, m)));
    });
  } catch (error) {
    console.error("Could not load menu.json:", error);
    lists.forEach((list) => {
      list.innerHTML = '<li class="menu-status">Sorry, this list could not load. Please refresh the page.</li>';
    });
  }
}

// ---------- 8. Navigation and footer ----------

function fillNav(s) {
  const nav = document.getElementById("nav-list");
  const items = [
    { id: "menu", label: get(s, "menu.navLabel") || "Menu" },
    { id: "hours", label: get(s, "hours.navLabel") || "Hours" },
    { id: "find-us", label: get(s, "address.navLabel") || "Find us" },
  ];
  items.forEach((item) => {
    const section = document.getElementById(item.id);
    if (!section || section.hidden) return; // no link to a hidden section
    const li = document.createElement("li");
    li.append(makeLink(item.label, "#" + item.id));
    nav.append(li);
  });

  // Skip link goes to the first visible section
  const first = items.find((item) => !document.getElementById(item.id).hidden);
  const skip = document.querySelector(".skip-link");
  if (first) skip.href = "#" + first.id;
}

function fillFooter(s) {
  const parts = ["© " + new Date().getFullYear() + " " + s.business.name];
  if (s.business.location) parts.push(s.business.location);
  document.getElementById("footer-copy").textContent = parts.join(" · ");
}

// ---------- Start ----------

async function buildSite() {
  try {
    const response = await fetch("site.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const s = await response.json();

    applyHead(s);
    fillText(s);
    fillContact(s);
    fillSocial(s);
    fillHours(s);
    fillGallery(s);
    fillHeroImage(s);
    fillFooter(s);
    const menuDone = fillMenu(s); // menu loads its own file; nav can be built meanwhile
    fillNav(s);
    await menuDone;
  } catch (error) {
    console.error("Could not load site.json:", error);
    document.getElementById("load-error").hidden = false;
  } finally {
    document.documentElement.classList.remove("is-loading"); // show the page
  }
}

buildSite();
