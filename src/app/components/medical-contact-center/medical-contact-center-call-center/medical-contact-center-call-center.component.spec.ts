import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterCallCenterComponent } from './medical-contact-center-call-center.component';

describe('MedicalContactCenterCallCenterComponent', () => {
  let component: MedicalContactCenterCallCenterComponent;
  let fixture: ComponentFixture<MedicalContactCenterCallCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterCallCenterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterCallCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
