import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroAccelonNotesComponent } from './hero-accelon-notes.component';

describe('HeroAccelonNotesComponent', () => {
  let component: HeroAccelonNotesComponent;
  let fixture: ComponentFixture<HeroAccelonNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroAccelonNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroAccelonNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
