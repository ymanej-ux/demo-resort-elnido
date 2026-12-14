# Small Business Website Template

Usa ka website template para sa gagmay nga negosyo: carinderia, bakery, barbershop, salon,
sari-sari store, laundry shop, ug uban pa. **Ang ChaCha Carinderia ang pananglitan.**

> 🎯 **Tumong:** makahimo og demo site para sa bag-ong client sulod sa **15 ka minutos**.
> Ipakita kini nila sa samang adlaw nga nagkita mo.

---

## 📁 Unsa ang naa sa template

| File | Kinsa ang mag-usab | Unsa ang sulod |
|---|---|---|
| `site.json` | ✏️ **IKAW, sa matag client** | Ngalan, kolor, font, phone, address, oras, social links, ug mga label |
| `menu.json` | ✏️ **IKAW o ang client** | Mga produkto, serbisyo, o pagkaon ug ang ilang presyo |
| `images/` | ✏️ **IKAW** | Mga hulagway para sa gallery |
| `index.html` | 🔒 Ayaw usba | Ang "hulmahan" (layout). Walay detalye sa negosyo |
| `style.css` | 🔒 Ayaw usba | Ang design. Ang kolor ug font kay gikan sa `site.json` |
| `site.js` | 🔒 Ayaw usba | Ang "makina" nga mobasa sa JSON ug mopuno sa page |

**Ang balaod:** para sa bag-ong client, **ang `site.json`, `menu.json`, ug `images/` ra ang usbon**.

---

## ⏱️ Bag-ong website sa 15 ka minutos

### ✅ Minuto 0–2: Kopyaha ang template
```powershell
robocopy C:\Users\Yman\carinderia C:\Users\Yman\kuya-bens-barbershop /E /XD .git .claude
```
*(Ang `robocopy` mokopya sa tibuok folder ngadto sa bag-ong ngalan. Ang `/E` kay apil ang mga subfolder sama sa `images`. Ang `/XD .git .claude` kay **dili apilon** ang git history ug ang settings sa ChaCha. Ang robocopy kay mo-report og "exit code 1" kung malampuson, nga **normal** ra.)*

⚠️ Ayaw gamita ang `Copy-Item -Exclude .git`, kay sa Windows PowerShell 5.1 **makopya gihapon** ang `.git` folder.

### ✅ Minuto 2–8: Usba ang `site.json`
Ablihi ang `site.json` ug usba ang matag bahin:

| Bahin | Unsa ang ibutang | Pananglitan |
|---|---|---|
| `business.name` | Tibuok ngalan sa negosyo | `"Kuya Ben's Barbershop"` |
| `business.shortName` | Mubo nga ngalan para sa header | `"Kuya Ben's"` |
| `business.kicker` | Gamay nga text sa ibabaw sa ngalan | `"Tagbilaran City · Walk-ins welcome"` |
| `business.heroText` | 1–2 ka sentence bahin sa negosyo | `"Clean cuts, sharp fades…"` |
| `business.pageTitle` | Title sa browser tab ug Google (≤ 60 letra) | `"Kuya Ben's Barbershop \| Haircuts in Tagbilaran"` |
| `business.metaDescription` | Description sa Google (≤ 155 letra) | |
| `business.location` | Lungsod, para sa footer | `"Tagbilaran City, Bohol"` |
| `contact.phone` | Numero (makita ug ma-tap para motawag) | `"+63 912 345 6789"` |
| `contact.messengerUsername` | Username sa Facebook Page, **dili** ang tibuok link | `"kuyabensbarbershop"` |
| `address.lines` | Matag linya sa address | `["45 Rizal Ave", "Tagbilaran City"]` |
| `address.mapsQuery` | Unsa ang i-search sa Google Maps | `"Kuya Ben's Barbershop Tagbilaran"` |
| `hours.rows` | Mga adlaw ug oras | `{ "days": "Monday", "time": "Closed" }` |
| `social` | Tibuok link nga nagsugod sa `https://` | `"https://www.instagram.com/…"` |
| `colors` | 7 ka kolor (tan-awa ang ubos) | |
| `menu.groups` | Mga grupo sa listahan (tan-awa ang ubos) | |

**Mga tip:**
- 🔸 **Wala kini sa client?** Ibutang lang ang `""` (blangko) o `[]` (blangko nga listahan). **Awtomatikong matago** ang maong bahin. Pananglitan, kung walay hulagway, `"images": []` → mawala ang Gallery section.
- 🔸 **Placeholder pa?** Ibutang ang `"isPlaceholder": true` (address) o `"phoneIsPlaceholder": true`. Mogawas ang dalag nga pahinumdom nga "Placeholder… not real yet" aron dili malimbongan ang bisita.
- 🔸 **Ang mga label** (`navLabel`, `title`, `soldOutLabel`…) kay pwede nimo ilisan. Para sa barbershop: `"Services"` imbes `"Menu"`, ug `"Not available today"` imbes `"Ubos na"`.

### ✅ Minuto 8–12: Usba ang `menu.json`
Matag item:
```json
{ "name": "Skin Fade", "description": "Clean fade with scissors on top.", "price": 180, "category": "cuts", "available": true }
```
- **`category`** kinahanglan **parehas gyud** sa usa ka `category` sa `menu.groups` sa `site.json`.
- **`price: 0`** → mogawas ang `freeLabel` (pananglitan "Libre!" o "Free").
- **`available: false`** → mogawas nga naay linya (strikethrough) ug ang `soldOutLabel`.
- **`description`** kay opsyonal.

Sa `site.json`, ang `menu.groups` mao ang mga **kahon**:
```json
"groups": [
  { "title": "Haircuts", "category": "cuts",   "column": 1 },
  { "title": "Extras",   "category": "extras", "column": 2 }
]
```
`"column": 1` = wala nga kahon, `"column": 2` = tuo nga kahon. Ang duha ka grupo nga parehas og `column` kay magtapad sa usa ka kahon.

### ✅ Minuto 12–14: Mga hulagway
1. Ibutang ang mga hulagway sa `images/`, ug **papasa ang mga daan** (adobo.svg ug uban pa).
2. Ang pinakamaayo: **WebP**, mga **600 × 450** pixels (4:3), ubos sa **100 KB** matag usa.
3. Sa `site.json` → `gallery.images`, ilisan ang `src` ug isulat ang **alt text** (unsa ang makita sa hulagway):
   ```json
   { "src": "images/skin-fade.webp", "alt": "Customer with a fresh skin fade haircut" }
   ```

### ✅ Minuto 14–15: Tan-awa ug sulayi
```powershell
python -m http.server 8000
```
*(Mosugod og gamay nga local server. Ablihi ang **http://localhost:8000** sa browser. **Dili** mogana kung i-double-click lang ang `index.html`, kay ang browser mobabag sa `fetch()` sa JSON gikan sa `file://`.)*

Susiha:
- [ ] Sakto ang ngalan, phone, address, ug oras
- [ ] Mogana ang **Call**, **Messenger**, ug **Google Maps** buttons
- [ ] Sakto ang mga presyo
- [ ] I-press ang `F12` → **Console**: kinahanglan **walay pula** nga error
- [ ] Sulayi sa **phone size** (`F12` → 📱 icon)

🎉 **Andam na ipakita sa client!**

---

## 🎨 Pagpili og kolor

| Key | Gamit | Tip |
|---|---|---|
| `primary` | Header, buttons, presyo | Ang **pangunang kolor** sa brand (gikan sa logo) |
| `primaryDark` | Mga heading, hero | Mas **itom** nga bersyon sa primary |
| `accent` | Highlight box, hero button, focus outline | **Kontra** nga kolor (dalag, orange) |
| `background` | Background sa page | Hapit **puti** |
| `backgroundAlt` | Kada ikaduhang section | Gamay nga mas **itom** kaysa background |
| `text` | Normal nga text | Hapit **itom** |
| `textSoft` | Gagmay nga description | **Abuhon** |

Ang uban pang kolor (mga linya, anino, gradient) kay **awtomatikong gisagol** gikan niini nga pito gamit ang `color-mix()` sa CSS.

⚠️ **Contrast (WCAG):** human mopili og kolor, susiha ang **puti nga text sa `primary`** ug ang **`text` sa `background`** gamit ang **https://webaim.org/resources/contrastchecker/**. Kinahanglan **4.5:1** o labaw pa. Kung dili, pilia ang mas itom nga `primary`.

**Paspas nga paagi:** kuhaa ang kolor gikan sa **logo** sa client gamit ang eyedropper (pananglitan sa https://imagecolorpicker.com/).

## 🔤 Pagpili og font

```json
"fonts": {
  "body": "\"Inter\", system-ui, sans-serif",
  "heading": "\"Oswald\", Impact, sans-serif",
  "googleFontsUrl": "https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Oswald:wght@600&display=swap"
}
```
1. Pilia ang font sa **https://fonts.google.com** → **Get font** → **Get embed code** → kopyaha ang link nga `https://fonts.googleapis.com/css2?...`
2. Ibutang kini sa `googleFontsUrl`.
3. Ibutang ang ngalan sa font sa `body` o `heading`, nga naay backup font sa katapusan (`system-ui, sans-serif`).
4. **Ayaw sobra sa 2 ka font**, kay mohinay ang site.

Kung `"googleFontsUrl": ""`, gamiton ang font sa device (paspas, ug walay download).

## 🖼️ Hero photo, photo credits, ug kalingin sa suok

**Dako nga photo sa ibabaw (hero):** idugang sa `business`:
```json
"heroImage": {
  "src": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=70",
  "position": "center 60%",
  "credit": { "name": "Guilherme Petri", "profile": "https://unsplash.com/@guipetri", "source": "Unsplash", "sourceUrl": "https://unsplash.com/photos/PtOfbGkU3uI" }
}
```
- `src`: local file (`images/hero.webp`) o `https://` link
- `position`: unsa nga bahin sa photo ang makita (`center`, `center 30%` = mas taas, `center 70%` = mas ubos)
- Awtomatikong butangan og **itom nga layer** sa brand color aron **mabasa** ang puti nga text
- Ang **credit** sa hero kay mogawas sa **footer**

**Credit sa gallery photos:** idugang ang `"credit": { ... }` sa matag image. Mogawas ang *"Photo by NAME on Unsplash"* sa ubos sa hulagway.

**Kalingin sa mga suok:** `"style": { "radius": "4px" }`
| Value | Dating | Para sa |
|---|---|---|
| `4px` | Hait, elegante | Salon, law office, boutique |
| `12px` | Balanse (default) | Kadaghanan |
| `16px`–`20px` | Humok, relaxed, friendly | Resort, school, café |

---

## ✨ Animations ug photo slider (opsyonal)

```json
"style": { "radius": "20px", "animations": true },
"gallery": { "title": "...", "layout": "slider", "images": [ ... ] }
```
- `"animations": true` → ang mga section hinay nga mo-**fade in** samtang mo-scroll, ug ang mga button ug card mo-**alsa og gamay** kung i-hover.
- `"layout": "slider"` → ang gallery mahimong **slider**: usa ka photo matag higayon, nga naay ‹ › buttons, mga tuldok, ug pwede i-swipe sa phone. **Walay autoplay.**
- Kung tangtangon kining duha, mobalik sa yano nga page.
- Kung naka-on ang **"Reduce motion"** sa phone o computer sa bisita, **walay molihok**. Kini para sa mga tawo nga malipong sa animation.
- Para sa slider, gamita ang mas dako nga photos (`w=1200&h=800`), kay puno ang gilapdon niini.

**Autoplay (opsyonal):** `"gallery": { "layout": "slider", "autoplay": 6, ... }` = mobalhin ang photo matag **6 segundos**.
- Kanunay naay **⏸ Pause / ▶ Play** button (WCAG 2.2.2).
- Mohunong kung naa ang **mouse** sa photo, kung naa ang **keyboard** sa slider, kung **dili makita** ang slider sa screen, o kung naa sa **laing tab** ang bisita.
- **Mohunong sa hingpit** kung ang bisita mismo ang mo-click sa ‹ ›, mga tuldok, o mo-swipe.
- Naka-on ang **"Reduce motion"**? **Dili kini mosugod** sa kaugalingon, apan pwede i-press ang ▶.
- Labing menos **4** segundos (ubos niana, dili ma-on), aron mabasa pa ang caption.
- 💡 Kasagaran, **mas maayo nga walay autoplay**. Gamita lang kung ang client mismo ang mangayo.

---

## 📜 Libre nga photos: mga balaod

**Unsplash** (unsplash.com) ug **Pexels** (pexels.com): libre, apan **naay balaod**.

| ✅ Pwede | ❌ Dili pwede |
|---|---|
| Gamiton sa website, Facebook, flyer, ug ads, **bisan pang-negosyo** | **Ibaligya** ang photo nga wala giusab (poster, print, sticker, t-shirt nga photo ra ang sulod) |
| **Usbon** (i-crop, i-filter, butangan og text) | Ibutang sa **laing stock photo site** o maghimo og **kakompetensya** nga app |
| Walay bayad, **walay pangayo og permiso** | Ipakita nga ang **tawo sa photo** nag-**endorse** sa imong negosyo, o gamiton sila sa **dili maayo** nga paagi |
| **Credit:** dili obligado, apan **maayo kaayo** ug gipasalamatan | Gamiton isip **logo** o **trademark** |

⚠️ **Mga lit-ag nga angay likayan:**
1. **Unsplash+** (naay ✚ o "Unsplash+" nga marka, gikan sa `plus.unsplash.com`) kay **BAYARAN**. Sa search, idugang ang `?license=free` sa URL. Sa photo page, pangitaa ang **"Free to use under the Unsplash License"**.
2. **Photos gikan sa brand o tinuod nga negosyo** (pananglitan account sa usa ka resort o kompanya): **ayaw gamita** alang sa laing negosyo.
3. **Tinuod nga lugar ≠ imong negosyo.** Ang photo sa El Nido lagoon kay **dili** photo sa imong resort. Para sa **tinuod nga client**, gamita ang **ilang kaugalingong photos**. Kung dili, **sayop nga advertising** kini.
4. **Mga tawo sa photo:** ang model release dili garantiya. Ayaw gamita ang nawong sa tawo para sa **sensitibo** nga topic (sakit, utang, politika).
5. **Google Images ≠ libre!** Kadaghanan naay copyright. Unsplash ug Pexels ra (o ang client mismo) ang gigikanan.

💡 Ang licenses kay **mausab sa panahon**. Basaha ang opisyal: **https://unsplash.com/license** ug **https://www.pexels.com/license/**

---

## ⚠️ Kasagarang sayop

| Sayop | Unsa ang mahitabo | Ayo |
|---|---|---|
| Kulang og `,` o sobra nga `,` sa katapusan sa JSON | **Blangko** ang page ug naay mensahe nga "could not load" | Kopyaha ang JSON sa **https://jsonlint.com** aron makita ang sayop nga linya |
| `"` sa sulod sa text | Maguba ang JSON | Isulat nga `\"` (pananglitan `"Kuya \"Ben\""`) |
| Gi-double-click ang `index.html` | Blangko ang page | Gamita ang `python -m http.server` |
| Sayop ang `category` sa `menu.json` | Wala mogawas ang item | Parehas gyud kinahanglan sa `menu.groups` |
| Social link nga walay `https://` | Wala mogawas ang link | Isulat ang **tibuok** link (`https://…`). Tinuyo kini, para sa seguridad |
| Tibuok link sa `messengerUsername` | Sayop nga Messenger link | **Username ra**: `"kuyabens"`, dili `"https://m.me/kuyabens"` |

---

## 🔒 Seguridad (nganong luwas kini)
- Ang tanang text gikan sa JSON kay gibutang gamit ang **`textContent`**, busa **dili mogana ang HTML o script** nga nasulat sa JSON. Ang `<b>Hi</b>` kay mogawas lang nga text.
- Ang mga link kay **`https://` ra** ang madawat, busa ang peligroso nga link sama sa `javascript:` kay **dili mogawas**.

---

## 📤 I-publish (libre)
1. `git init` → `git add .` → `git commit`
2. Maghimo og bag-ong repository sa GitHub ug i-`git push`
3. **Settings** → **Pages** → Branch: `main` / `(root)` → **Save**
4. Human sa ~1 minuto: `https://USERNAME.github.io/REPO-NAME/` 🎉

*(Tan-awa ang Lesson 20 para sa detalye ug Lesson 21 para sa custom domain.)*

---

## 📝 Limitasyon nga angay mahibaloan
- **Facebook ug Messenger previews:** ang Facebook **dili modagan og JavaScript**, busa dili nila makita ang title nga gikan sa `site.json`. Para sa nindot nga preview card, **isulat usab sa kamot** ang `<title>`, `<meta name="description">`, ug mga `og:` tags sa `<head>` sa `index.html` (sama sa gibuhat nato sa portfolio, Lesson 19). Ang **Google** kay modagan og JavaScript, busa OK ra.
- **Walay JavaScript** → walay sulod ang page. Gamay ra kaayo ang tawo nga nag-off sa JavaScript, ug naay mensahe nga mogawas para kanila.
