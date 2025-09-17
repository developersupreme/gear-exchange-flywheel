import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearDetailDialogComponent } from './gear-detail-dialog.component';

describe('GearDetailDialogComponent', () => {
  let component: GearDetailDialogComponent;
  let fixture: ComponentFixture<GearDetailDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GearDetailDialogComponent]
    });
    fixture = TestBed.createComponent(GearDetailDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
