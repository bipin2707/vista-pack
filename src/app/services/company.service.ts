import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CompanyContact {
  phone: string;
  whatsapp: string;
  address: {
    line1: string;
    line2: string;
    line3: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  fullAddress: string;
  gstin: string;
  mapUrl: string;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export interface Industry {
  name: string;
  description: string;
  icon: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

export interface CompanyData {
  name: string;
  tagline: string;
  description: string;
  owner: {
    name: string;
    title: string;
    message: string;
  };
  contact: CompanyContact;
  values: CompanyValue[];
  vision: string;
  mission: string;
  industries: Industry[];
  whyChooseUs: WhyChooseItem[];
}

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  // Future: replace with HttpClient calls to ASP.NET Core API
  private dataUrl = 'assets/data/company.json';

  constructor(private http: HttpClient) {}

  getCompanyData(): Observable<CompanyData> {
    return this.http.get<CompanyData>(this.dataUrl);
  }
}
