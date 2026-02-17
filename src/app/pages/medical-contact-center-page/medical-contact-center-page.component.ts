import { Component } from '@angular/core';
import { HeroMedicalContactCenterComponent } from '../../components/medical-contact-center/hero-medical-contact-center/hero-medical-contact-center.component';
import { MedicalContactCenterCompetitorsComponent } from '../../components/medical-contact-center/medical-contact-center-competitors/medical-contact-center-competitors.component';
import { MedicalContactCenterCallCenterComponent } from '../../components/medical-contact-center/medical-contact-center-call-center/medical-contact-center-call-center.component';
import { MedicalContactCenterComprehensiveComponent } from '../../components/medical-contact-center/medical-contact-center-comprehensive/medical-contact-center-comprehensive.component';
import { MedicalContactCenterCommunicationComponent } from '../../components/medical-contact-center/medical-contact-center-communication/medical-contact-center-communication.component';
import { MedicalContactCenterExpertiseComponent } from '../../components/medical-contact-center/medical-contact-center-expertise/medical-contact-center-expertise.component';
import { MedicalContactCenterPracticeGrowthComponent } from "../../components/medical-contact-center/medical-contact-center-practice-growth/medical-contact-center-practice-growth.component";
import { MedicalContactCenterFaqComponent } from "../../components/medical-contact-center/medical-contact-center-faq/medical-contact-center-faq.component";

@Component({
  selector: 'app-medical-contact-center-page',
  imports: [
    HeroMedicalContactCenterComponent,
    MedicalContactCenterCompetitorsComponent,
    MedicalContactCenterCallCenterComponent,
    MedicalContactCenterComprehensiveComponent,
    MedicalContactCenterCommunicationComponent,
    MedicalContactCenterExpertiseComponent,
    MedicalContactCenterPracticeGrowthComponent,
    MedicalContactCenterFaqComponent
],
  templateUrl: './medical-contact-center-page.component.html',
  styleUrl: './medical-contact-center-page.component.css',
})
export class MedicalContactCenterPageComponent {}
