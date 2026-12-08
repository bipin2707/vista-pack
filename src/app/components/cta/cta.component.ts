import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="cta-section">
      <div class="container cta-section__inner">
        <div class="cta-section__content">
          <h2 class="cta-section__title">{{ title }}</h2>
          <p class="cta-section__subtitle">{{ subtitle }}</p>
        </div>
        <div class="cta-section__actions">
          <a [routerLink]="primaryRoute" class="btn btn--primary btn--lg">{{ primaryLabel }}</a>
          <a [routerLink]="secondaryRoute" class="btn btn--outline btn--lg">{{ secondaryLabel }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cta-section {
      background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-light) 100%);
      padding: 72px 0;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: radial-gradient(circle at 80% 50%, rgba(216, 173, 101, 0.08) 0%, transparent 60%);
        pointer-events: none;
      }

      &__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 48px;

        @media (max-width: 768px) {
          flex-direction: column;
          text-align: center;
        }
      }

      &__content {
        max-width: 540px;
      }

      &__title {
        font-size: clamp(1.5rem, 3vw, 2rem);
        color: var(--color-white);
        margin-bottom: 12px;
        line-height: 1.25;
      }

      &__subtitle {
        font-size: 1rem;
        color: rgba(255, 255, 255, 0.72);
        line-height: 1.65;
      }

      &__actions {
        display: flex;
        gap: 16px;
        flex-shrink: 0;

        @media (max-width: 480px) {
          flex-direction: column;
          width: 100%;

          .btn {
            justify-content: center;
          }
        }
      }
    }
  `]
})
export class CtaComponent {
  @Input() title = 'Ready to discuss your packaging requirements?';
  @Input() subtitle = 'Get in touch with our team for a customised quotation tailored to your needs.';
  @Input() primaryLabel = 'Request a Quote';
  @Input() primaryRoute = '/contact';
  @Input() secondaryLabel = 'View Products';
  @Input() secondaryRoute = '/products';
}
