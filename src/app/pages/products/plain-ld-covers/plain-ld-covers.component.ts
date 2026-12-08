import { Component } from '@angular/core';
import { ProductDetailBaseComponent } from '../product-detail-base.component';

@Component({
  selector: 'app-plain-ld-covers',
  standalone: true,
  imports: [ProductDetailBaseComponent],
  template: `<app-product-detail-base slug="plain-ld-covers"></app-product-detail-base>`,
})
export class PlainLdCoversComponent {}
