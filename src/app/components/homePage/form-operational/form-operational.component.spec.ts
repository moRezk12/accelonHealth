import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormOperationalComponent } from './form-operational.component';

describe('FormOperationalComponent', () => {
  let component: FormOperationalComponent;
  let fixture: ComponentFixture<FormOperationalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormOperationalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormOperationalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
