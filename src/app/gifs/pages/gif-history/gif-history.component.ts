import { GifsService } from 'src/app/gifs/services/gifs.service';
import { Component, computed, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifListComponent } from "../../components/gif-list/gif-list.component";

@Component({
  selector: 'app-gif-history',
  templateUrl: './gif-history.component.html',
  imports: [GifListComponent]
})
export default class GifHistoryComponent implements OnInit {

  GifsService = inject(GifsService);
  gifsStorage: any;

  // Forma 1 de acceder a los valores de la ruta
  query = inject(ActivatedRoute).params.subscribe((params) => {
    console.log(params);
  });

  // Forma 2 de acceder a los valores de la ruta
  query2 = toSignal(
    inject(ActivatedRoute).params.pipe(map((params) => params['query']))
  );

  gifsByKey = computed(() => {
    return this.GifsService.getHistoryGifs(this.query2());
  })

  constructor() { }

  ngOnInit() {
  }

}
