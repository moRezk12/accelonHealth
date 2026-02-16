import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroHealthCareComponent } from './hero-health-care.component';

describe('HeroHealthCareComponent', () => {
  let component: HeroHealthCareComponent;
  let fixture: ComponentFixture<HeroHealthCareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroHealthCareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroHealthCareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
