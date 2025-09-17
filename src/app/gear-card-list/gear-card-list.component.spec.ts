import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearCardListComponent } from './gear-card-list.component';

describe('GearCardListComponent', () => {
  let component: GearCardListComponent;
  let fixture: ComponentFixture<GearCardListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GearCardListComponent]
    });
    fixture = TestBed.createComponent(GearCardListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
