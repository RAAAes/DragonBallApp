import { of } from 'rxjs';
import { map } from 'rxjs/operators'; 
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, computed } from '@angular/core';
import { Character, CharacterResponse } from '../model/dragonball.model';

@Injectable({
  providedIn: 'root'
})
export class DragonballService {

  private http = inject(HttpClient);
  private baseUrl = 'https://api-dragon-ball.saosl.com/api';

  //Signal con TODOS los personajes (ahora pediremos hasta 100)
  public characters = signal<Character[]>([]);

  // Diccionario de sagas con los IDs de personajes que pertenecen a cada una
public sagasDiccionary = [
  { name: 'Todas las Sagas', ids: [] },
  { name: 'Dragon Ball (Original)', ids: [1, 10] }, 
  { name: 'DBZ: Saga Saiyan', ids: [1, 2, 4, 10] },  
  { name: 'DBZ: Saga de Freezer', ids: [1, 2, 4, 5, 10] }, 
  { name: 'DBZ: Saga de Cell', ids: [1, 2, 3, 4, 6, 9, 10] }, // Entran Gohan (3), Cell (6) y Trunks (9)
  { name: 'DBZ: Saga de Majin Buu', ids: [1, 2, 3, 4, 9, 10] },
  { name: 'Dragon Ball GT', ids: [1, 2, 3, 4, 9, 10] },
  { name: 'DB Super: Torneo del Poder', ids: [1, 2, 3, 4, 8, 9, 10] }, // Entra Jiren (ID 8)
  { name: 'Películas y Especiales', ids: [7] } // Broly (ID 7)
];

  //Signal que guarda qué saga está activa actualmente
  public currentSaga = signal<string>('Todas las Sagas');

  public filteredCharacters = computed(() => {
    const sagaSeleccionada = this.currentSaga();
    const todosLosPersonajes = this.characters();

    if (sagaSeleccionada === 'Todas las Sagas') {
      return todosLosPersonajes;
    }

    // Buscamos qué IDs pertenecen a la saga actual
    const saga = this.sagasDiccionary.find(s => s.name === sagaSeleccionada);
    const idsPermitidos = saga ? saga.ids : [];

    // Filtramos la lista para devolver solo los que estén en esa saga
    return todosLosPersonajes.filter(personaje => idsPermitidos.includes(personaje.id));
  });

  //la petición para traer hasta 100 personajes 
  loadCharacters(): void {
    this.http.get<CharacterResponse>(`${this.baseUrl}/personajes`)
      .subscribe( response => {
        this.characters.set(response.data);
      });
  }

  getCharacterById(id: string | number) {
    const numericId = Number(id);

    if (numericId > 1000000) {
      const personajeLocal = this.characters().find(char => String(char.id) === String(id));
      return of(personajeLocal); 
    }

    // Cambiamos 'characters' por 'personajes' y manejamos el objeto .data
    return this.http.get<any>(`${this.baseUrl}/personajes/${id}`).pipe(
      map(response => response.data)
    );
  }


  addCharacter(newChar: any) {
    this.http.post<any>(`${this.baseUrl}/personajes`, newChar).subscribe({
      next: (response) => {
        
        const personajeCreado = response.data ? response.data : response;
        this.characters.update(list => [personajeCreado, ...list]);
        console.log('¡Personaje creado con éxito!', personajeCreado);
      },
      error: (err) => {
      
        console.error(' Falló el POST:', err.error); 
      }
    });
  }

  updateCharacter(id: number, updatedData: any) {

    const personajeListoParaEditar = {
      ...updatedData,
      originPlanet: updatedData.originPlanet || {
        name: "Desconocido",
        description: "Planeta de origen no especificado.",
        image: "https://dragonball-api.com/planets/earth.webp",
        isDestroyed: false
      }
    };

    this.http.put<any>(`${this.baseUrl}/personajes/${id}`, personajeListoParaEditar).subscribe({
      next: () => {
        this.characters.update(list => 
          list.map(p => p.id === id ? { ...p, ...personajeListoParaEditar } : p)
        );
        console.log(`¡Personaje ${id} actualizado!`);
      },
      error: (err) => console.error('Falló el PUT:', err.error)
    });
  }

 
  deleteCharacter(id: number) {
    
    this.http.delete(`${this.baseUrl}/personajes/${id}`).subscribe({
      next: () => {
        
        this.characters.update(list => list.filter(p => p.id !== id));
        console.log(`¡Personaje ${id} eliminado para siempre!`);
      },
      error: (err) => {
        console.error('Error al borrar el personaje:', err);
      }
    });
  }

}