import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './pages/header/header';
import { Start } from './pages/start/start';
import { Feature } from './pages/feature/feature';
import { About } from './pages/about/about';
import { Pricing } from './pages/pricing/pricing';
import { Ccontact } from './pages/ccontact/ccontact';
import { Footer } from './pages/footer/footer';
import { EmployeeBonusform } from './pages/employee-bonusform/employee-bonusform';

@Component({
  imports: [RouterOutlet, Header, Start, Feature, About, Pricing, Ccontact, Footer, EmployeeBonusform],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('LMS_project');
}
