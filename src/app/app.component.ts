import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';
import { DragonballService } from './services/dragonball'; // Asegúrate de que la ruta y el nombre coincidan con tu archivo

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonMenuToggle, IonItem, IonLabel, IonRouterOutlet, IonHeader, IonToolbar, IonTitle, RouterLink],
})
export class AppComponent {
  
  // Inyectamos nuestro servicio
  public dragonballService = inject(DragonballService);

  constructor() {
    //Cargamos los personajes de la API apenas arranca la app
    this.dragonballService.loadCharacters();
  }

  // Función para cambiar la saga desde el menú lateral
  cambiarSaga(nombreSaga: string) {
    this.dragonballService.currentSaga.set(nombreSaga);
  }
}