import { Component } from '@angular/core';
import { Start } from '../start/start';

@Component({
  imports: [Start, Start],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
