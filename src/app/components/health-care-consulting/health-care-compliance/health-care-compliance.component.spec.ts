import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthCareComplianceComponent } from './health-care-compliance.component';

describe('HealthCareComplianceComponent', () => {
  let component: HealthCareComplianceComponent;
  let fixture: ComponentFixture<HealthCareComplianceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthCareComplianceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HealthCareComplianceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
