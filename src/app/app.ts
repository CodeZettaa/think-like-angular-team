import { Component } from '@angular/core';
import { Login } from './login/login';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [Login]
})
export class App {


}

