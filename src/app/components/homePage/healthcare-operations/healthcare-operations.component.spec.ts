import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthcareOperationsComponent } from './healthcare-operations.component';

describe('HealthcareOperationsComponent', () => {
  let component: HealthcareOperationsComponent;
  let fixture: ComponentFixture<HealthcareOperationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthcareOperationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HealthcareOperationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
