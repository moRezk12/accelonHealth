import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home-page/home-page.component').then(
        (m) => m.HomePageComponent,
      ),
  },
  {
    path: 'revenue-cycle-management',
    loadComponent: () =>
      import('./pages/revenue-cycle-management-page/revenue-cycle-management-page.component').then(
        (m) => m.RevenueCycleManagementPageComponent,
      ),
  },
  {
    path: 'healthcare-consulting',
    loadComponent: () =>
      import('./pages/health-care-consulting-page/health-care-consulting-page.component').then(
        (m) => m.HealthCareConsultingPageComponent,
      ),
  },
  {
    path: 'medical-contact-center',
    loadComponent: () =>
      import('./pages/medical-contact-center-page/medical-contact-center-page.component').then(
        (m) => m.MedicalContactCenterPageComponent,
      ),
  },
  {
    path: 'accelon-note',
    loadComponent: () =>
      import('./pages/accelon-note-page/accelon-note-page.component').then(
        (m) => m.AccelonNotePageComponent,
      ),
  },
  {
    path: 'accelon-code',
    loadComponent: () =>
      import('./pages/accelon-code-page/accelon-code-page.component').then(
        (m) => m.AccelonCodePageComponent,
      ),
  },
  {
    path: 'accelon-audit',
    loadComponent: () =>
      import('./pages/accelon-audit-page/accelon-audit-page.component').then(
        (m) => m.AccelonAuditPageComponent,
      ),
  },
  {
    path: 'accelon-voice',
    loadComponent: () =>
      import('./pages/accelon-voice-page/accelon-voice-page.component').then(
        (m) => m.AccelonVoicePageComponent,
      ),
  },
  {
    path: 'accelon-beauty',
    loadComponent: () =>
      import('./pages/accelon-beauty-page/accelon-beauty-page.component').then(
        (m) => m.AccelonBeautyPageComponent,
      ),
  },
  {
    path: 'case-studies',
    loadComponent: () =>
      import('./pages/case-studies-page/case-studies-page.component').then(
        (m) => m.CaseStudiesPageComponent,
      ),
  },
  {
    path: 'aboutUs',
    loadComponent: () =>
      import('./pages/about-page/about-page.component').then(
        (m) => m.AboutPageComponent,
      ),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact-page/contact-page.component').then(
        (m) => m.ContactPageComponent,
      ),
  },
];
