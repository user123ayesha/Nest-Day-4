import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./component/navbar/navbar";
import { Home } from "./page/home/home";
import { About } from "./page/about/about";
import { Contact } from "./page/contact/contact";
import { Product } from "./page/product/product";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home, About, Contact, Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularpg');
}
