import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Router, RouterLink } from '@angular/router'; 
import { IonCard, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Character } from '../../model/dragonball.model';
import { DragonballService } from '../../services/dragonball'; 
import { addIcons } from 'ionicons';
import { trashOutline, pencilOutline } from 'ionicons/icons';

@Component({
  selector: 'app-character-card',
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.scss'],
  standalone: true,
  imports: [CommonModule, IonCard, RouterLink, IonButton, IonIcon]
})
export class CharacterCardComponent {
  public character = input.required<Character>();
  
  private dragonballService = inject(DragonballService);
  private router = inject(Router); 

  constructor() {
    addIcons({ trashOutline, pencilOutline });
  }

  irAEditar(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    
    this.router.navigate(['/character-create'], { queryParams: { id: this.character().id } });
  }

  borrarPersonaje(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.dragonballService.deleteCharacter(this.character().id);
  }
}