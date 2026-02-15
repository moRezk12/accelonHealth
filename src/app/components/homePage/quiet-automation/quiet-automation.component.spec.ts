import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuietAutomationComponent } from './quiet-automation.component';

describe('QuietAutomationComponent', () => {
  let component: QuietAutomationComponent;
  let fixture: ComponentFixture<QuietAutomationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuietAutomationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuietAutomationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
