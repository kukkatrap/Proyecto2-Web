import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';
import { ProductoCard } from '../../components/producto-card/producto-card';
@Component({
  selector: 'app-productos',
  imports: [ProductoCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})

export class Productos { productos: Producto[] = [
  {
      id: 1,
      nombre: 'SuperGirl',
      precio: 15000,
      descripcion: '24 Jun 2026',
      imagen: 'SuperGirl.webp'
    },
    {
      id: 2,
      nombre: 'The Odyssey',
      precio: 28000,
      descripcion: '16 Jul 2026',
      imagen: 'TheOdyssey.jpg'
    },
    {
      id: 3,
      nombre: 'Spider-Man Brand New Day',
      precio: 30000,
      descripcion: '29 Jul 2026',
      imagen: 'SpiderMan.jpg'
    },
    {
      id: 4,
      nombre: 'The Hunger Games: Sunrise on the Reaping',
      precio: 17000,
      descripcion: '19 Nov 2026',
      imagen: 'LosJuegosDelHambre.jpg'
    },
    {
      id: 5,
      nombre: 'Avengers: Doomsday',
      precio: 38000,
      descripcion: '17 Dic 2026',
      imagen: 'avengers-doomsday_2lkvs30c_grande.jpg'
    },
    {
      id: 6,
      nombre: 'Dune: Part Three',
      precio: 38000,
      descripcion: '17 Dic 2026',
      imagen: 'Dune.webp'
    } 
  ];
  mensajeCarrito: string = '';

  onAgregar(producto: Producto): void {
    this.mensajeCarrito = `✅ "${producto.nombre}" agregado al carrito`;
  }
  

}