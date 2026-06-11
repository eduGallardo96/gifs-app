import { Component, OnInit } from '@angular/core';
import { environment } from '@environments/environment';

@Component({
  selector: 'gifs-side-menu-header',
  templateUrl: './side-menu-header.component.html',
  styleUrls: ['./side-menu-header.component.css']
})
export class SideMenuHeaderComponent implements OnInit {

  envs = environment;

  constructor() { }

  ngOnInit() {
  }

}
