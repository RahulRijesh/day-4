import { ChangeDetectorRef, Component } from '@angular/core';
import { Itemcard } from "../itemcard/itemcard";
import { ApiService } from '../api-service';
import { Card } from "../card/card";

@Component({
  selector: 'app-items',
  imports: [Itemcard, Card],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {
  data: any[]=[];
  constructor(private apiService: ApiService,private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.apiService.getProducts().subscribe((response: any) => {
      this.data = response;
      this.cdr.detectChanges();
    })
  }
}
