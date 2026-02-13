import { Component, signal } from '@angular/core';
import { RouterLink,RouterLinkActive,RouterOutlet  } from '@angular/router';
import { Mobiles } from './mobiles/mobiles';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Mobiles],
  templateUrl:'./app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('onlinebooking');
}
