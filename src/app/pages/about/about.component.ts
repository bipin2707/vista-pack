import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CompanyService, CompanyData } from '../../services/company.service';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { CtaComponent } from '../../components/cta/cta.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeadingComponent, CtaComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent implements OnInit {
  company: CompanyData | null = null;

  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.companyService.getCompanyData().subscribe((c) => (this.company = c));
  }
}
