import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterCompetitorsComponent } from './medical-contact-center-competitors.component';

describe('MedicalContactCenterCompetitorsComponent', () => {
  let component: MedicalContactCenterCompetitorsComponent;
  let fixture: ComponentFixture<MedicalContactCenterCompetitorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterCompetitorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterCompetitorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
