import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonCardHeader, IonInput, IonCardTitle, IonButton, IonCardContent, IonCardSubtitle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
  imports: [IonCardSubtitle, IonCardContent, IonButton, IonCardTitle, IonInput, IonCardHeader, IonCard, RouterLink ],
})
export class SignupComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
