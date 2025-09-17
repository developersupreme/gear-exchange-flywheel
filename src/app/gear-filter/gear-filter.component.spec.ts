import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearFilterComponent } from './gear-filter.component';

describe('GearFilterComponent', () => {
  let component: GearFilterComponent;
  let fixture: ComponentFixture<GearFilterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GearFilterComponent]
    });
    fixture = TestBed.createComponent(GearFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
