import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { CdkAccordionModule } from '@angular/cdk/accordion';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatChipsModule } from '@angular/material/chips';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { DEFAULT_DIALOG_CONFIG, DialogConfig, DialogModule } from '@angular/cdk/dialog';

import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';

import { ReactiveFormsModule } from '@angular/forms';
import { 
  FwCardModule, FwLayoutsModule,
  FwIconModule, FwAvatarModule,
  FwButtonModule,
  FwChipModule, FwMenuModule, FwTooltipModule,
  FwTextInputModule, FwDialogsModule,FwSectionHeadingModule 
} from '@flywheel-io/vision';
import { GearCardComponent } from './gear-card/gear-card.component';
import { GearCardListComponent } from './gear-card-list/gear-card-list.component';
import { GearFilterComponent } from './gear-filter/gear-filter.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { GearDetailDialogComponent } from './gear-detail-dialog/gear-detail-dialog.component';

import { GearService } from './gears.service';
import { MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';

@NgModule({
  declarations: [
    AppComponent,
    GearCardComponent,
    GearCardListComponent,
    GearFilterComponent,
    SearchBarComponent,
    GearDetailDialogComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FwCardModule,
    FwLayoutsModule,
    FwIconModule,
    FwAvatarModule,
    FwButtonModule,
    FwChipModule,
    FwTextInputModule,
    FwMenuModule,
    FwSectionHeadingModule,
    FwTooltipModule,
    HttpClientModule,
    CdkAccordionModule,
    MatCheckboxModule,
    ReactiveFormsModule,
    MatChipsModule,
    ScrollingModule,
    FwDialogsModule,
  ],
  providers: [
    GearService, {
      provide: APP_INITIALIZER,
      useFactory: (gearService: GearService) => () => gearService.fetchGears(), 
      deps: [GearService],
      multi: true
    }
 
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
