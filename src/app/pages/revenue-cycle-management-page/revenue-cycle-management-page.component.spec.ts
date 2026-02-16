import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueCycleManagementPageComponent } from './revenue-cycle-management-page.component';

describe('RevenueCycleManagementPageComponent', () => {
  let component: RevenueCycleManagementPageComponent;
  let fixture: ComponentFixture<RevenueCycleManagementPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueCycleManagementPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueCycleManagementPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
