import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root',
})


export class Products {
    private products: Product[] = [
    {
      id: 1,
      nombre: 'Guardian X1',
      descripcion: 'Patrullaje autónomo y detección avanzada.',
      imagen: '/img/drone1.jpg'
    },
      {
      id: 2,
      nombre: 'Sentinel Pro',
      descripcion: 'Rango extendido y visión nocturna.',
      imagen: '/img/drone2.jpg'
      },
    {
      id: 3,
      nombre: 'Hawk Vision',
      descripcion: 'Análisis térmico y detección de anomalías.',
      imagen: '/img/drone3.jpg'
    },
    {
      id: 4,
      nombre: 'Hunter One',
      descripcion: 'Búsqueda y monitoreo autónomo para entornos complejos',
      imagen: '/img/drone4.jpg'
    } 
  ]
  constructor() { }
  getProducts(): Product[] {
    return this.products;
  }
}
