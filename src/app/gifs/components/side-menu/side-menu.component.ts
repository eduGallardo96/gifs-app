import { Component, OnInit } from '@angular/core';
import { SideMenuHeaderComponent } from "./side-menu-header/side-menu-header.component";
import { SideMenuOptionsComponent } from "./side-menu-options/side-menu-options.component";

@Component({
  selector: 'gifs-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.css'],
  imports: [SideMenuHeaderComponent, SideMenuOptionsComponent]
})
export class SideMenuComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
