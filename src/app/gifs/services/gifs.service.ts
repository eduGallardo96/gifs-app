import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';

const GIF_KEY = 'gifs';

@Injectable({
  providedIn: 'root'
})
export class GifsService {

  private http: HttpClient = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(false);
  private trendingPage = signal(0);

  trendingGifGroup = computed<Gif[][]>(() => {
    const groups = [];

    for(let i = 0; i < this.trendingGifs().length; i +=3) {
      groups.push(this.trendingGifs().slice(i, i + 3));
    }

    return groups;
  })

  // Señal para almacenar el historial de búsquedas
  // Señal computada que depende de searchHistory para obtener las claves
  searchHistory = signal<Record<string, Gif[]>>(this.loadGifsFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  loadTrendingGifs(): void {

    if (this.trendingGifsLoading()) return;

    this.trendingGifsLoading.set(true);

    this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 20,
        offset: this.trendingPage() * 20
      }
    }).subscribe(response => {
      const gifs: Gif[] = GifMapper.mapGiphyItemsToGifs(response.data);

      // Cargar más datos si se hace más scroll del máximo
      this.trendingGifs.update(currentGifs => [
        ...currentGifs,
        ...gifs
      ]);
      this.trendingPage.update(page =>
        page = page + 1
      );
      this.trendingGifsLoading.set(false);
    });
  }

  searchGifs(query: string): Observable<Gif[]> {
    const normalizedQuery = query.trim().toLowerCase();

    return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
      params: {
        api_key: environment.giphyApiKey,
        q: normalizedQuery,
        limit: '20'
      }
    }).pipe(
      map(({ data }) => data),
      map((items) => GifMapper.mapGiphyItemsToGifs(items)),
      tap((gifs) => this.searchHistory.update(history => ({
        ...history,
        [normalizedQuery]: gifs
      })))
    );
  }

  getHistoryGifs(query: string): Gif[] {
    return this.searchHistory()[query] ?? [];
  }

  // Guardar en localStorage valores de búsquedas
  saveGifsToLocalStorage = effect( () => {
    localStorage.setItem(GIF_KEY, JSON.stringify(this.searchHistory()))
  })

  // Cargar valores de búsquedas de localStorage
  loadGifsFromLocalStorage() {
    const gifsFromLocalStorage = localStorage.getItem(GIF_KEY) ?? '[]';
    const gifs = JSON.parse(gifsFromLocalStorage);

    return gifs;
  }

}
