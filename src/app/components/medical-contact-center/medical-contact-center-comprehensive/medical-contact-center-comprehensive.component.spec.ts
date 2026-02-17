import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterComprehensiveComponent } from './medical-contact-center-comprehensive.component';

describe('MedicalContactCenterComprehensiveComponent', () => {
  let component: MedicalContactCenterComprehensiveComponent;
  let fixture: ComponentFixture<MedicalContactCenterComprehensiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterComprehensiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterComprehensiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
