import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from "@ionic/angular/standalone";

@Component({
  selector: 'app-rules',
  templateUrl: './rules.component.html',
  styleUrls: ['./rules.component.scss'],
  imports: [IonCardContent, IonCardTitle, IonCardHeader, IonCard],
})
export class RulesComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
