import { Component } from '@angular/core';
import { ProductDetailBaseComponent } from '../product-detail-base.component';

@Component({
  selector: 'app-barcode-labels',
  standalone: true,
  imports: [ProductDetailBaseComponent],
  template: `<app-product-detail-base slug="barcode-labels"></app-product-detail-base>`,
})
export class BarcodeLabelsComponent {}
