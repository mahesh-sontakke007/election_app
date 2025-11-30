import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  profileName = 'लक्ष्मीकांत उर्फ बाळू भीमराव कदम';
  tag = 'भावी नगरसेवक';
  missionYear = '2025';
  prabhagNo = '02';
}
