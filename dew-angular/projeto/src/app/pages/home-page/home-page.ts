import { Component } from '@angular/core';
import { nav } from '../../components/nav/nav';

@Component({
  selector: 'app-home-page',
  imports: [nav], // Necessário para usar o componente de cabeçalho (nav) dentro do HomePage
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  standalone: true,
})
export class HomePage {}
