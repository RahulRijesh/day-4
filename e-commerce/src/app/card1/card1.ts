import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card1',
  imports: [],
  templateUrl: './card1.html',
  styleUrl: './card1.css',
})
export class Card1 {
  @Input() product:any;
}
