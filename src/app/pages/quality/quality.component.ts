import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { CtaComponent } from '../../components/cta/cta.component';

@Component({
  selector: 'app-quality',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeadingComponent, CtaComponent],
  templateUrl: './quality.component.html',
  styleUrls: ['./quality.component.scss'],
})
export class QualityComponent {
  qualityPoints = [
    {
      title: 'Consistent Raw Material Standards',
      description: 'We source our raw materials from reliable suppliers and maintain consistency in material grade and quality across production runs.',
      icon: 'layers'
    },
    {
      title: 'Dimensional Accuracy',
      description: 'All products are manufactured to customer-specified dimensions with consistent tolerances to ensure fit and function in your packaging line.',
      icon: 'ruler'
    },
    {
      title: 'Production Process Control',
      description: 'Our manufacturing processes are managed to maintain output consistency, reducing variation between batches.',
      icon: 'settings'
    },
    {
      title: 'Product Inspection',
      description: 'Finished products are inspected before dispatch to identify and resolve any defects before they reach our customers.',
      icon: 'search'
    },
    {
      title: 'Customer Specification Adherence',
      description: 'We maintain detailed records of customer specifications and verify that each order matches the agreed requirements.',
      icon: 'file-check'
    },
    {
      title: 'Responsive Issue Resolution',
      description: 'If a quality concern arises, we address it directly and promptly. Our customers have direct access to the team.',
      icon: 'headphones'
    }
  ];
}
