import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  products = [
    { label: 'LD Covers & Pouches', route: '/products/ld-covers-pouches' },
    { label: 'Plain LD Covers', route: '/products/plain-ld-covers' },
    { label: 'Barcode Labels', route: '/products/barcode-labels' },
    { label: 'Corrugated Boxes', route: '/products/corrugated-boxes' },
  ];

  quickLinks = [
    { label: 'Home', route: '/' },
    { label: 'About Us', route: '/about' },
    { label: 'Products', route: '/products' },
    { label: 'Industries', route: '/industries' },
    { label: 'Quality', route: '/quality' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Contact Us', route: '/contact' },
  ];
}
