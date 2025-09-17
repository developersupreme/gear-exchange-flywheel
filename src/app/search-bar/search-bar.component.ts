import { Component, ElementRef, EventEmitter, OnInit, Output, OnChanges, Input, SimpleChanges } from '@angular/core';
import { FormControl } from '@angular/forms';
import { FilterValues } from '../gears.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit {
  searchControl: FormControl = new FormControl('');

  @Output() searchChange: EventEmitter<FilterValues> = new EventEmitter<FilterValues>();


  clearInput(): void {
    this.searchControl.setValue('');
  }

  ngOnInit(): void {
    this.searchControl.valueChanges.subscribe((value) => {
      this.searchChange.emit({
        function: [],
        modality: [],
        organ: [],
        species: [],
        therapeutic_area: [],
        suites: [],
        supported_by:[],
        text: [value.toLowerCase()],
      });
    });
  }
}
