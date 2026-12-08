import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'VISTA PACK — Packaging Excellence. Built on Trust.',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About Us — VISTA PACK',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./pages/products/products.component').then(
        (m) => m.ProductsComponent
      ),
    title: 'Products — VISTA PACK',
  },
  {
    path: 'products/ld-covers-pouches',
    loadComponent: () =>
      import(
        './pages/products/ld-covers-pouches/ld-covers-pouches.component'
      ).then((m) => m.LdCoversPouchesComponent),
    title: 'LD Covers & Pouches — VISTA PACK',
  },
  {
    path: 'products/plain-ld-covers',
    loadComponent: () =>
      import(
        './pages/products/plain-ld-covers/plain-ld-covers.component'
      ).then((m) => m.PlainLdCoversComponent),
    title: 'Plain LD Covers — VISTA PACK',
  },
  {
    path: 'products/barcode-labels',
    loadComponent: () =>
      import(
        './pages/products/barcode-labels/barcode-labels.component'
      ).then((m) => m.BarcodeLabelsComponent),
    title: 'Barcode Labels — VISTA PACK',
  },
  {
    path: 'products/corrugated-boxes',
    loadComponent: () =>
      import(
        './pages/products/corrugated-boxes/corrugated-boxes.component'
      ).then((m) => m.CorrugatedBoxesComponent),
    title: 'Corrugated Boxes — VISTA PACK',
  },
  {
    path: 'industries',
    loadComponent: () =>
      import('./pages/industries/industries.component').then(
        (m) => m.IndustriesComponent
      ),
    title: 'Industries Served — VISTA PACK',
  },
  {
    path: 'quality',
    loadComponent: () =>
      import('./pages/quality/quality.component').then(
        (m) => m.QualityComponent
      ),
    title: 'Quality — VISTA PACK',
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./pages/gallery/gallery.component').then(
        (m) => m.GalleryComponent
      ),
    title: 'Gallery — VISTA PACK',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(
        (m) => m.ContactComponent
      ),
    title: 'Contact Us — VISTA PACK',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
    title: 'Page Not Found — VISTA PACK',
  },
];
