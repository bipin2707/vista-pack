import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CompanyService, CompanyData } from '../../services/company.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { CtaComponent } from '../../components/cta/cta.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ProductCardComponent,
    SectionHeadingComponent,
    CtaComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  company: CompanyData | null = null;

  constructor(
    private productService: ProductService,
    private companyService: CompanyService
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((p) => (this.products = p));
    this.companyService.getCompanyData().subscribe((c) => (this.company = c));
  }
}
