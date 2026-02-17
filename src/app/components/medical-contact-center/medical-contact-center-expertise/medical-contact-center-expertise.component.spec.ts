import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterExpertiseComponent } from './medical-contact-center-expertise.component';

describe('MedicalContactCenterExpertiseComponent', () => {
  let component: MedicalContactCenterExpertiseComponent;
  let fixture: ComponentFixture<MedicalContactCenterExpertiseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterExpertiseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterExpertiseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
