import { useState } from 'react';
import { X, Send, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import axios, { AxiosError } from 'axios';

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
  apiKeyUrl?: string;
  usageGuide?: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ApiTesterModalProps {
  api: ApiResult;
  onClose: () => void;
}

interface ApiResponse {
  status: number;
  statusText: string;
  data: unknown;
  headers: Record<string, string>;
  responseTime: number;
}

export default function ApiTesterModal({ api, onClose }: ApiTesterModalProps) {
  const [endpoint, setEndpoint] = useState(api.exampleEndpoint);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const testApi = async () => {
    if (!endpoint.trim()) {
      setError('Please enter an endpoint');
      return;
    }

    if (api.authRequired && !apiKey.trim()) {
      setError('This API requires an API key.');
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    const startTime = Date.now();

    try {
      const requestBody = {
        baseUrl: api.baseUrl,
        endpoint,
        method: 'GET',
        apiKey: api.authRequired ? apiKey.trim() : undefined,
      };

      const axiosResponse = await axios.post('http://localhost:5000/api/proxy', requestBody, {
        timeout: 5000, // 5 second timeout
      });

      const responseTime = Date.now() - startTime;
      const proxyData = axiosResponse.data as {
        status: number;
        headers: Record<string, string>;
        data: unknown;
      };

      const apiResponse: ApiResponse = {
        status: proxyData.status,
        statusText: axiosResponse.statusText,
        data: proxyData.data,
        headers: proxyData.headers,
        responseTime,
      };

      setResponse(apiResponse);
    } catch (err) {
      const responseTime = Date.now() - startTime;

      if (axios.isAxiosError(err)) {
        const axiosError = err as AxiosError;

        if (axiosError.code === 'ECONNABORTED') {
          setError('Request timeout - the API took too long to respond (5 seconds)');
        } else if (axiosError.response) {
          if (axiosError.response.status === 401) {
            setError('Authentication required. Please provide API key.');
          } else {
            const proxyData = axiosError.response.data as {
              status?: number;
              headers?: Record<string, string>;
              data?: unknown;
            };
            const apiResponse: ApiResponse = {
              status: proxyData.status ?? axiosError.response.status,
              statusText: axiosError.response.statusText,
              data: proxyData.data ?? axiosError.response.data,
              headers: proxyData.headers ?? (axiosError.response.headers as Record<string, string>),
              responseTime,
            };
            setResponse(apiResponse);
          }
        } else if (axiosError.request) {
          setError('Network error - unable to connect to the backend proxy. Check your connection.');
        } else {
          setError('Request failed: ' + axiosError.message);
        }
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatJson = (data: unknown): string => {
    try {
      return JSON.stringify(data, null, 2);
    } catch {
      return String(data);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-background rounded-lg shadow-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-lg bg-primary/10 p-2 text-primary">
                <api.icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Test API: {api.name}</h2>
                <p className="text-sm text-muted-foreground">{api.description}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Base URL */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Base URL
            </label>
            <div className="text-sm font-mono bg-muted p-3 rounded border break-all">
              {api.baseUrl}
            </div>
          </div>

          {/* Endpoint Input */}
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Endpoint
            </label>
            <div className="flex gap-2">
              <input
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder="Enter API endpoint (e.g., /v1/data)"
                className="flex-1 px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                onClick={testApi}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {loading ? 'Testing...' : 'Send Request'}
              </button>
            </div>
          </div>

          {api.authRequired && (
            <div className="space-y-2 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-sm font-medium text-yellow-900">
                This API requires an API key.
              </p>
              <div className="grid gap-2">
                <label className="text-sm text-muted-foreground">Enter API Key</label>
                <input
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="API Key"
                  className="w-full px-3 py-2 text-sm border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          )}

          {/* Documentation Link */}
          {api.documentationUrl && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
              <button
                onClick={() => window.open(api.documentationUrl, '_blank')}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
              >
                📄 View Documentation
              </button>
            </div>
          )}

          {/* Get API Key Button */}
          {api.apiKeyUrl && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <button
                onClick={() => window.open(api.apiKeyUrl, '_blank')}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium text-sm"
              >
                🔑 Get API Key
              </button>
            </div>
          )}

          {/* Usage Guide */}
          {api.usageGuide && (
            <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-md">
              <h3 className="text-sm font-semibold text-foreground mb-2">How to Use</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{api.usageGuide}</p>
            </div>
          )}

          {/* Authentication Status */}
          <div className="p-3 bg-muted rounded-md">
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              {api.authRequired ? (
                <>
                  <span>⚠️ This API requires an API key.</span>
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>✅ No authentication required.</span>
                </>
              )}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Response */}
          {response && (
            <div className="space-y-3">
              {/* Status */}
              <div className="flex items-center gap-2">
                {response.status >= 200 && response.status < 300 ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                )}
                <span className="text-sm font-medium">
                  Status: {response.status} {response.statusText}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {response.responseTime}ms
                </span>
              </div>

              {/* Response Headers */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Response Headers
                </label>
                <div className="bg-muted p-3 rounded border text-xs font-mono max-h-32 overflow-y-auto">
                  {Object.entries(response.headers).map(([key, value]) => (
                    <div key={key} className="mb-1">
                      <span className="text-blue-600">{key}:</span> {value}
                    </div>
                  ))}
                </div>
              </div>

              {/* Response Body */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Response Body
                </label>
                <div className="bg-muted p-3 rounded border">
                  <pre className="text-xs font-mono whitespace-pre-wrap break-all max-h-64 overflow-y-auto">
                    {formatJson(response.data)}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}