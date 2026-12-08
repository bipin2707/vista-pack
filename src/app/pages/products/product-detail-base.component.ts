import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { EnquiryFormComponent } from '../../components/enquiry-form/enquiry-form.component';

@Component({
  selector: 'app-product-detail-base',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeadingComponent, EnquiryFormComponent],
  templateUrl: './product-detail-base.component.html',
  styleUrls: ['./product-detail-base.component.scss'],
})
export class ProductDetailBaseComponent implements OnInit {
  @Input() slug = '';
  product: Product | null = null;
  notFound = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProductBySlug(this.slug).subscribe((p) => {
      if (p) {
        this.product = p;
      } else {
        this.notFound = true;
      }
    });
  }
}
