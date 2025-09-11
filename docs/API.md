# API Documentation

## TheCocktailDB API Integration

This document describes how the Cocktaylz app integrates with TheCocktailDB API.

### Base URL
```
https://www.thecocktaildb.com/api/json/v1/1/
```

### Endpoints Used

#### Random Cocktail
```http
GET /random.php
```

**Description**: Fetches a random cocktail from the database.

**Response Example**:
```json
{
  "drinks": [
    {
      "idDrink": "11007",
      "strDrink": "Margarita",
      "strDrinkAlternate": null,
      "strTags": "IBA,ContemporaryClassic",
      "strVideo": null,
      "strCategory": "Ordinary Drink",
      "strIBA": "Contemporary Classics",
      "strAlcoholic": "Alcoholic",
      "strGlass": "Cocktail glass",
      "strInstructions": "Rub the rim of the glass with the lime slice...",
      "strDrinkThumb": "https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg",
      "strIngredient1": "Tequila",
      "strIngredient2": "Triple sec",
      "strIngredient3": "Lime juice",
      "strIngredient4": "Salt",
      "strMeasure1": "1 1/2 oz",
      "strMeasure2": "1/2 oz",
      "strMeasure3": "1 oz",
      "strMeasure4": null,
      // ... up to strIngredient15 and strMeasure15
    }
  ]
}
```

### Data Transformation

The app transforms the API response into a simplified interface:

#### Original API Structure
```typescript
interface Cocktail {
  idDrink: string;
  strDrink: string;
  strCategory: string;
  strDrinkThumb: string;
  strInstructions: string;
  strTags?: string | null;
  strGlass: string;
  strAlcoholic: string;
  strIngredient1?: string | null;
  strMeasure1?: string | null;
  // ... up to 15 ingredients and measures
}
```

#### Simplified App Structure
```typescript
interface SimplifiedCocktail {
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

interface Ingredient {
  name: string;
  measure: string | null;
}
```

### Transformation Logic

```typescript
const transformCocktailData = (cocktail: Cocktail): SimplifiedCocktail => {
  // Extract ingredients (1-15)
  const ingredients: Ingredient[] = Array.from({ length: 15 }, (_, i) => i + 1)
    .map(i => ({
      name: cocktail[`strIngredient${i}` as keyof Cocktail] as string,
      measure: cocktail[`strMeasure${i}` as keyof Cocktail] as string || null
    }))
    .filter(ing => ing.name);

  return {
    id: cocktail.idDrink,
    title: cocktail.strDrink,
    category: cocktail.strCategory,
    image: cocktail.strDrinkThumb,
    description: cocktail.strInstructions,
    tags: cocktail.strTags ? cocktail.strTags.split(',').map(tag => tag.trim()) : [],
    ingredients,
    instructions: { en: cocktail.strInstructions },
    glass: cocktail.strGlass,
    alcoholic: cocktail.strAlcoholic === 'Alcoholic'
  };
};
```

### Error Handling

```typescript
const fetchRandomCocktail = async (): Promise<SimplifiedCocktail[]> => {
  try {
    const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/random.php');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: CocktailsResponse = await response.json();
    
    if (!data.drinks || data.drinks.length === 0) {
      throw new Error('No cocktails found');
    }
    
    return data.drinks.map(transformCocktailData);
  } catch (error) {
    console.error('Failed to fetch cocktail:', error);
    throw error;
  }
};
```

### Rate Limiting

TheCocktailDB has the following limits:
- **Free tier**: 100 requests per day
- **Test environment**: Unlimited for development

### Caching Strategy

The app implements basic caching:
- **Image caching**: Handled by Expo Image
- **Data caching**: Currently none (future enhancement)

### Future API Enhancements

Planned integrations:
1. **Search by name**: `/search.php?s={name}`
2. **Search by ingredient**: `/filter.php?i={ingredient}`
3. **Category listing**: `/list.php?c=list`
4. **Glass types**: `/list.php?g=list`

### API Response Validation

```typescript
const validateCocktailResponse = (data: any): data is CocktailsResponse => {
  return (
    data &&
    Array.isArray(data.drinks) &&
    data.drinks.every((drink: any) => 
      typeof drink.idDrink === 'string' &&
      typeof drink.strDrink === 'string' &&
      typeof drink.strDrinkThumb === 'string'
    )
  );
};
```

### Network Configuration

```typescript
const API_CONFIG = {
  baseURL: 'https://www.thecocktaildb.com/api/json/v1/1/',
  timeout: 10000,
  retries: 3,
  retryDelay: 1000,
};
```

### Usage Examples

#### Fetch Random Cocktail
```typescript
import { useEffect, useState } from 'react';

const useCocktails = () => {
  const [cocktails, setCocktails] = useState<SimplifiedCocktail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCocktails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchRandomCocktail();
      setCocktails(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCocktails();
  }, []);

  return { cocktails, loading, error, refetch: fetchCocktails };
};
```

### Testing

API integration is tested with:
- Mock responses for unit tests
- Network simulation for integration tests
- Error scenario testing

```typescript
// Mock for testing
const mockCocktailResponse: CocktailsResponse = {
  drinks: [
    {
      idDrink: "11007",
      strDrink: "Margarita",
      strCategory: "Ordinary Drink",
      // ... rest of mock data
    }
  ]
};
```
