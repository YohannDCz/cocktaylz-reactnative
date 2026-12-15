import type { Cocktail, CocktailsResponse, Ingredient, SimplifiedCocktail } from '@/types/cocktail';

export const RANDOM_COCKTAIL_URL = 'https://www.thecocktaildb.com/api/json/v1/1/random.php';
export const DEFAULT_BATCH_SIZE = 5;
const MAX_INGREDIENTS = 15;

export const ALCOHOLIC_LABEL = 'Alcoholic';
export const NON_ALCOHOLIC_LABEL = 'Non-alcoholic';

export function alcoholLabel(alcoholic: boolean): string {
  return alcoholic ? ALCOHOLIC_LABEL : NON_ALCOHOLIC_LABEL;
}

function clean(value: string | null | undefined): string {
  return value?.trim() ?? '';
}

function parseTags(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return unique(raw.split(',').map((tag) => tag.trim()).filter(Boolean));
}

function parseIngredients(cocktail: Cocktail): Ingredient[] {
  const ingredients: Ingredient[] = [];
  for (let i = 1; i <= MAX_INGREDIENTS; i++) {
    const name = clean(cocktail[`strIngredient${i}` as keyof Cocktail]);
    if (!name) continue;
    const measure = clean(cocktail[`strMeasure${i}` as keyof Cocktail]);
    ingredients.push({ name, measure: measure || null });
  }
  return ingredients;
}

/** Maps a raw TheCocktailDB drink to the shape the app renders. */
export function toSimplifiedCocktail(cocktail: Cocktail): SimplifiedCocktail {
  const instructions = clean(cocktail.strInstructions);
  return {
    id: cocktail.idDrink,
    title: clean(cocktail.strDrink),
    category: clean(cocktail.strCategory),
    image: cocktail.strDrinkThumb,
    instructions,
    tags: parseTags(cocktail.strTags),
    ingredients: parseIngredients(cocktail),
    glass: clean(cocktail.strGlass),
    alcoholic: cocktail.strAlcoholic === ALCOHOLIC_LABEL,
  };
}

export function unique<T>(values: T[]): T[] {
  return Array.from(new Set(values));
}

export function dedupeById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

/**
 * The free API only returns one random drink per call, so we fire several in parallel.
 * Failed calls are skipped so one bad response doesn't blank the whole list.
 */
export async function fetchRandomCocktails(
  count = DEFAULT_BATCH_SIZE,
  fetchFn: typeof fetch = fetch,
): Promise<SimplifiedCocktail[]> {
  const results = await Promise.allSettled(
    Array.from({ length: count }, async () => {
      const response = await fetchFn(RANDOM_COCKTAIL_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const body = (await response.json()) as CocktailsResponse;
      return body.drinks ?? [];
    }),
  );

  const drinks = results.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
  if (drinks.length === 0 && results.some((result) => result.status === 'rejected')) {
    throw new Error('Could not load cocktails');
  }
  return dedupeById(drinks.map(toSimplifiedCocktail));
}

/** Every value a cocktail can be filtered on from the filter modal. */
export function filterableValues(cocktail: SimplifiedCocktail): string[] {
  return [
    cocktail.category,
    ...cocktail.tags,
    ...cocktail.ingredients.map((ingredient) => ingredient.name),
    cocktail.glass,
    alcoholLabel(cocktail.alcoholic),
  ].filter(Boolean);
}

export function matchesSearch(cocktail: SimplifiedCocktail, search: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) return true;
  return [cocktail.title, cocktail.instructions, ...filterableValues(cocktail)].some((value) =>
    value.toLowerCase().includes(query),
  );
}

export function matchesTags(cocktail: SimplifiedCocktail, selectedTags: string[]): boolean {
  if (selectedTags.length === 0) return true;
  const values = filterableValues(cocktail);
  return selectedTags.some((tag) => values.includes(tag));
}

export function filterCocktails(
  cocktails: SimplifiedCocktail[],
  search: string,
  selectedTags: string[],
): SimplifiedCocktail[] {
  return cocktails.filter(
    (cocktail) => matchesSearch(cocktail, search) && matchesTags(cocktail, selectedTags),
  );
}

export interface FilterGroup {
  title: string;
  values: string[];
}

/** Builds the sections of the filter modal, each with sorted, de-duplicated values. */
export function buildFilterGroups(cocktails: SimplifiedCocktail[]): FilterGroup[] {
  const group = (title: string, pick: (cocktail: SimplifiedCocktail) => string[]): FilterGroup => ({
    title,
    values: unique(cocktails.flatMap(pick).filter(Boolean)).sort((a, b) => a.localeCompare(b)),
  });

  return [
    group('Categories', (c) => [c.category]),
    group('Tags', (c) => c.tags),
    group('Ingredients', (c) => c.ingredients.map((ingredient) => ingredient.name)),
    group('Glass', (c) => [c.glass]),
    group('Alcohol', (c) => [alcoholLabel(c.alcoholic)]),
  ].filter((g) => g.values.length > 0);
}
