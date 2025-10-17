import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent,  IonButton, IonGrid, IonRow, IonCol,  IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { gameControllerOutline, personCircleOutline, readerOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonLabel, IonIcon, IonCol, IonRow, IonButton, IonToolbar, IonTitle, IonContent, RouterLink,
     IonGrid, IonHeader, RouterOutlet ],
})
export class HomePage {
  isModalOpen =false;
  constructor() {
    addIcons({
      gameControllerOutline,
      personCircleOutline,
      readerOutline,
      informationCircleOutline
    });
  }


  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }
}
