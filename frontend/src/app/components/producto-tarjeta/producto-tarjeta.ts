import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/producto';
import { EstadoStockPipe } from '../../pipes/estado-stock-pipe';

@Component({
  selector: 'app-producto-tarjeta',
  imports: [CurrencyPipe, EstadoStockPipe],
  templateUrl: './producto-tarjeta.html',
  styleUrl: './producto-tarjeta.css'
})
export class ProductoTarjeta {

  producto = input.required<Producto>();
  verDetalle = output<string>();

}