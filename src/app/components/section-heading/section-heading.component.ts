import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="section-heading" [class.section-heading--center]="centered" [class.section-heading--light]="light">
      <p class="section-heading__eyebrow" *ngIf="eyebrow">{{ eyebrow }}</p>
      <h2 class="section-heading__title heading-accent" [class.heading-accent--center]="centered">{{ title }}</h2>
      <p class="section-heading__subtitle" *ngIf="subtitle">{{ subtitle }}</p>
    </div>
  `,
  styles: [`
    .section-heading {
      margin-bottom: 48px;

      &--center {
        text-align: center;
      }

      &__eyebrow {
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--color-gold);
        margin-bottom: 10px;
      }

      &__title {
        margin-bottom: 20px;
        display: inline-block;
      }

      &__subtitle {
        font-size: 1.05rem;
        color: var(--color-text-mid);
        max-width: 600px;
        line-height: 1.75;
      }

      &--center &__subtitle {
        margin: 0 auto;
      }

      &--light &__title {
        color: var(--color-white);
      }

      &--light &__subtitle {
        color: rgba(255, 255, 255, 0.72);
      }
    }
  `]
})
export class SectionHeadingComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() centered = false;
  @Input() light = false;
}
