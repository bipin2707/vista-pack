import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <div class="container not-found__inner">
        <div class="not-found__code">404</div>
        <h1 class="not-found__title">Page Not Found</h1>
        <p class="not-found__message">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div class="not-found__actions">
          <a routerLink="/" class="btn btn--primary btn--lg">Back to Home</a>
          <a routerLink="/contact" class="btn btn--outline-navy btn--lg">Contact Us</a>
        </div>
        <div class="not-found__links">
          <p>Looking for:</p>
          <a routerLink="/products">Products</a>
          <a routerLink="/about">About Us</a>
          <a routerLink="/gallery">Gallery</a>
          <a routerLink="/contact">Contact</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .not-found {
      min-height: calc(100vh - var(--header-height));
      display: flex;
      align-items: center;
      justify-content: center;
      padding-top: var(--header-height);
      background-color: var(--color-grey-light);

      &__inner {
        text-align: center;
        padding: 60px 24px;
      }

      &__code {
        font-family: var(--font-heading);
        font-size: 8rem;
        font-weight: 700;
        color: var(--color-navy);
        opacity: 0.08;
        line-height: 1;
        margin-bottom: -24px;
      }

      &__title {
        font-size: 2rem;
        color: var(--color-navy);
        margin-bottom: 16px;
      }

      &__message {
        font-size: 1.05rem;
        color: var(--color-text-mid);
        max-width: 400px;
        margin: 0 auto 32px;
      }

      &__actions {
        display: flex;
        justify-content: center;
        gap: 16px;
        flex-wrap: wrap;
        margin-bottom: 32px;
      }

      &__links {
        display: flex;
        align-items: center;
        gap: 16px;
        justify-content: center;
        flex-wrap: wrap;

        p {
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        a {
          font-size: 0.875rem;
          color: var(--color-navy);
          font-weight: 600;
          text-decoration: underline;
          transition: color var(--transition-fast);

          &:hover {
            color: var(--color-gold-dark);
          }
        }
      }
    }
  `]
})
export class NotFoundComponent {}
