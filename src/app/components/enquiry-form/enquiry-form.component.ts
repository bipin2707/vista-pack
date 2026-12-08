import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-enquiry-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './enquiry-form.component.html',
  styleUrls: ['./enquiry-form.component.scss'],
})
export class EnquiryFormComponent {
  @Input() defaultProduct = '';

  submitted = signal(false);
  submitting = signal(false);

  products = [
    'LD Covers & Pouches',
    'Plain LD Covers',
    'Barcode Labels',
    'Corrugated Boxes',
    'Multiple Products',
    'Other',
  ];

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      company: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      product: ['', [Validators.required]],
      quantity: [''],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit() {
    if (this.defaultProduct) {
      this.form.patchValue({ product: this.defaultProduct });
    }
  }

  get f() {
    return this.form.controls;
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.submitting.set(true);

    // Build WhatsApp message and open directly
    const v = this.form.value;
    const msg = encodeURIComponent(
      `Hello VISTA PACK,\n\n` +
      `I would like to enquire about your packaging products.\n\n` +
      `*Name:* ${v.name}\n` +
      `*Company:* ${v.company}\n` +
      `*Phone:* ${v.phone}\n` +
      `*Email:* ${v.email}\n` +
      `*Product Interested In:* ${v.product}\n` +
      `*Required Quantity:* ${v.quantity || 'Not specified'}\n\n` +
      `*Message:*\n${v.message}\n\n` +
      `Please share your best price and availability. Thank you.`
    );
    const url = `https://wa.me/918197127915?text=${msg}`;

    setTimeout(() => {
      this.submitting.set(false);
      window.open(url, '_blank');
      this.submitted.set(true);
    }, 600);
  }

  buildWhatsAppLink(): string {
    const v = this.form.value;
    const msg = encodeURIComponent(
      `Hello VISTA PACK,\n\n` +
      `*Name:* ${v.name}\n` +
      `*Company:* ${v.company}\n` +
      `*Phone:* ${v.phone}\n` +
      `*Email:* ${v.email}\n` +
      `*Product Interested In:* ${v.product}\n` +
      `*Required Quantity:* ${v.quantity || 'Not specified'}\n\n` +
      `*Message:*\n${v.message}`
    );
    return `https://wa.me/918197127915?text=${msg}`;
  }

  reset() {
    this.form.reset();
    this.submitted.set(false);
  }
}
