import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { Voter } from './models/voter';
import { VoterService } from './services/voter.service';
import { normalizeBackendVoter, NormalizedVoter } from './utils/normalize-voter';
import { map } from 'rxjs/operators';
import { HeaderComponent } from './components/header/header.component';
import { StatsCardsComponent } from './components/stats-cards/stats-cards.component';
import { FiltersComponent } from './components/filters/filters.component';
import { VoterListComponent } from './components/voter-list/voter-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, StatsCardsComponent, FiltersComponent, VoterListComponent, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  allVoters: NormalizedVoter[] = [];
  filteredVoters: NormalizedVoter[] = [];
  title = 'Fix-nagarsevak-ui';
  isScroll = false;
  constructor(private voterService: VoterService) { }

  ngOnInit(): void {
    this.voterService.getVoters()
      .pipe(
        // map raw backend objects to a normalized shape
        map((list: any[]): NormalizedVoter[] => Array.isArray(list) ? list.map(normalizeBackendVoter) : [])
      )
      .subscribe(data => {
        console.log(data);
        this.allVoters = data || [];
        this.filteredVoters = [...this.allVoters];
      }, () => {
        console.error('Failed to fetch voters in AppComponent');
        this.allVoters = [];
        this.filteredVoters = [];
      });
  }

  onFiltersApplied(filters: any) {
    this.filteredVoters = this.allVoters.filter(v => {
      if (filters.search && !v.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      if (filters.epicNo) {
        const epic = v?.epicNo ?? '';
        if (!epic.toLowerCase().includes(String(filters.epicNo).toLowerCase())) {
          return false;
        }
      }
      if (filters.age && v.age !== filters.age) {
        return false;
      }
      return true;
    });
  }
}
