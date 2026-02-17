import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalContactCenterCommunicationComponent } from './medical-contact-center-communication.component';

describe('MedicalContactCenterCommunicationComponent', () => {
  let component: MedicalContactCenterCommunicationComponent;
  let fixture: ComponentFixture<MedicalContactCenterCommunicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalContactCenterCommunicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalContactCenterCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
