import { Component } from '@angular/core';
import { HeaderComponent } from "../../layouts/header/header.component";
import { RevenueHeroSectionComponent } from "../../components/revenue-cycle-management/revenue-hero-section/revenue-hero-section.component";
import { RevenueOperationsComponent } from "../../components/revenue-cycle-management/revenue-operations/revenue-operations.component";
import { FooterComponent } from "../../layouts/footer/footer.component";
import { OutsourcingComponent } from "../../components/revenue-cycle-management/outsourcing/outsourcing.component";
import { ProofComponent } from "../../components/revenue-cycle-management/proof/proof.component";
import { StrongestAssetComponent } from "../../components/revenue-cycle-management/strongest-asset/strongest-asset.component";

@Component({
  selector: 'app-revenue-cycle-management-page',
  imports: [HeaderComponent, RevenueHeroSectionComponent, RevenueOperationsComponent, FooterComponent, OutsourcingComponent, ProofComponent, StrongestAssetComponent],
  templateUrl: './revenue-cycle-management-page.component.html',
  styleUrl: './revenue-cycle-management-page.component.css'
})
export class RevenueCycleManagementPageComponent {

}
