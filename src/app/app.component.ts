import { Component, OnInit, ViewChild } from '@angular/core';
import { GearService, GearList, FilterValues, GearWithVersion } from './gears.service';
import { FwDialogService } from '@flywheel-io/vision';
import { GearDetailDialogComponent } from './gear-detail-dialog/gear-detail-dialog.component';
import { SearchBarComponent } from './search-bar/search-bar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'gear-exchange';
  gears: GearList = [];;
  text = this.gearService.getCurrentFilters().text;
  clear = false;

  @ViewChild(SearchBarComponent) searchBar!: SearchBarComponent

  constructor(
    private gearService: GearService,
    public dialog: FwDialogService
  ) {}
  ngOnInit(): void {
    this.gears = this.gearService.getGearList();
  }

  onFilterChange(filters: FilterValues): void {
    Object.keys(filters)
    .filter((key) => filters[key as keyof FilterValues].length > 0)
    .forEach((key) => {
      this.gearService.toggleFilter(key as keyof FilterValues, filters[key as keyof FilterValues]);
    });
    this.gears = this.gearService.getGearList();
    this.text = this.gearService.getCurrentFilters().text;
  }

  clearFilters(): void {
    this.gearService.clearFilters();
    this.gears = this.gearService.getGearList();
    this.searchBar.clearInput();
  }

  openDialog(gear: GearWithVersion): void {
    const dlg = this.dialog.openDialog(
      GearDetailDialogComponent,
      {data: gear},
    )
    dlg.closed.subscribe(() => {
      // console.log('Dialog closed');
    });
  }
}
