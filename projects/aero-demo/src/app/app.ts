import { Component } from '@angular/core';
import { Button } from 'aero';

@Component({
  selector: 'demo-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Button],
})
export class App {
  protected onClickMe() {
    console.log('Button clicked!');
  }
}
