import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterPracticeGrowthComponent } from './medical-contact-center-practice-growth.component';

describe('MedicalContactCenterPracticeGrowthComponent', () => {
  let component: MedicalContactCenterPracticeGrowthComponent;
  let fixture: ComponentFixture<MedicalContactCenterPracticeGrowthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterPracticeGrowthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterPracticeGrowthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
