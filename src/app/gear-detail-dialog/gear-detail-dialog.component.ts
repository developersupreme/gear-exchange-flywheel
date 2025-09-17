import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { GearWithVersion } from '../gears.service';

@Component({
  selector: 'app-gear-detail-dialog',
  templateUrl: './gear-detail-dialog.component.html',
  styleUrls: ['./gear-detail-dialog.component.scss']
})
export class GearDetailDialogComponent{
  constructor(
    public dialogRef: DialogRef,
    @Inject(DIALOG_DATA) public data?: GearWithVersion,
  ) { 
    let organ: string[] | undefined = this.data?.custom?.flywheel?.classification?.organ;
    let therapeutic_area: string[] | undefined = this.data?.custom?.flywheel?.classification?.therapeutic_area;
    let function_: string[] | undefined = this.data?.custom?.flywheel?.classification?.function;
    let modality: string[] | undefined = this.data?.custom?.flywheel?.classification?.modality;
    let suite: string | undefined | null = this.data?.custom?.flywheel?.suite;
    let chips = [[organ, 'organ'], [therapeutic_area, 'therapeutic_area'], [function_, 'function'], [modality, 'modality']].map(([value, source]) => {
      return (value as any[] ?? []).map((inner) => ({
        value: inner,
        title: inner || 'N/A',
        source: source
      }))
    });
    chips.push([{ value: suite as any, title: suite, source: 'suite' }])
    this.chips = ([] as any[]).concat(...chips)
    this.chips = this.chips
    .filter(c => c.value != 'Any') // Filter out chips with value 'Any'
    .filter((chip, index, self) => {
        // Filter out duplicates based on the title
        return index === self.findIndex((c) => (
            c.title === chip.title
        ));
    });

    // filtering undefined chips
    this.chips = this.chips.filter(c => c.title)
  }

  chips: any[] = [];
  availability: string = 'Free';
  showClose = true;

  action():void {
    // Redirect to contact Flywheel page with details populated?
    // location.href=`https://flywheeliostg.wpengine.com/contact-us-gear-listing/?gear=${this.data?.label}`;
    location.href=`/contact-us-gear-listing/?gear=${this.data?.label}`;
    // this.dialogRef.close();
  }

  selectText(event: Event): void {
    const range = document.createRange();
    range.selectNodeContents(event.currentTarget as Node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    navigator.clipboard.writeText(range.toString());
  }

  parseCitation(text: string): string {
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    const processedText = text.replace(urlPattern, '<a href="$1">$1</a>');
    return `Citation: ${processedText}`;
  }
}
