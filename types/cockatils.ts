// Interface pour un ingrédient avec sa mesure
export interface Ingredient {
  name: string;
  measure: string | null;
}

// Interface pour les instructions dans différentes langues
export interface Instructions {
  en: string;
  es?: string | null;
  de?: string | null;
  fr?: string | null;
  it?: string | null;
  zhHans?: string | null;
  zhHant?: string | null;
}

// Interface pour un cocktail individuel
export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strDrinkAlternate?: string | null;
  strTags?: string | null;
  strVideo?: string | null;
  strCategory: string;
  strIBA?: string | null;
  strAlcoholic: string;
  strGlass: string;
  strInstructions: string;
  strInstructionsES?: string | null;
  strInstructionsDE?: string | null;
  strInstructionsFR?: string | null;
  strInstructionsIT?: string | null;
  strInstructionsZH_HANS?: string | null;
  strInstructionsZH_HANT?: string | null;
  strDrinkThumb: string;
  strIngredient1?: string | null;
  strIngredient2?: string | null;
  strIngredient3?: string | null;
  strIngredient4?: string | null;
  strIngredient5?: string | null;
  strIngredient6?: string | null;
  strIngredient7?: string | null;
  strIngredient8?: string | null;
  strIngredient9?: string | null;
  strIngredient10?: string | null;
  strIngredient11?: string | null;
  strIngredient12?: string | null;
  strIngredient13?: string | null;
  strIngredient14?: string | null;
  strIngredient15?: string | null;
  strMeasure1?: string | null;
  strMeasure2?: string | null;
  strMeasure3?: string | null;
  strMeasure4?: string | null;
  strMeasure5?: string | null;
  strMeasure6?: string | null;
  strMeasure7?: string | null;
  strMeasure8?: string | null;
  strMeasure9?: string | null;
  strMeasure10?: string | null;
  strMeasure11?: string | null;
  strMeasure12?: string | null;
  strMeasure13?: string | null;
  strMeasure14?: string | null;
  strMeasure15?: string | null;
  strImageSource?: string | null;
  strImageAttribution?: string | null;
  strCreativeCommonsConfirmed?: string | null;
  dateModified?: string | null;
}

// Interface pour la réponse complète de l'API
export interface CocktailsResponse {
  drinks: Cocktail[];
}

// Interface simplifiée pour l'affichage dans votre app
export interface SimplifiedCocktail {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  ingredients: Ingredient[];
  instructions: Instructions;
  glass: string;
  alcoholic: boolean;
}