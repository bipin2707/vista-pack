import { Component } from '@angular/core';
import { ProductDetailBaseComponent } from '../product-detail-base.component';

@Component({
  selector: 'app-ld-covers-pouches',
  standalone: true,
  imports: [ProductDetailBaseComponent],
  template: `<app-product-detail-base slug="ld-covers-pouches"></app-product-detail-base>`,
})
export class LdCoversPouchesComponent {}
