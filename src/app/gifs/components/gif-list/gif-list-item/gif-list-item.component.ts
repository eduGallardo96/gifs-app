import { Component, input, OnInit } from '@angular/core';

@Component({
  selector: 'gif-list-item',
  templateUrl: './gif-list-item.component.html',
  styleUrls: ['./gif-list-item.component.css']
})
export class GifListItemComponent implements OnInit {

  imageUrl = input.required<string>();

  constructor() { }

  ngOnInit() {}

}
