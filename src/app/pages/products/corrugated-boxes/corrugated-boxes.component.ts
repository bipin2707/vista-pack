import { Component } from '@angular/core';
import { ProductDetailBaseComponent } from '../product-detail-base.component';

@Component({
  selector: 'app-corrugated-boxes',
  standalone: true,
  imports: [ProductDetailBaseComponent],
  template: `<app-product-detail-base slug="corrugated-boxes"></app-product-detail-base>`,
})
export class CorrugatedBoxesComponent {}
