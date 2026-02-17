import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterFaqComponent } from './medical-contact-center-faq.component';

describe('MedicalContactCenterFaqComponent', () => {
  let component: MedicalContactCenterFaqComponent;
  let fixture: ComponentFixture<MedicalContactCenterFaqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterFaqComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterFaqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
