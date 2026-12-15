import {
  buildFilterGroups,
  dedupeById,
  fetchRandomCocktails,
  filterCocktails,
  matchesSearch,
  matchesTags,
  RANDOM_COCKTAIL_URL,
  toSimplifiedCocktail,
} from '@/lib/cocktails';
import { cocktail, rawCocktail, virginMojito } from '@/test-utils/fixtures';

describe('toSimplifiedCocktail', () => {
  it('maps the API fields and trims values', () => {
    expect(toSimplifiedCocktail(rawCocktail())).toEqual({
      id: '11007',
      title: 'Margarita',
      category: 'Ordinary Drink',
      image: 'https://example.com/margarita.jpg',
      instructions: 'Rub the rim of the glass with the lime slice.',
      tags: ['IBA', 'ContemporaryClassic'],
      ingredients: [
        { name: 'Tequila', measure: '1 1/2 oz' },
        { name: 'Triple sec', measure: '1/2 oz' },
        { name: 'Lime juice', measure: null },
      ],
      glass: 'Cocktail glass',
      alcoholic: true,
    });
  });

  it('handles missing optional fields', () => {
    const result = toSimplifiedCocktail(
      rawCocktail({
        strTags: null,
        strCategory: null,
        strGlass: null,
        strInstructions: null,
        strAlcoholic: 'Non alcoholic',
        strIngredient1: '  ',
      }),
    );
    expect(result.tags).toEqual([]);
    expect(result.category).toBe('');
    expect(result.glass).toBe('');
    expect(result.instructions).toBe('');
    expect(result.alcoholic).toBe(false);
    expect(result.ingredients.map((i) => i.name)).toEqual(['Triple sec', 'Lime juice']);
  });

  it('drops empty and duplicate tags', () => {
    expect(toSimplifiedCocktail(rawCocktail({ strTags: 'IBA,,IBA, Sour' })).tags).toEqual(['IBA', 'Sour']);
  });
});

describe('dedupeById', () => {
  it('keeps the first item for each id', () => {
    expect(dedupeById([{ id: 'a', n: 1 }, { id: 'b', n: 2 }, { id: 'a', n: 3 }])).toEqual([
      { id: 'a', n: 1 },
      { id: 'b', n: 2 },
    ]);
  });
});

describe('fetchRandomCocktails', () => {
  const ok = (body: unknown) => Promise.resolve({ ok: true, json: () => Promise.resolve(body) } as Response);

  it('fires one request per cocktail and removes duplicates', async () => {
    const fetchFn = jest
      .fn()
      .mockReturnValueOnce(ok({ drinks: [rawCocktail()] }))
      .mockReturnValueOnce(ok({ drinks: [rawCocktail()] }))
      .mockReturnValueOnce(ok({ drinks: [rawCocktail({ idDrink: '2', strDrink: 'Mojito' })] }));

    const result = await fetchRandomCocktails(3, fetchFn);

    expect(fetchFn).toHaveBeenCalledTimes(3);
    expect(fetchFn).toHaveBeenCalledWith(RANDOM_COCKTAIL_URL);
    expect(result.map((c) => c.title)).toEqual(['Margarita', 'Mojito']);
  });

  it('skips failed requests when others succeed', async () => {
    const fetchFn = jest
      .fn()
      .mockReturnValueOnce(Promise.reject(new Error('offline')))
      .mockReturnValueOnce(Promise.resolve({ ok: false, status: 500 } as Response))
      .mockReturnValueOnce(ok({ drinks: [rawCocktail()] }));

    await expect(fetchRandomCocktails(3, fetchFn)).resolves.toHaveLength(1);
  });

  it('throws when every request fails', async () => {
    const fetchFn = jest.fn().mockRejectedValue(new Error('offline'));
    await expect(fetchRandomCocktails(2, fetchFn)).rejects.toThrow('Could not load cocktails');
  });

  it('handles a null drinks list', async () => {
    const fetchFn = jest.fn().mockReturnValue(ok({ drinks: null }));
    await expect(fetchRandomCocktails(2, fetchFn)).resolves.toEqual([]);
  });
});

describe('search and filters', () => {
  const margarita = cocktail();

  it.each([
    ['', true],
    ['marg', true],
    ['MARGARITA', true],
    ['tequila', true],
    ['cocktail glass', true],
    ['shake', true],
    ['iba', true],
    ['alcoholic', true],
    ['  ordinary  ', true],
    ['vodka', false],
  ])('matchesSearch(%p) is %p', (query, expected) => {
    expect(matchesSearch(margarita, query)).toBe(expected);
  });

  it('matches any selected tag, including the alcohol label', () => {
    expect(matchesTags(margarita, [])).toBe(true);
    expect(matchesTags(margarita, ['Tequila'])).toBe(true);
    expect(matchesTags(margarita, ['Mocktail', 'Alcoholic'])).toBe(true);
    expect(matchesTags(virginMojito, ['Non-alcoholic'])).toBe(true);
    expect(matchesTags(virginMojito, ['Alcoholic'])).toBe(false);
  });

  it('combines search and tags', () => {
    const list = [margarita, virginMojito];
    expect(filterCocktails(list, '', [])).toEqual(list);
    expect(filterCocktails(list, 'mint', [])).toEqual([virginMojito]);
    expect(filterCocktails(list, 'mint', ['Alcoholic'])).toEqual([]);
    expect(filterCocktails(list, '', ['Cocktail glass'])).toEqual([margarita]);
  });
});

describe('buildFilterGroups', () => {
  it('returns sorted, de-duplicated values and skips empty groups', () => {
    const groups = buildFilterGroups([
      cocktail(),
      cocktail({ id: '2', tags: ['IBA', 'Sour'], glass: '' }),
      virginMojito,
    ]);

    expect(groups).toEqual([
      { title: 'Categories', values: ['Mocktail', 'Ordinary Drink'] },
      { title: 'Tags', values: ['IBA', 'Sour'] },
      { title: 'Ingredients', values: ['Lime juice', 'Mint', 'Tequila'] },
      { title: 'Glass', values: ['Cocktail glass', 'Highball glass'] },
      { title: 'Alcohol', values: ['Alcoholic', 'Non-alcoholic'] },
    ]);
  });

  it('returns nothing for an empty list', () => {
    expect(buildFilterGroups([])).toEqual([]);
  });
});
