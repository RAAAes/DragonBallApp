import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router'; 
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonIcon, IonList, IonSelect, IonSelectOption, IonListHeader, IonToggle } from '@ionic/angular/standalone';
import { DragonballService } from '../../services/dragonball';
import { addIcons } from 'ionicons';
import { saveOutline, createOutline } from 'ionicons/icons';

@Component({
  selector: 'app-character-create',
  templateUrl: './character-create.page.html',
  styleUrls: ['./character-create.page.scss'],
  standalone: true,
  imports: [IonList, CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonItem, IonInput, IonTextarea, IonButton, IonIcon, IonSelect, IonSelectOption, IonListHeader, IonLabel, IonToggle]
})
export class CharacterCreatePage implements OnInit {

  private dragonballService = inject(DragonballService);
  private navCtrl = inject(NavController);
  private route = inject(ActivatedRoute); 

  public nuevoPersonaje: any = {
    name: '',
    race: '',
    gender: '',
    ki: '',
    maxKi: '', 
    image: '',
    description: '',
    affiliation: '',
    originPlanet: {
      name: '',
      description: '',
      image: '',
      isDestroyed: false
    }
  };

  public isEditMode = false; 
  private characterIdToEdit: number | null = null; 

  constructor() {
    addIcons({ saveOutline, createOutline });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      
      if (id) {
        this.isEditMode = true;
        this.characterIdToEdit = Number(id); 

        this.dragonballService.getCharacterById(id).subscribe(personaje => {
          if (personaje) {
            this.nuevoPersonaje = { ...personaje }; 
            if (!this.nuevoPersonaje.originPlanet) {
              this.nuevoPersonaje.originPlanet = {
                name: '',
                description: '',
                image: '',
                isDestroyed: false
              };
            }
          }
        });
      }
    });
  }

  guardar() {
    if (this.isEditMode && this.characterIdToEdit) {
      this.dragonballService.updateCharacter(this.characterIdToEdit, this.nuevoPersonaje);
    } else {
      this.dragonballService.addCharacter(this.nuevoPersonaje);
    }
    
    this.navCtrl.back();
  }
}