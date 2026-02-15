import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyAccelonHealthComponent } from './why-accelon-health.component';

describe('WhyAccelonHealthComponent', () => {
  let component: WhyAccelonHealthComponent;
  let fixture: ComponentFixture<WhyAccelonHealthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyAccelonHealthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhyAccelonHealthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
