import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'app-trending-page',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html',
})
export default class TrendingPageComponent {

  // Servicios se inyectan con el nuevo sistema de inyección de Angular, usando la función inject() dentro de la clase del componente o servicio.
  gifsService = inject(GifsService);

}
