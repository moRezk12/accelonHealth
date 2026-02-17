import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccelonNotesDocumentationComponent } from './accelon-notes-documentation.component';

describe('AccelonNotesDocumentationComponent', () => {
  let component: AccelonNotesDocumentationComponent;
  let fixture: ComponentFixture<AccelonNotesDocumentationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccelonNotesDocumentationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccelonNotesDocumentationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
