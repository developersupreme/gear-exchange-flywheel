import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { GearService, GearList, FilterValues, GearWithVersion } from '../gears.service';

@Component({
  selector: 'app-gear-card-list',
  templateUrl: './gear-card-list.component.html',
  styleUrls: ['./gear-card-list.component.scss']
})
export class GearCardListComponent {
  @Input() gears!: GearList | null;
  totalGears: number = 0;

  @Output() resetFilter: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() gearSelectedEvent: EventEmitter<GearWithVersion> = new EventEmitter<GearWithVersion>();
  constructor(private gearService: GearService) { 

    this.totalGears = gearService.getTotalGears();;
  }

  clearFilters(){
    this.resetFilter.emit(true);
  }

  gearSelected(gear: GearWithVersion){
    this.gearSelectedEvent.emit(gear);
  }
}
