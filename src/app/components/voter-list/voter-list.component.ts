import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-voter-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './voter-list.component.html',
  styleUrls: ['./voter-list.component.scss']
})
export class VoterListComponent implements OnChanges {

  @Input() voters: any[] = [];

  pageSize = 20;
  currentPage = 1;
  totalPages = 1;
  pagedVoters: any[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['voters']) {
      this.currentPage = 1;
      this.computePages();
    }
  }

  private computePages() {
    const total = this.voters?.length || 0;
    this.totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    this.currentPage = Math.min(this.currentPage, this.totalPages);
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedVoters = (this.voters || []).slice(start, start + this.pageSize);
    console.log(this.pagedVoters);
  }

  goToPage(n: number) {
    if (n < 1 || n > this.totalPages) return;
    this.currentPage = n;
    this.computePages();
  }

  next() { this.goToPage(this.currentPage + 1); }
  prev() { this.goToPage(this.currentPage - 1); }
}
