import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard-wrapper',
  templateUrl: './dashboard-wrapper.component.html',
  styleUrls: ['./dashboard-wrapper.component.scss']
})
export class DashboardWrapperComponent implements OnInit {
  color = "red";
  bgColor = "green";

  updatecolor() {
    this.color = "blue";
    this.bgColor = "red";
  }
  

  condition = true;


  constructor() { }

  ngOnInit(): void {
  }

}
