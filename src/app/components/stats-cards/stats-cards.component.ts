import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Voter } from '../../models/voter';
import { NormalizedVoter } from '../../utils/normalize-voter';

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-cards.component.html',
  styleUrls: ['./stats-cards.component.scss']
})
export class StatsCardsComponent implements OnChanges {

  @Input() voters: NormalizedVoter[] = [];

  stats = [
    { value: 0, label: 'एकूण मतदार' },
    { value: 0, label: 'पुरुष' },
    { value: 0, label: 'महिला' },
    { value: 0, label: 'सरासरी वय' }
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['voters']) {
      this.recomputeStats();
    }
  }

  private recomputeStats() {
    const list = this.voters || [];
    const total = list.length;
    const male = list.filter(v => v.gender === 'पुरुष').length;
    const female = list.filter(v => v.gender === 'महिला').length;
    const avgAge = total ? Math.round(list.reduce((s, v) => s + (v.age || 0), 0) / total) : 0;

    this.stats = [
      { value: total, label: 'एकूण मतदार' },
      { value: male, label: 'पुरुष' },
      { value: female, label: 'महिला' },
      { value: avgAge, label: 'सरासरी वय' }
    ];
  }
}
