import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list.component';
import { GifsService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page.component',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',
})
export default class SearchPageComponent {
  gifService = inject(GifsService);
  gifs = signal<Gif[]>([]);

  // Método para manejar la búsqueda de GIFs (se rellena con la señal)
  onSearch(query: string): void {
    this.gifService.searchGifs(query).subscribe(resp => {
      this.gifs.set(resp);
      console.log(this.gifService.searchHistory());
      console.log(this.gifService.searchHistoryKeys());
    });
  }

}
