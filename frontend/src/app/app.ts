import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from './components/encabezado/encabezado';
import { PiePagina } from './components/pie-pagina/pie-pagina';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Encabezado, RouterOutlet, PiePagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}