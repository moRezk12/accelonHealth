import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndToEndRcmComponent } from './end-to-end-rcm.component';

describe('EndToEndRcmComponent', () => {
  let component: EndToEndRcmComponent;
  let fixture: ComponentFixture<EndToEndRcmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndToEndRcmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndToEndRcmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
