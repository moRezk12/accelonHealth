import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrongestAssetComponent } from './strongest-asset.component';

describe('StrongestAssetComponent', () => {
  let component: StrongestAssetComponent;
  let fixture: ComponentFixture<StrongestAssetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrongestAssetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrongestAssetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
