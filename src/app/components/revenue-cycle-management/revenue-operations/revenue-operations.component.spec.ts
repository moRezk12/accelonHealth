import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RevenueOperationsComponent } from './revenue-operations.component';

describe('RevenueOperationsComponent', () => {
  let component: RevenueOperationsComponent;
  let fixture: ComponentFixture<RevenueOperationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueOperationsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RevenueOperationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
