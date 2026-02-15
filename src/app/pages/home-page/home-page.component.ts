import { Component } from '@angular/core';
import { HomeHeroComponent } from '../../components/homePage/home-hero/home-hero.component';
import { HealthcareProviderComponent } from "../../components/homePage/healthcare-provider/healthcare-provider.component";
import { EndToEndRcmComponent } from "../../components/homePage/end-to-end-rcm/end-to-end-rcm.component";
import { StrategicConsultingComponent } from "../../components/homePage/strategic-consulting/strategic-consulting.component";
import { QuietAutomationComponent } from "../../components/homePage/quiet-automation/quiet-automation.component";
import { LandingPageContactComponent } from "../../components/homePage/landing-page-contact/landing-page-contact.component";
import { WhyAccelonHealthComponent } from "../../components/homePage/why-accelon-health/why-accelon-health.component";
import { FormOperationalComponent } from "../../components/homePage/form-operational/form-operational.component";
import { ExperienceComponent } from "../../components/homePage/experience/experience.component";
import { HealthcareOperationsComponent } from "../../components/homePage/healthcare-operations/healthcare-operations.component";

@Component({
  selector: 'app-home-page',
  imports: [HomeHeroComponent, HealthcareProviderComponent, EndToEndRcmComponent, StrategicConsultingComponent, QuietAutomationComponent, LandingPageContactComponent, WhyAccelonHealthComponent, FormOperationalComponent, ExperienceComponent, HealthcareOperationsComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {}
