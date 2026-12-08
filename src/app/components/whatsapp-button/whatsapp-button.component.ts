import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a href="https://wa.me/918197127915?text=Hello%20VISTA%20PACK%2C%20I%20would%20like%20to%20enquire%20about%20your%20packaging%20products."
       target="_blank"
       rel="noopener noreferrer"
       class="wa-btn"
       aria-label="Contact VISTA PACK on WhatsApp">
      <svg viewBox="0 0 32 32" fill="currentColor" width="28" height="28">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 2.828.737 5.484 2.028 7.797L0 32l8.413-2.008A15.933 15.933 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.278 13.278 0 0 1-6.779-1.853l-.487-.29-5.003 1.194 1.215-4.886-.318-.503A13.279 13.279 0 0 1 2.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.344-9.914c-.402-.201-2.374-1.172-2.74-1.305-.367-.134-.634-.201-.9.2-.267.4-1.034 1.306-1.267 1.573-.234.267-.467.3-.868.1-.4-.2-1.69-.623-3.218-1.986-1.19-1.062-1.993-2.372-2.226-2.773-.234-.4-.025-.616.175-.815.18-.18.4-.467.6-.7.2-.234.267-.4.4-.667.134-.267.067-.5-.033-.7-.1-.2-.9-2.173-1.233-2.973-.325-.78-.656-.673-.9-.686l-.767-.013c-.267 0-.7.1-1.067.5s-1.4 1.367-1.4 3.334 1.433 3.867 1.633 4.133c.2.267 2.82 4.306 6.832 6.038.955.413 1.7.66 2.282.845.958.305 1.831.262 2.52.159.769-.114 2.374-.97 2.708-1.907.333-.937.333-1.74.233-1.907-.1-.167-.367-.267-.767-.467z"/>
      </svg>
      <span class="wa-btn__tooltip">WhatsApp Enquiry</span>
    </a>
  `,
  styles: [`
    .wa-btn {
      position: fixed;
      bottom: 28px;
      right: 28px;
      width: 56px;
      height: 56px;
      background-color: #25d366;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4);
      z-index: 999;
      transition: transform var(--transition-base), box-shadow var(--transition-base);
      text-decoration: none;

      &:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 24px rgba(37, 211, 102, 0.55);

        .wa-btn__tooltip {
          opacity: 1;
          transform: translateX(0);
          pointer-events: auto;
        }
      }

      &__tooltip {
        position: absolute;
        right: calc(100% + 12px);
        background-color: var(--color-navy-dark);
        color: var(--color-white);
        font-size: 0.8rem;
        font-weight: 600;
        padding: 6px 12px;
        border-radius: var(--radius-sm);
        white-space: nowrap;
        opacity: 0;
        transform: translateX(8px);
        transition: opacity var(--transition-base), transform var(--transition-base);
        pointer-events: none;

        &::after {
          content: '';
          position: absolute;
          top: 50%;
          right: -6px;
          transform: translateY(-50%);
          border: 6px solid transparent;
          border-left-color: var(--color-navy-dark);
          border-right: none;
        }
      }
    }
  `]
})
export class WhatsappButtonComponent {}
