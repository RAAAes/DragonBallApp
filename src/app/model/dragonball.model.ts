//model->asi se llama

export interface CharacterResponse {
  data: Character[];
  meta?:  Meta;
  links?: Links;
}

export interface Character {
  id:          number;
  name:        string;
  ki:          string;
  maxKi:       string;
  race:        string;
  gender:      string;
  description: string;
  image:       string;
  affiliation: string;
  deletedAt:   null | string;
  originPlanet: OriginPlanet; 
  transformations: Transformation[];
}

export interface OriginPlanet {
  id:          number;
  name:        string;
  isDestroyed: boolean;
  description: string;
  image:       string;
  deletedAt:   null | string;
}

export interface Transformation {
  id:    number;
  name:  string;
  image: string;
  ki:    string;
  deletedAt: null | string;
}



export interface Meta {
  totalItems:   number;
  itemCount:    number;
  itemsPerPage: number;
  totalPages:   number;
  currentPage:  number;
}

export interface Links {
  first:    string;
  previous: string;
  next:     string;
  last:     string;
}