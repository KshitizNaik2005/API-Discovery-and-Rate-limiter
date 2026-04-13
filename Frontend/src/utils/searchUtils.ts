import { Api } from '../data/apis';

export interface SearchResult {
  api: Api;
  score: number;
}

export function searchApis(apis: Api[], query: string): SearchResult[] {
  if (!query.trim()) {
    return apis.map(api => ({ api, score: 0 }));
  }

  const lowerQuery = query.toLowerCase().trim();
  const queryWords = lowerQuery.split(/\s+/);

  const results: SearchResult[] = apis.map(api => {
    let score = 0;

    // Exact name match gets highest score
    if (api.name.toLowerCase().includes(lowerQuery)) {
      score += 100;
    }

    // Description match
    if (api.description.toLowerCase().includes(lowerQuery)) {
      score += 50;
    }

    // Category match
    if (api.category.toLowerCase().includes(lowerQuery)) {
      score += 30;
    }

    // Tag matches
    api.tags.forEach(tag => {
      if (tag.toLowerCase().includes(lowerQuery)) {
        score += 40;
      }
    });

    // Word-by-word matching for intent-based search
    queryWords.forEach(word => {
      // Name word match
      if (api.name.toLowerCase().includes(word)) {
        score += 20;
      }

      // Description word match
      if (api.description.toLowerCase().includes(word)) {
        score += 10;
      }

      // Tag word match
      api.tags.forEach(tag => {
        if (tag.toLowerCase().includes(word)) {
          score += 15;
        }
      });
    });

    // Boost for exact tag matches
    api.tags.forEach(tag => {
      if (tag.toLowerCase() === lowerQuery) {
        score += 60;
      }
    });

    return { api, score };
  });

  // Filter out zero-score results and sort by score descending
  return results
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function filterApisByCategory(apis: Api[], category: string): Api[] {
  if (!category || category === 'All') {
    return apis;
  }
  return apis.filter(api => api.category === category);
}

export function filterApisByPricing(apis: Api[], pricing: 'Free' | 'Paid' | 'All'): Api[] {
  if (pricing === 'All') {
    return apis;
  }
  return apis.filter(api => api.pricing === pricing);
}