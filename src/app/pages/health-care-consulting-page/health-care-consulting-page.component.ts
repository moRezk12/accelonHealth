import { Component } from '@angular/core';
import { HeroHealthCareComponent } from '../../components/health-care-consulting/hero-health-care/hero-health-care.component';
import { HealthCareComplianceComponent } from '../../components/health-care-consulting/health-care-compliance/health-care-compliance.component';
import { OperationalExcellenceComponent } from '../../components/health-care-consulting/operational-excellence/operational-excellence.component';
import { ExpertiseComponent } from '../../components/health-care-consulting/expertise/expertise.component';
import { FromUncertaintyComponent } from '../../components/health-care-consulting/from-uncertainty/from-uncertainty.component';

@Component({
  selector: 'app-health-care-consulting-page',
  imports: [
    HeroHealthCareComponent,
    HealthCareComplianceComponent,
    OperationalExcellenceComponent,
    ExpertiseComponent,
    FromUncertaintyComponent
  ],
  templateUrl: './health-care-consulting-page.component.html',
  styleUrl: './health-care-consulting-page.component.css',
})
export class HealthCareConsultingPageComponent {}
