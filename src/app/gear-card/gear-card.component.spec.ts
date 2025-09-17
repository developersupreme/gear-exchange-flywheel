import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearCardComponent } from './gear-card.component';

describe('GearCardComponent', () => {
  let component: GearCardComponent;
  let fixture: ComponentFixture<GearCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GearCardComponent]
    });
    fixture = TestBed.createComponent(GearCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
