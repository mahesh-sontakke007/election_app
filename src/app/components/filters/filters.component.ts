import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [CommonModule, DropdownModule, FormsModule],
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss']
})
export class FiltersComponent {
  // @ViewChild('focusDiv') focusDiv!: ElementRef;

  // ngAfterViewInit() {
  //   this.focusDiv.nativeElement.focus();
  // }

  @Output() filterChanged = new EventEmitter<any>();

  search = '';
  epicNo = '';
  age: number | null = null;

  genderList = [
    { label: 'सर्व लिंग', value: null },
    { label: 'पुरुष', value: 'पुरुष' },
    { label: 'महिला', value: 'महिला' }
  ];

  colonyList = [
    { label: 'सर्व कॉलनी', value: null },
    { label: 'गावली गल्ली', value: 'gavali' },
    { label: 'आनंद नगर', value: 'anand-nagar' },
  ];

  applyFilters() {
    this.filterChanged.emit({
      search: this.search,
      epicNo: this.epicNo,
      age: this.age
    });
  }
}
