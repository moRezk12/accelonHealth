import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthCareConsultingPageComponent } from './health-care-consulting-page.component';

describe('HealthCareConsultingPageComponent', () => {
  let component: HealthCareConsultingPageComponent;
  let fixture: ComponentFixture<HealthCareConsultingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthCareConsultingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HealthCareConsultingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
