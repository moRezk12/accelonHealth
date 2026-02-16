import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FromUncertaintyComponent } from './from-uncertainty.component';

describe('FromUncertaintyComponent', () => {
  let component: FromUncertaintyComponent;
  let fixture: ComponentFixture<FromUncertaintyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromUncertaintyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FromUncertaintyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
