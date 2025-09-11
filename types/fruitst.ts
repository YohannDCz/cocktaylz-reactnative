// Interface pour les informations nutritionnelles
export interface Nutritions {
  calories: number;
  fat: number;
  sugar: number;
  carbohydrates: number;
  protein: number;
}

// Interface pour un fruit
export interface Fruit {
  name: string;
  id: number;
  family: string;
  order: string;
  genus: string;
  nutritions: Nutritions;
}

// Si c'est un tableau de fruits
export interface FruitsResponse {
  fruits: Fruit[];
}