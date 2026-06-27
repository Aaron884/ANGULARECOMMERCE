import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbbar } from "./navbbar/navbbar";
import { Carousel } from "./carousel/carousel";
import { Accordian } from './accordian/accordian';
import { Grid } from "./grid/grid";
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ang');
}
