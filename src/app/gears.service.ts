import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';


const EXCHANGE_JSON: string = "https://gitlab.com/api/v4/projects/36522442/repository/files/exchange.json?ref=gh-pages-json"

interface Gear {
  author: string;
  custom: Custom;
  description: string;
  label: string;
  license: string;
  maintainer: string;
  name: string;
  source: string;
  url: string;
  version: string;
  'exchange-path': string;
  'git-commit-created': string;
  latest: boolean;
  [key: string]: any;
}

interface Custom {
  flywheel?: Flywheel;
  [key: string]: any; // To handle keys like 'gear-builder'
}

interface Flywheel {
  classification?: Classification;
  suite: string | null;
}

interface Classification {
  function: string[];
  modality: string[];
  organ: string[];
  species: string[];
  'therapeutic_area': string[];
}


export interface GearWithVersion extends Gear {
  versions: string[];
}


export type GearList = GearWithVersion[];

export interface FilterValues{
  function: string[];
  modality: string[];
  organ:  string[];
  species: string[];
  therapeutic_area: string[];
  suites: string[],
  supported_by: string[];
  text: string[];
}

@Injectable({
    providedIn: 'root',
})
export class GearService {
  private gears: GearList | null = null;
  private filters: FilterValues = {
    function: [],
    modality: [],
    organ: [],
    species: [],
    suites: [],
    therapeutic_area: [],
    supported_by: [],
    text: [],
  };

  constructor(private http: HttpClient) {}
  private totalGears: number = 0;

  fetchGears(): Observable<any> {
    return this.http.get<any>(EXCHANGE_JSON).pipe(
      tap((gears: any) => {
        let raw = gears['content'];
        let json: Gear[][] = JSON.parse(atob(raw));
        const gearWithVersions: GearList = [];
        (json ?? []).forEach((gearGroup) => {
          const latest = gearGroup.find((gear) => gear.latest);
          if (latest) {
            gearWithVersions.push({
              ...latest,
              versions: gearGroup.map((gear) => gear.version)
            });
          }
        });
        this.gears = gearWithVersions;
        this.gears = this.gears.sort((a, b) => a.label.localeCompare(b.label));
        this.totalGears = gearWithVersions.length;
      })
    );
  }

  getTotalGears(): number {
    return this.totalGears;
  }

  toggleFilter(key: keyof FilterValues, value: string[]): void {
    let existing = this.filters[key];
    // Replace text filter
    if (key == 'text') {
      value = value.filter(v => v !== null && v !== undefined && v !== "");
      this.filters[key] = value;
    } else {
      value.forEach((v) => {
        if (existing.includes(v)) {
          this.filters[key] = existing.filter((item) => item !== v);
        } else {
          this.filters[key].push(v);
        }
      });
    }
  }

  clearFilters(): void {
    this.filters = {
      function: [],
      modality: [],
      organ: [],
      species: [],
      therapeutic_area: [],
      suites: [],
      supported_by: [],
      text: [],
    };
  }

  private empty(): boolean {
    return Object.keys(this.filters).every((key) => this.filters[key as keyof FilterValues].length === 0);
  }

  getCurrentFilters(): FilterValues {
    return this.filters;
  }

  isFilterEnabled(category: string, value: string): boolean {
    return (this.filters[category as keyof FilterValues].includes(value))
  }

  getGearList(): GearList {
    if(this.empty()){
      return this.gears ?? [];
    }
    let list = (this.gears ?? []).filter((gear) => {
      let suite = gear?.custom?.flywheel?.suite ?? null;
      if(gear.custom?.flywheel?.classification || suite){
        let classification = gear?.custom?.flywheel?.classification;
        // If all filters match, return true
        return Object.keys(this.filters).every((key) => {
          let filter  = this.filters[key as keyof FilterValues];
          if (filter.length == 0 || filter[0].length == 0){
            return true;
          }
          if (key == 'text' && filter.length > 0 && filter[0].length > 0){
            // Do text match
            let label = this.filters.text[0].toLowerCase();
            let labelMatch = gear.label.toLowerCase().includes(label);
            let nameMatch = gear.name.toLowerCase().includes(label);
            let descriptionMatch = gear.description.toLowerCase().includes(label);
            let suiteMatch = suite ? suite.toLowerCase().includes(label) : false;
            let classificationMatch = gear.custom?.flywheel?.classification ?
              Object.values(gear.custom.flywheel.classification).some(
                (values) => values.some((value: string) => (value as string).toLowerCase().includes(label))) : false;
            return labelMatch || nameMatch || descriptionMatch || classificationMatch || suiteMatch;
          } else if(key == 'suites' && filter.length > 0 && filter[0].length > 0){
            let label = filter[0].toLowerCase();
            return suite ? suite.toLowerCase().includes(label) : false;
          } 
          else if (key == 'supported_by'){

            const filter = this.filters['supported_by'];
            const isFlywheelSupported = filter.includes('Flywheel');
            const isThirdPartySupported = filter.includes('Third Party');
            const isMaintainedByFlywheel = gear.maintainer.includes('support@flywheel.io');

            return (isFlywheelSupported && isThirdPartySupported) || 
                  (isFlywheelSupported && isMaintainedByFlywheel) || 
                  (isThirdPartySupported && !isMaintainedByFlywheel);
          } 
          else {
            if(classification && classification[key as keyof Classification]){
              return filter.some(item => classification && classification[key as keyof Classification].includes(item));
            }
            // If classification doesn't have the key, return false
            return false;
          }
        })
      } else {
        // classification missing, text search only
        let maintainerFilter = this.filters['supported_by'];
        let emptyFilter = Object.entries(this.filters).every(([key, value]) => key === "supported_by" || value.length === 0);
        if(emptyFilter && maintainerFilter.length > 0){
            const isFlywheelSupported = maintainerFilter.includes('Flywheel');
            const isThirdPartySupported = maintainerFilter.includes('Third Party');
            const isMaintainedByFlywheel = gear.maintainer.includes('support@flywheel.io');

            if(isFlywheelSupported && isMaintainedByFlywheel){
              return true
            }else if (isThirdPartySupported && !isMaintainedByFlywheel){
              return true
            }else{
              return false
            }
        }
        
        return false
      }
    });

    if(this.filters.text.length > 0 && this.filters.text[0].length > 0){
      list.filter(gear => {
          let suite = gear?.custom?.flywheel?.suite ?? null;
          let label = this.filters.text[0].toLowerCase();
          let labelMatch = gear.label.toLowerCase().includes(label);
          let nameMatch = gear.name.toLowerCase().includes(label);
          let descriptionMatch = gear.description.toLowerCase().includes(label);
          let suiteMatch = suite ? suite.toLowerCase().includes(label) : false;
          return labelMatch || nameMatch || descriptionMatch || suiteMatch;
      })
    }
    return list;
  }

  getAllTags(): FilterValues {
    let functions: Set<string> = new Set();
    let modalities: Set<string> = new Set();
    let organs:  Set<string> = new Set();
    let species: Set<string> = new Set();
    let therapeuticAreas: Set<string> = new Set();
    let suites: Set<string> = new Set();
    let gearMaintainer: Set<string> = new Set();

    (this.gears ?? []).forEach((gear) => {
      if (gear.custom && gear.custom.flywheel && gear.custom.flywheel.classification) {
        functions = new Set([...functions, ...(gear.custom.flywheel.classification.function || [])]);
        modalities = new Set([...modalities, ...(gear.custom.flywheel.classification.modality || [])]);
        organs = new Set([...organs, ...(gear.custom.flywheel.classification.organ || [])]);
        species = new Set([...species, ...(gear.custom.flywheel.classification.species || [])]);
        therapeuticAreas = new Set([...therapeuticAreas, ...(gear.custom.flywheel.classification.therapeutic_area || [])]);
        // gearMaintainer = new Set([...gearMaintainer, ...(gear.custom.flywheel.classification.therapeutic_area || [])]);
      }
      if (gear.custom && gear.custom.flywheel && gear.custom.flywheel.suite) {
        suites.add(gear.custom.flywheel.suite);
      }
    });
    
    gearMaintainer = new Set([...gearMaintainer, 'Flywheel', 'Third Party']);
    return {
      supported_by: Array.from(gearMaintainer).sort(),
      function: Array.from(functions).sort(),
      modality: Array.from(modalities).sort(),
      organ: Array.from(organs).sort(),
      species: Array.from(species).sort(),
      therapeutic_area: Array.from(therapeuticAreas).sort(),
      suites: Array.from(suites).sort(),
      text: []
    };
  }


}
