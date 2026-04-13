import { Api, mockApis } from '../data/apis';
import { searchApis, filterApisByCategory, filterApisByPricing } from '../utils/searchUtils';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const BACKEND_URL = 'http://localhost:5000';

export async function classifyIntent(query: string): Promise<string | null> {
  try {
    console.log('🤖 Calling backend intent discovery:', query);
    const response = await axios.post(`${BACKEND_URL}/api/discover`, {
      query: query
    }, {
      timeout: 2000, // 2 second timeout for backend service
    });

    if (response.data && response.data.intent) {
      console.log('🎯 Backend classified intent as:', response.data.intent);
      return response.data.intent;
    }

    console.warn('⚠️ Backend returned no intent');
    return null;
  } catch (error) {
    console.warn('❌ Backend intent classification failed, falling back to keyword search:', error);
    return null;
  }
}

export async function fetchApis(): Promise<Api[]> {
  try {
    // In the future, this will make a real API call
    // const response = await fetch(`${API_BASE_URL}/apis`);
    // if (!response.ok) throw new Error('Failed to fetch APIs');
    // return await response.json();

    // For now, return mock data
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockApis), 100); // Simulate network delay
    });
  } catch (error) {
    console.error('Error fetching APIs:', error);
    // Fallback to mock data
    return mockApis;
  }
}

export async function searchApisService(query: string, category?: string, pricing?: 'Free' | 'Paid' | 'All'): Promise<Api[]> {
  try {
    let apis = await fetchApis();

    // Apply category filter from dropdown (takes precedence)
    if (category && category !== 'All') {
      apis = filterApisByCategory(apis, category);
    }

    // Apply pricing filter
    if (pricing && pricing !== 'All') {
      apis = filterApisByPricing(apis, pricing);
    }

    // Apply search with ML intent classification
    if (query.trim()) {
      // First try ML intent classification
      const intent = await classifyIntent(query);

      if (intent) {
        // Filter by ML-detected intent category
        const intentFilteredApis = filterApisByCategory(apis, intent);
        if (intentFilteredApis.length > 0) {
          console.log(`📋 ML intent filtering found ${intentFilteredApis.length} APIs for category: ${intent}`);
          return intentFilteredApis;
        } else {
          console.log(`📋 ML intent filtering found no APIs for category: ${intent}, falling back to keyword search`);
        }
      }

      // Fallback to keyword search if ML fails or returns no results
      console.log('🔍 Using keyword search fallback');
      const searchResults = searchApis(apis, query);
      return searchResults.map(result => result.api);
    }

    return apis;
  } catch (error) {
    console.error('Error searching APIs:', error);
    // Fallback to mock data search
    let apis = mockApis;

    if (category && category !== 'All') {
      apis = filterApisByCategory(apis, category);
    }

    if (pricing && pricing !== 'All') {
      apis = filterApisByPricing(apis, pricing);
    }

    if (query.trim()) {
      const searchResults = searchApis(apis, query);
      return searchResults.map(result => result.api);
    }

    return apis;
  }
}

export async function getApiByCategory(category: string): Promise<Api[]> {
  try {
    const apis = await fetchApis();
    return filterApisByCategory(apis, category);
  } catch (error) {
    console.error('Error fetching APIs by category:', error);
    return filterApisByCategory(mockApis, category);
  }
}

// Future function for testing APIs through backend
export async function testApiThroughBackend(apiId: number, endpoint: string): Promise<unknown> {
  try {
    // In the future, this will route API test requests through the backend
    // const response = await axios.post(`${API_BASE_URL}/test-api`, {
    //   apiId,
    //   endpoint,
    //   method: 'GET'
    // });
    // return response.data;

    // For now, throw an error to indicate backend routing is not implemented
    throw new Error('Backend API testing not yet implemented. Using direct API calls.');
  } catch (error) {
    console.error('Error testing API through backend:', error);
    throw error;
  }
}