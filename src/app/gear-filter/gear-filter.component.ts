import { Component, EventEmitter, ElementRef, AfterViewInit, Input, Output, OnDestroy, OnChanges, OnInit, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { FilterValues, GearService } from '../gears.service';

export interface Filter {
  key: string;
  label: string;
  values: string[];
}

export const FILTER_LABELS: { [key: string]: string } = {
  'supported_by': 'Supported by',
  'function': 'Gear Suite',
  'modality': 'Modality',
  'organ': 'Organ',
  'species': 'Species',
  'therapeutic_area': 'Therapeutic Area',
  'suites': 'Suite'
};

@Component({
  selector: 'app-gear-filter',
  templateUrl: './gear-filter.component.html',
  styleUrls: ['./gear-filter.component.scss'],
})
export class GearFilterComponent implements OnInit {
  constructor(private gearService: GearService) {}


  availableFilters!: Filter[] | null;

  @Output() filterChange: EventEmitter<FilterValues> = new EventEmitter<FilterValues>();


  ngOnInit(): void {
    let tags = this.gearService.getAllTags();

    // Eliminating "Any", "Other", "Multiple" Tags
    const valuesToRemove = new Set(["Any", "Other", "Multiple"]);
    (Object.keys(tags) as (keyof FilterValues)[]).forEach(key => {
        if (Array.isArray(tags[key])) {
            tags[key] = tags[key].filter(value => !valuesToRemove.has(value));
        }
    });

    this.availableFilters = Object.keys(tags).map((category) => ({
     key: category,
      label: FILTER_LABELS[category],
      values: tags[category as keyof typeof tags]
    }))
    .filter((filter) => (filter.key != 'text' && filter.key != 'suites'));
  }

  isFilterEnabled(category: string, value: string): boolean {
    return this.gearService.isFilterEnabled(category as keyof FilterValues, value);
  }

  toggleFilter(category: Filter, value: string): void {
    let filter: FilterValues = {
      function: [],
      modality: [],
      organ: [],
      species: [],
      therapeutic_area: [],
      suites: [],
      supported_by: [],
      text: [],
    }

    filter[category.key as keyof FilterValues] = [value];
    this.filterChange.emit(filter);
  }

}
