import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroMedicalContactCenterComponent } from './hero-medical-contact-center.component';

describe('HeroMedicalContactCenterComponent', () => {
  let component: HeroMedicalContactCenterComponent;
  let fixture: ComponentFixture<HeroMedicalContactCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroMedicalContactCenterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroMedicalContactCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
