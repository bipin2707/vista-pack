import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface NavItem {
  label: string;
  route: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);
  productsDropdownOpen = signal(false);

  navItems: NavItem[] = [
    { label: 'Home', route: '/' },
    {
      label: 'Products',
      route: '/products',
      children: [
        { label: 'LD Covers & Pouches', route: '/products/ld-covers-pouches' },
        { label: 'Plain LD Covers', route: '/products/plain-ld-covers' },
        { label: 'Barcode Labels', route: '/products/barcode-labels' },
        { label: 'Corrugated Boxes', route: '/products/corrugated-boxes' },
      ],
    },
    { label: 'Industries', route: '/industries' },
    { label: 'Quality', route: '/quality' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'About', route: '/about' },
    { label: 'Contact', route: '/contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  toggleProductsDropdown() {
    this.productsDropdownOpen.update((v) => !v);
  }
}
