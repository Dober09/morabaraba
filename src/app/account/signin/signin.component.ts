import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCardHeader, IonCard, IonCardTitle, IonCardSubtitle, IonCardContent, IonInput, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss'],
  imports: [
    IonButton,
    IonInput,
    IonCardContent, IonCardSubtitle, IonCardTitle, IonCard, IonCardHeader,RouterLink ],
})
export class SigninComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
