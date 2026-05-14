import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./nav/nav";
import { Home } from "./home/home";
import { Products } from "./products/products";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('e-commerce');
}
