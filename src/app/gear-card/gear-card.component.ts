import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { GearWithVersion } from '../gears.service';


@Component({
  selector: 'app-gear-card',
  templateUrl: './gear-card.component.html',
  styleUrls: ['./gear-card.component.scss']
})
export class GearCardComponent implements OnChanges {
  @Input('gear') gear!: GearWithVersion;
  availability: string = 'Free';

  @Output() gearSelected: EventEmitter<GearWithVersion> = new EventEmitter<GearWithVersion>();

  chips: any[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['gear']) {
      let organ: string[] | undefined = this.gear.custom?.flywheel?.classification?.organ;
      let therapeutic_area: string[] | undefined = this.gear.custom?.flywheel?.classification?.therapeutic_area;
      let function_: string[] | undefined = this.gear.custom?.flywheel?.classification?.function;
      let modality: string[] | undefined = this.gear.custom?.flywheel?.classification?.modality;
      let suite: string | undefined | null = this.gear.custom?.flywheel?.suite;
      let chips = [[organ, 'organ'], [therapeutic_area, 'therapeutic_area'], [function_, 'function'], [modality, 'modality']].map(([value, source]) => {
        return (value as any[] ?? []).map((inner) => ({
          value: inner,
          title: inner || 'N/A',
          source: source
        }))
      });
      chips.push([{ value: suite as any, title: suite, source: 'suite' }])
      this.chips = ([] as any[]).concat(...chips)
      this.chips = this.chips.filter(c => c.value && c.value != "Any")

      let seenTitles = new Set();
      this.chips = (this.chips).filter(chip => {
          const isUnique = !seenTitles.has(chip.title);
          if (isUnique) {
              seenTitles.add(chip.title);
          }
          return isUnique;
      });
    }
  }

  selectGear(): void {
    this.gearSelected.emit(this.gear);
  }
}
