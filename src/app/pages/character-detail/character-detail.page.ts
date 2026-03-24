import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonBadge, IonSpinner } from '@ionic/angular/standalone';
import { DragonballService } from '../../services/dragonball'; 
import { Character } from '../../model/dragonball.model';

@Component({
  selector: 'app-character-detail',
  templateUrl: './character-detail.page.html',
  styleUrls: ['./character-detail.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol, IonBadge, IonSpinner]
})
export class CharacterDetailPage implements OnInit {
  
  private route = inject(ActivatedRoute);
  private dragonballService = inject(DragonballService);

  public character = signal<Character | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.dragonballService.getCharacterById(id).subscribe({
        next: (personaje) => this.character.set(personaje),
        error: (err) => console.error('Error al cargar el personaje', err)
      });
    }
  }
}