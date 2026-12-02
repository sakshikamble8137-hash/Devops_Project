<p align="center">
  <img src="https://www.gokulmilk.coop/uploads/slider_images/1731394089.jpg" alt="Gokul Milk banner from gokulmilk.coop (cover image)" width="100%">
</p>

# Gokul Connect: Smart Dairy Management System

A front-end demo website inspired by **Gokul Milk** (Kolhapur Zilla Sahakari Dudh Utpadak Sangh Ltd.), Kolhapur, Maharashtra.
It connects **milk farmers, collection centres, veterinary services, customers and the dairy administrator** on one platform.

Built with plain **HTML, CSS and JavaScript**. There is no framework, no build step and no server.

> **Note:** this is a student project and is **not affiliated with Gokul**. All farmers, milk records and orders are **sample data** stored in your browser (`localStorage`). Prices and milk rates are sample values, not Gokul's official rates.

---

## Gokul in pictures

Real images from the official Gokul website ([gokulmilk.coop](https://www.gokulmilk.coop/)):

<table>
  <tr>
    <td align="center"><img src="https://www.gokulmilk.coop/uploads/about_images/1684928891.jpg" alt="Gokul About Us image from gokulmilk.coop" width="260"><br><sub>About Us section</sub></td>
    <td align="center"><img src="https://www.gokulmilk.coop/uploads/slider_images/1731393987.jpg" alt="Gokul Milk banner from gokulmilk.coop" width="260"><br><sub>Gokul Milk banner</sub></td>
    <td align="center"><img src="https://www.gokulmilk.coop/uploads/slider_images/1682593970.jpg" alt="Gokul Milk banner from gokulmilk.coop" width="260"><br><sub>Gokul Milk banner</sub></td>
  </tr>
</table>

> These images belong to Kolhapur Zilla Sahakari Dudh Utpadak Sangh Ltd. and load from their website. If an image does not show, the website may be blocking it or you may be offline.

---

## Table of contents

1. [Gokul in pictures](#gokul-in-pictures)
2. [Features](#features)
2. [Project structure](#project-structure)
3. [How to run](#how-to-run)
4. [Demo logins](#demo-logins)
5. [Diagrams](#diagrams)
6. [Code review of the three files](#code-review-of-the-three-files)
7. [Milk payment formula](#milk-payment-formula)
8. [Products and real Gokul packing images](#products-and-real-gokul-packing-images)
9. [Known limitations](#known-limitations)
10. [Future improvements](#future-improvements)
11. [Credits](#credits)

---

## Features

| Module | What it does |
|---|---|
| **Home** | Animated milk bottle, live counters (farmers, litres, villages, ₹ paid), "how it works" cards, English / मराठी toggle |
| **Products** | Catalogue of Gokul products with packing photos, cart, order placement, order list |
| **Farmer Portal** | Register / login, monthly income, pending payment, average FAT, 14-delivery bar chart, full history |
| **Collection Centre** | Record a milk delivery (litres, FAT, SNF, milk type, date). The payment is calculated automatically |
| **Veterinary** | Request vaccination, illness, pregnancy check-up, AI or emergency visit; see request list |
| **Admin Dashboard** | Totals, milk per day chart, village-wise chart, cow vs buffalo chart, farmers table, mark payments paid, reset demo data |

---

## Project structure

```
Devops_Project/
├── index.html    # Page structure: header, 6 sections, footer
├── style.css     # Design system, layout, animations, responsive rules
├── cover.svg     # Optional drawn cover (not used now; the README cover loads from the internet)
├── script.js     # All logic: data, routing, calculations, charts, images
└── README.md     # This file
```

| File | Lines | Role |
|---|---|---|
| `index.html` | ~103 | Structure (what is on the page) |
| `style.css` | ~73 | Presentation (how it looks and moves) |
| `script.js` | ~128 | Behaviour (what it does) |

---

## How to run

**Option 1: open it locally**
1. Download or clone the repo.
2. Keep `index.html`, `style.css` and `script.js` in the **same folder**.
3. Double-click `index.html`.

```bash
git clone https://github.com/sakshikamble8137-hash/Devops_Project.git
cd Devops_Project
```

**Option 2: GitHub Pages (free hosting)**
1. Repo → **Settings** → **Pages**.
2. Branch: `main`, folder: `/ (root)` → **Save**.
3. Open `https://sakshikamble8137-hash.github.io/Devops_Project/`.

Use an internet connection to see the real Gokul packing photos. Without it, drawn pictures are shown instead.

---

## Demo logins

| Portal | ID / Username | Password |
|---|---|---|
| Farmer | `F101` (also `F102` to `F108`) | `1234` |
| Admin | `admin` | `admin` |

New farmers can register themselves. They get the next ID (for example `F109`).

---

## Diagrams

> **How this system works:** there is **no backend server, no real-time database and no internet API of our own**. The whole website runs **inside the user's web browser**. All data is saved in the browser's **localStorage**, so it stays on that one device.

### 1. Architecture (browser-only)

```mermaid
flowchart TB
    subgraph PC["User's device"]
        subgraph BR["Web browser"]
            HTML["index.html<br/>page structure"]
            CSS["style.css<br/>design and animation"]
            JS["script.js<br/>all logic and calculations"]
            LS[("localStorage<br/>keys: gokul, gphotos")]
        end
    end
    HTML --> JS
    CSS --> HTML
    JS <-->|"read and write<br/>(same browser only)"| LS
    GK["gokulmilk.coop<br/>packing photos"] -.->|"images only (read)"| BR
    WK["Wikipedia<br/>fallback photos"] -.->|"images only (read)"| BR
    NO["No backend server<br/>No real-time database<br/>No online payment"]:::none
    classDef none fill:#fadcd9,stroke:#c8453b,color:#10223f
```

### 2. Who uses which page (all inside one browser)

```mermaid
flowchart LR
    subgraph B["Browser running Gokul Connect"]
        P["Products and Cart"]
        FP["Farmer Portal"]
        CC["Collection Centre"]
        VT["Veterinary"]
        AD["Admin Dashboard"]
        ST[("localStorage")]
    end
    CU["Customer"] --> P
    FA["Farmer"] --> FP
    FA --> VT
    CE["Collection centre staff"] --> CC
    AM["Administrator"] --> AD
    P <--> ST
    FP <--> ST
    CC <--> ST
    VT <--> ST
    AD <--> ST
```

### 3. Page navigation (hash router)

```mermaid
flowchart TD
    URL["URL hash: #home, #products, #farmer, #society, #vet, #admin"] --> R{"route() in script.js"}
    R -->|"#home"| H["Home section"]
    R -->|"#products"| PR["Products section"]
    R -->|"#farmer"| FA["Farmer section"]
    R -->|"#society"| SO["Collection section"]
    R -->|"#vet"| VE["Veterinary section"]
    R -->|"#admin"| AM["Admin section"]
    R --> IM["imgs(): load pictures"]
```

### 4. Milk collection to payment flow (no server involved)

```mermaid
sequenceDiagram
    participant Centre as Collection Centre page
    participant JS as script.js (in browser)
    participant LS as localStorage (in browser)
    participant Farmer as Farmer Portal page
    Centre->>JS: Submit form (farmer, type, litres, FAT, SNF, date)
    JS->>JS: calc(): rate per litre x litres
    JS->>LS: Save entry with paid = false
    JS-->>Centre: Toast shows the amount
    Farmer->>LS: Login and open dashboard
    LS-->>Farmer: History, income, pending amount, chart
    Note over LS: Admin clicks Mark all as paid
    LS-->>Farmer: Status changes to Paid (on refresh or next visit)
    Note over Centre,Farmer: Works on one device only. Another phone or PC cannot see this data.
```

### 5. Product image loading (fallback chain)

```mermaid
flowchart TD
    A["Product card is drawn"] --> B["Show built-in SVG picture"]
    B --> C{"Gokul packing photo link in PHOTOS?"}
    C -->|"loads"| D["Show real Gokul packing photo"]
    C -->|"fails or offline"| E{"Wikipedia photo available?"}
    E -->|"loads"| F["Show Wikipedia photo"]
    E -->|"fails"| G["Keep SVG picture"]
```

### 6. What is stored in the browser (localStorage)

```mermaid
erDiagram
    LOCALSTORAGE ||--|| GOKUL_KEY : "key gokul (JSON)"
    LOCALSTORAGE ||--o| GPHOTOS_KEY : "key gphotos (JSON)"
    GOKUL_KEY ||--o{ FARMER : farmers
    GOKUL_KEY ||--o{ ENTRY : entries
    GOKUL_KEY ||--o{ ORDER : orders
    GOKUL_KEY ||--o{ VET_REQUEST : vets
    GOKUL_KEY {
        array cart
        string fs "logged-in farmer ID"
        boolean admin "admin logged in"
    }
    GPHOTOS_KEY {
        string wikipedia_photo_links "cache"
    }
    FARMER ||--o{ ENTRY : delivers
    FARMER ||--o{ VET_REQUEST : makes
    FARMER {
        string id
        string name
        string village
        string mobile
        string pw
    }
    ENTRY {
        string fid
        string date
        string type
        number qty
        number fat
        number snf
        number amt
        boolean paid
    }
    VET_REQUEST {
        string id
        string svc
        string an
        string dt
        string st
    }
    ORDER {
        string id
        string date
        string items
        number tot
        string st
    }
```

### What this project does NOT have (by design)

| Not included | What happens instead |
|---|---|
| Backend server (Node, PHP, etc.) | `script.js` does all the work inside the browser |
| Real-time or cloud database | Data is saved in the browser's `localStorage` |
| Sharing data between devices | Each browser has its own separate data |
| Real login security | Passwords and the admin check are kept in the browser (demo only) |
| Online payments | Payment status is just a Paid / Pending label |

---

## Code review of the three files

### `index.html`: structure

- One page with **six `<section>` blocks**: `home`, `products`, `farmer`, `society`, `vet`, `admin`.
- Only one section is visible at a time. The JavaScript router switches them using the URL hash.
- The page links `style.css` in the head and loads `script.js` at the end of the body.
- Forms use `required`, `min`, `max` and `pattern` attributes (for example a 10-digit mobile number).
- Navigation items carry `data-i` attributes, which is how the English / मराठी toggle finds text to translate.
- Product and home images start as `<img data-q="...">` placeholders. JavaScript swaps them for pictures.

**Good:** clear semantic sections, one file per concern, accessible labels on form fields.
**Could improve:** the Admin and Farmer dashboards are built as strings in JavaScript, so their markup is not visible in the HTML.

### `style.css`: design and animation

- **Colour tokens** are in `:root`: `--blue #0b3c8c`, `--sky #dcebfb`, `--milk #f7fafd`, `--green #2e7d4f`, `--amber #f2b134`, `--red #c8453b`, `--ink #10223f`, `--line #cfdcec`. Changing a colour in one place restyles the whole site.
- **Layout:** CSS Grid for the hero, cards and dashboards; Flexbox for the header and button rows.
- **Animations:**
  - The milk bottle fills and its wave moves (`fill`, `wave`).
  - Sections fade in when you switch pages (`in`).
  - Bar charts grow when they appear.
  - Pictures pop in (`pop`).
- **Accessibility:** a visible `:focus-visible` outline, and `prefers-reduced-motion` switches animations off.
- **Responsive:** a media query at 760px stacks the hero into one column; tables sit in horizontally scrolling wrappers so they never break the page on phones.
- **Product images:** product packets use `object-fit: contain` on white so the whole pack is visible.

**Good:** consistent design tokens, reduced-motion support, mobile-friendly tables.
**Could improve:** add a dark theme and a larger phone breakpoint for the header menu.

### `script.js`: logic

| Area | Key items | Purpose |
|---|---|---|
| Config | `RATE`, `PRODUCTS`, `PHOTOS`, `WIKI`, `T` | Rates, products, image links, translations |
| Storage | `load()`, `save()`, `seed()` | Saves data in `localStorage` (falls back to memory if blocked) and creates 8 sample farmers with 30 days of milk records |
| Calculation | `calc()` | Rate per litre = FAT × a + SNF × b; amount = rate × litres |
| Router | `route()` | Shows the section named in the URL hash and runs that page's code |
| Home | `home()`, `count()` | Animated counters |
| Products | `products()`, `add()`, `openCart()`, `orders()` | Catalogue, cart, orders |
| Farmer | `farmer()` | Login state, dashboard, history |
| Collection | `society()`, `rate()`, `last()` | Entry form with live payment preview |
| Veterinary | `vets()` | Requests list |
| Admin | `admin()`, `payAll()` | Totals, charts, table, payment actions |
| Charts | `bars()`, `hbars()` | Pure CSS/JS bar charts with no library |
| Images | `ART`, `MAP`, `imgs()`, `photo()`, `wikiPhoto()` | Drawn pictures plus real photos with fallbacks |
| Safety | `esc()` | Escapes user text before putting it in the page |

**Good:**
- No libraries, so the code is easy to learn from.
- User-typed text goes through `esc()`, which prevents HTML injection.
- Storage calls are wrapped in `try/catch`, so the site still works if `localStorage` is blocked.
- Graceful image fallbacks mean no broken pictures.

**Known weaknesses (honest review):**
- **Passwords are stored in plain text** in the browser. This is acceptable for a demo only. A real system needs a backend and hashed passwords.
- **Admin login (`admin` / `admin`) is checked in the browser**, so it gives no real security.
- **The cart checkout uses `prompt()`** for the address. A proper form would be nicer.
- **All data lives in one browser.** Clearing browser data erases it, and other devices cannot see it.

---

## Milk payment formula

```
Rate per litre = (FAT % × a) + (SNF % × b)
Payment        = Rate per litre × Litres
```

| Milk type | a (per FAT) | b (per SNF) |
|---|---|---|
| Buffalo | ₹6.0 | ₹2.8 |
| Cow | ₹5.0 | ₹1.8 |

**Worked example:** 15 L buffalo milk, FAT 7.0, SNF 9.2

```
Rate   = (7.0 × 6.0) + (9.2 × 2.8) = 42.00 + 25.76 = ₹67.76 per litre
Amount = 67.76 × 15                                  = ₹1,016.40
```

These are sample rates made up for the project. Change them in the `RATE` line at the top of `script.js`.

---

## Products and real Gokul packing images

The Products page shows the real packing photos of Gokul products, loaded from the official product pages at [gokulmilk.coop](https://www.gokulmilk.coop/products). Prices in the demo are **sample prices**.

| Product | Packing photo | Pack type (from Gokul's product page) |
|---|---|---|
| **Gokul Cow Milk Satvik** | <img src="https://www.gokulmilk.coop/uploads/products/1741761418_1670588606.jpg" alt="Gokul Cow Milk Satvik packing" width="140"> | 500 ml poly pack |
| **Gokul Cow Ghee** | <img src="https://www.gokulmilk.coop/uploads/products/1731329588_484007652.jpg" alt="Gokul Cow Ghee packing" width="140"> | 1 L, 500 ml poly pack; 1 L, 500 ml, 200 ml jar |
| **Gokul Dahi** | <img src="https://www.gokulmilk.coop/uploads/products/1731325410_1384825366.jpg" alt="Gokul Dahi packing" width="140"> | 400 / 200 / 80 ml cup; 1 kg, 500 g, 200 g poly pack |
| **Gokul Malai Paneer** | <img src="https://www.gokulmilk.coop/uploads/products/1731327912_1758849468.jpg" alt="Gokul Malai Paneer packing" width="140"> | 500 g, 200 g, 100 g poly pack |
| **Gokul Lassi** | <img src="https://www.gokulmilk.coop/uploads/products/1774612593_1014754585.jpeg" alt="Gokul Lassi packing" width="140"> | 200 ml poly pack |
| **Gokul Table Butter** | <img src="https://www.gokulmilk.coop/uploads/products/1731328810_295714873.jpg" alt="Gokul Table Butter packing" width="140"> | 500 g, 200 g, 100 g carton |
| **Gokul Shrikhand Mango** | <img src="https://www.gokulmilk.coop/uploads/products/1731331327_1043315788.jpg" alt="Gokul Shrikhand Mango packing" width="140"> | 500 g, 250 g poly pack; 500 g, 200 g, 100 g cup |

### Changing a product photo

Open `script.js`, find `const PHOTOS={` and replace the link for any product. If a link fails to load, the site shows a Wikipedia photo, and then a drawn picture, so a card is never blank.

> **Image rights:** the packing images and the Gokul name belong to Kolhapur Zilla Sahakari Dudh Utpadak Sangh Ltd. They are shown here for a non-commercial college demo. Get permission or use your own photos before publishing the site for any other purpose.

---

## Known limitations

- Demo only: no real database, payment system or login security.
- Data is saved per browser and per device.
- Product photos need internet and depend on gokulmilk.coop allowing them to be shown on other sites.
- Only the home page and menu are translated into Marathi.
- Prices and milk rates are sample values.

---

## Future improvements

- [ ] Backend with **Node.js + Express + MongoDB** (or PHP + MySQL), with real user accounts
- [ ] Hashed passwords and JWT login
- [ ] Complete Marathi translation for every page
- [ ] SMS or WhatsApp alerts for payments
- [ ] Charts with Chart.js and PDF bills for farmers
- [ ] Real checkout form and payment gateway for the shop
- [ ] Dark mode
- [ ] Deploy the backend and connect it to this front end (CI/CD pipeline for the DevOps project)

---

## Credits

- Inspired by **Gokul Milk**: https://www.gokulmilk.coop/
- Product names and packing images: © Kolhapur Zilla Sahakari Dudh Utpadak Sangh Ltd.
- Built by **sakshikamble8137-hash** as a college project.
