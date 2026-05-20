import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Perfil } from './components/perfil/perfil';

@Component({
  selector: 'app-root',
  imports: [Header, Perfil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'perfil-estudiantil';
}