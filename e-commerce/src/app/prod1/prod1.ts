import { Component } from '@angular/core';
import { Card1 } from "../card1/card1";
import { productData } from '../data';

@Component({
  selector: 'app-prod1',
  imports: [Card1],
  templateUrl: './prod1.html',
  styleUrl: './prod1.css',
})
export class Prod1 {
  data= productData;
}
