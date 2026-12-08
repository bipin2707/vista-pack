# VISTA PACK — Corporate Website

A premium, responsive B2B corporate website for VISTA PACK, a packaging solutions and corrugated boxes manufacturer based in Bommasandra Industrial Area, Bengaluru, Karnataka.

---

## Prerequisites

Before running this project, install:

1. **Node.js** (v20 LTS recommended) — https://nodejs.org/en/download
2. **Angular CLI** — after installing Node, run:
   ```
   npm install -g @angular/cli
   ```

---

## Getting Started

```bash
# 1. Navigate to the project folder
cd D:\vista\vista-pack

# 2. Install dependencies
npm install

# 3. Start the development server
ng serve

# 4. Open in browser
# http://localhost:4200
```

---

## Project Structure

```
src/
├── app/
│   ├── app.component.ts          # Root component
│   ├── app.config.ts             # App providers (router, http)
│   ├── app.routes.ts             # All routes
│   ├── components/               # Shared reusable components
│   │   ├── header/
│   │   ├── footer/
│   │   ├── hero/
│   │   ├── product-card/
│   │   ├── section-heading/
│   │   ├── cta/
│   │   ├── enquiry-form/
│   │   └── whatsapp-button/
│   ├── pages/                    # Route-level page components
│   │   ├── home/
│   │   ├── about/
│   │   ├── products/
│   │   │   ├── ld-covers-pouches/
│   │   │   ├── plain-ld-covers/
│   │   │   ├── barcode-labels/
│   │   │   └── corrugated-boxes/
│   │   ├── industries/
│   │   ├── quality/
│   │   ├── gallery/
│   │   ├── contact/
│   │   └── not-found/
│   └── services/
│       ├── product.service.ts    # Loads products from JSON
│       └── company.service.ts    # Loads company data from JSON
├── assets/
│   └── data/
│       ├── products.json         # Product catalogue data
│       └── company.json          # Company, contact, industries data
└── styles/
    └── global.scss               # Design system (colours, typography, utilities)
```

---

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About Us |
| `/products` | Products |
| `/products/ld-covers-pouches` | LD Covers & Pouches |
| `/products/plain-ld-covers` | Plain LD Covers |
| `/products/barcode-labels` | Barcode Labels |
| `/products/corrugated-boxes` | Corrugated Boxes |
| `/industries` | Industries Served |
| `/quality` | Quality |
| `/gallery` | Gallery |
| `/contact` | Contact Us |
| `/**` | 404 Not Found |

---

## Brand Colours

| Token | Hex | Usage |
|-------|-----|-------|
| Navy | `#142B45` | Primary brand, headers, backgrounds |
| Gold | `#D8AD65` | Accent, CTAs, highlights |
| White | `#FFFFFF` | Backgrounds, text on dark |
| Light Grey | `#F1F3F5` | Section backgrounds |
| Dark Text | `#25313D` | Body text |

---

## Future Integration (ASP.NET Core + SQL Server)

The services are structured for easy API integration:

- `ProductService.getProducts()` → replace `http.get('assets/...')` with `http.get('https://api.vistapack.in/api/products')`
- `CompanyService.getCompanyData()` → replace with API endpoint
- `EnquiryFormComponent.onSubmit()` → replace `setTimeout` mock with `http.post('https://api.vistapack.in/api/enquiries', payload)`

No other structural changes are needed.

---

## Company Details

- **Company:** VISTA PACK
- **Proprietor:** Tuku Biswas
- **Address:** Building No. 124, Near Sri Pandurangaswamy Temple, Bommasandra Industrial Area, Bengaluru, Karnataka – 560099
- **Phone:** +91 81971 27915
- **GSTIN:** 29GVKPM6990LIZE
