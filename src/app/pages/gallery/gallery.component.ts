import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { CtaComponent } from '../../components/cta/cta.component';

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeadingComponent, CtaComponent],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
})
export class GalleryComponent {
  activeFilter = 'All';

  filters = ['All', 'Corrugated Boxes', 'Flexible Packaging', 'Labels'];

  galleryItems: GalleryItem[] = [
    {
      src: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=600&q=80',
      alt: 'Corrugated shipping boxes stacked in a warehouse',
      caption: 'Corrugated Shipping Boxes',
      category: 'Corrugated Boxes'
    },
    {
      src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      alt: 'LD Covers and flexible packaging materials',
      caption: 'LD Covers & Pouches',
      category: 'Flexible Packaging'
    },
    {
      src: 'https://images.unsplash.com/photo-1616606103915-dea7be788566?w=600&q=80',
      alt: 'Barcode labels on a retail product',
      caption: 'Barcode Labels',
      category: 'Labels'
    },
    {
      src: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80',
      alt: 'Industrial packaging manufacturing facility',
      caption: 'Manufacturing Facility',
      category: 'Corrugated Boxes'
    },
    {
      src: 'https://images.unsplash.com/photo-1620219365994-aa01ce5f9e0c?w=600&q=80',
      alt: 'Plain LD cover packaging material',
      caption: 'Plain LD Covers',
      category: 'Flexible Packaging'
    },
    {
      src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
      alt: 'Industrial warehouse with packaging materials',
      caption: 'Warehouse & Storage',
      category: 'Corrugated Boxes'
    },
    {
      src: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&q=80',
      alt: 'Quality inspection of packaging products',
      caption: 'Quality Inspection',
      category: 'Corrugated Boxes'
    },
    {
      src: 'https://images.unsplash.com/photo-1627634777217-c864268db30c?w=600&q=80',
      alt: 'Custom barcode and identification labels',
      caption: 'Custom Labels',
      category: 'Labels'
    },
  ];

  get filteredItems(): GalleryItem[] {
    if (this.activeFilter === 'All') return this.galleryItems;
    return this.galleryItems.filter(item => item.category === this.activeFilter);
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
  }
}
