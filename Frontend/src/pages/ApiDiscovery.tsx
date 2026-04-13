import { useState, useEffect, useCallback } from 'react';
import { Search, ExternalLink, Cloud, Map, CreditCard, Database, Globe, Lock, Filter, X, Info } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { Api } from '../data/apis';
import { searchApisService } from '../services/apiDiscoveryService';
import ApiTesterModal from '../components/ApiTesterModal';

interface ApiResult {
  id: number;
  name: string;
  description: string;
  category: string;
  pricing: 'Free' | 'Paid';
  tags: string[];
  baseUrl: string;
  documentationUrl: string;
  exampleEndpoint: string;
  authRequired: boolean;
  rateLimitInfo: string;
  icon: LucideIcon;
}

const categoryIcons: Record<string, LucideIcon> = {
  Weather: Cloud,
  Finance: CreditCard,
  Maps: Map,
  Authentication: Lock,
  AI: Globe,
  Database: Database,
  Communication: Globe,
  Development: Globe,
  Data: Database,
  Science: Globe,
  News: Globe,
  Entertainment: Globe,
  Utility: Globe,
  Social: Globe,
  Media: Globe,
  Storage: Database,
  Marketplace: Globe,
};

const categories = ['All', 'Weather', 'Finance', 'Maps', 'Authentication', 'AI', 'Database', 'Communication', 'Development', 'Data', 'Science', 'News', 'Entertainment', 'Utility', 'Social', 'Media', 'Storage', 'Marketplace'];
const pricingOptions = ['All', 'Free', 'Paid'] as const;

export default function ApiDiscovery() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [pricing, setPricing] = useState<'All' | 'Free' | 'Paid'>('All');
  const [results, setResults] = useState<ApiResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApiForDetails, setSelectedApiForDetails] = useState<ApiResult | null>(null);
  const [selectedApiForTesting, setSelectedApiForTesting] = useState<ApiResult | null>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Fetch and filter APIs
  const fetchResults = useCallback(async () => {
    setLoading(true);
    try {
      const apis = await searchApisService(debouncedQuery, category, pricing);
      const apiResults: ApiResult[] = apis.map(api => ({
        id: api.id,
        name: api.name,
        description: api.description,
        category: api.category,
        pricing: api.pricing,
        tags: api.tags,
        baseUrl: api.baseUrl,
        documentationUrl: api.documentationUrl,
        exampleEndpoint: api.exampleEndpoint,
        authRequired: api.authRequired,
        rateLimitInfo: api.rateLimitInfo,
        icon: categoryIcons[api.category] || Globe,
      }));
      setResults(apiResults);
    } catch (error) {
      console.error('Error fetching APIs:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, category, pricing]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedApiForTesting) {
          setSelectedApiForTesting(null);
        } else if (selectedApiForDetails) {
          setSelectedApiForDetails(null);
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedApiForTesting, selectedApiForDetails]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">API Discovery</h1>
        <p className="text-sm text-muted-foreground">Search APIs by intent or keyword</p>
      </div>

      <div className="relative max-w-lg">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search APIs… e.g. weather data"
          className="w-full rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="flex gap-4">
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <select
            value={pricing}
            onChange={(e) => setPricing(e.target.value as 'All' | 'Free' | 'Paid')}
            className="rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {pricingOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full text-center py-12">
            <p className="text-sm text-muted-foreground">Loading APIs...</p>
          </div>
        ) : (
          <>
            {results.map((api) => (
              <div key={api.name} className="group rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]">
                <div className="mb-3 inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                  <api.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 font-semibold text-card-foreground">{api.name}</h3>
                <p className="mb-3 text-xs text-muted-foreground">{api.description}</p>
                <div className="mb-2 flex flex-wrap gap-1">
                  {api.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedApiForDetails(api)}
                      className="inline-flex items-center gap-1 rounded-md bg-secondary/10 px-2 py-1.5 text-xs font-medium text-secondary-foreground hover:bg-secondary/20 transition-colors"
                      title="View API Details"
                    >
                      <Info className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => setSelectedApiForTesting(api)}
                      className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                    >
                      Test API <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {results.length === 0 && !loading && (
              <p className="col-span-full text-center text-sm text-muted-foreground py-12">No APIs found matching your criteria</p>
            )}
          </>
        )}
      </div>

      {/* API Details Modal */}
      {selectedApiForDetails && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedApiForDetails(null)}
        >
          <div
            className="bg-background rounded-lg shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">API Details</h2>
                <button
                  onClick={() => setSelectedApiForDetails(null)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                    <selectedApiForDetails.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{selectedApiForDetails.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedApiForDetails.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-muted-foreground">Category:</span>
                    <p className="text-foreground">{selectedApiForDetails.category}</p>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Pricing:</span>
                    <p className={`inline-block px-2 py-1 rounded-full text-xs font-medium ml-2 ${
                      selectedApiForDetails.pricing === 'Free' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedApiForDetails.pricing}
                    </p>
                  </div>
                </div>

                <div>
                  <span className="font-medium text-muted-foreground text-sm">Tags:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedApiForDetails.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="font-medium text-muted-foreground text-sm">Documentation URL:</span>
                    <a
                      href={selectedApiForDetails.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-primary hover:underline text-sm mt-1 break-all"
                    >
                      {selectedApiForDetails.documentationUrl}
                    </a>
                  </div>

                  <div>
                    <span className="font-medium text-muted-foreground text-sm">Base URL:</span>
                    <p className="text-foreground text-sm mt-1 font-mono bg-muted p-2 rounded break-all">
                      {selectedApiForDetails.baseUrl}
                    </p>
                  </div>

                  <div>
                    <span className="font-medium text-muted-foreground text-sm">Example Endpoint:</span>
                    <p className="text-foreground text-sm mt-1 font-mono bg-muted p-2 rounded break-all">
                      {selectedApiForDetails.exampleEndpoint}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-medium text-muted-foreground text-sm">Authentication:</span>
                      <p className={`text-sm mt-1 ${selectedApiForDetails.authRequired ? 'text-orange-600' : 'text-green-600'}`}>
                        {selectedApiForDetails.authRequired ? 'Required' : 'Not Required'}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground text-sm">Rate Limit:</span>
                      <p className="text-foreground text-sm mt-1">{selectedApiForDetails.rateLimitInfo}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* API Tester Modal */}
      {selectedApiForTesting && (
        <ApiTesterModal
          api={selectedApiForTesting}
          onClose={() => setSelectedApiForTesting(null)}
        />
      )}
    </div>
  );
}
