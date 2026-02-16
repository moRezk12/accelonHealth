import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueHeroSectionComponent } from './revenue-hero-section.component';

describe('RevenueHeroSectionComponent', () => {
  let component: RevenueHeroSectionComponent;
  let fixture: ComponentFixture<RevenueHeroSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueHeroSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueHeroSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
