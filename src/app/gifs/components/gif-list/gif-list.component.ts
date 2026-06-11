import { Component, input, Input, OnInit } from '@angular/core';
import { GifListItemComponent } from "./gif-list-item/gif-list-item.component";
import { NgClass } from "../../../../../node_modules/@angular/common/types/_common_module-chunk";
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'gif-list',
  templateUrl: './gif-list.component.html',
  styleUrls: ['./gif-list.component.css'],
  imports: [GifListItemComponent]
})
export class GifListComponent implements OnInit {

  // Obtener mediante Input el array de URLs de las imágenes a mostrar
  // Lo obtiene del padre (TrendingPageComponent) y se lo pasa al hijo (GifListComponent) mediante Input
  // Luego, el GifListComponent se lo pasa a cada GifListItemComponent mediante Input
  gifs = input.required<Gif[]>();

  constructor() { }

  ngOnInit() {}

}
