import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from "@ionic/angular/standalone";


@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  imports: [IonCardContent, IonCardTitle, IonCard, IonCardHeader],
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
