import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompanyService, CompanyData } from '../../services/company.service';
import { SectionHeadingComponent } from '../../components/section-heading/section-heading.component';
import { EnquiryFormComponent } from '../../components/enquiry-form/enquiry-form.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, SectionHeadingComponent, EnquiryFormComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent implements OnInit {
  company: CompanyData | null = null;

  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.companyService.getCompanyData().subscribe((c) => (this.company = c));
  }
}
