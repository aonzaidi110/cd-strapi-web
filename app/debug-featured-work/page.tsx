'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DebugFeaturedWorkPage() {
  const [debugResults, setDebugResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runDebugTests = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/debug-featured-work');
      const data = await response.json();
      setDebugResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const testFeaturedWorkAPI = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/featured-work');
      const data = await response.json();
      setDebugResults({ featuredWorkAPI: data });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runDebugTests();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Featured Work Debug</h1>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="http://localhost:1337/admin" target="_blank" rel="noopener noreferrer">
                Strapi Admin
              </a>
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Test Buttons */}
          <div className="flex gap-4">
            <Button onClick={runDebugTests} disabled={loading}>
              {loading ? 'Testing...' : 'Run Debug Tests'}
            </Button>
            <Button onClick={testFeaturedWorkAPI} disabled={loading} variant="outline">
              Test Featured Work API
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-800">Error:</h3>
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Results Display */}
          {debugResults && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Debug Results</h2>
              
              {/* Summary */}
              <div className="mb-6 p-4 bg-blue-50 rounded">
                <h3 className="font-semibold text-blue-800 mb-2">Summary:</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Strapi URL:</strong> {debugResults.strapiUrl || 'Not set'}
                  </div>
                  <div>
                    <strong>Has API Token:</strong> {debugResults.hasApiToken ? 'Yes' : 'No'}
                  </div>
                  <div>
                    <strong>Success:</strong> {debugResults.success ? 'Yes' : 'No'}
                  </div>
                  <div>
                    <strong>Message:</strong> {debugResults.message || 'N/A'}
                  </div>
                </div>
              </div>

              {/* Detailed Results */}
              <div className="space-y-4">
                {debugResults.results && Object.entries(debugResults.results).map(([key, value]: [string, any]) => (
                  <div key={key} className="border rounded p-4">
                    <h4 className="font-semibold mb-2 capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
                    {value.error ? (
                      <div className="text-red-600 text-sm">
                        <strong>Error:</strong> {value.error}
                      </div>
                    ) : (
                      <div className="text-green-600 text-sm">
                        <strong>Success:</strong> {JSON.stringify(value, null, 2).substring(0, 200)}...
                      </div>
                    )}
                  </div>
                ))}

                {debugResults.featuredWorkAPI && (
                  <div className="border rounded p-4">
                    <h4 className="font-semibold mb-2">Featured Work API Response</h4>
                    <pre className="text-xs bg-gray-100 p-3 rounded overflow-auto max-h-64">
                      {JSON.stringify(debugResults.featuredWorkAPI, null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              {/* Raw Data */}
              <details className="mt-6">
                <summary className="cursor-pointer font-semibold">View Raw Debug Data</summary>
                <pre className="mt-2 text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
                  {JSON.stringify(debugResults, null, 2)}
                </pre>
              </details>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-800 mb-3">Troubleshooting Steps:</h3>
            <ol className="list-decimal list-inside space-y-2 text-yellow-700 text-sm">
              <li>Check if Strapi is running at http://localhost:1337</li>
              <li>Verify the "Featured Work" content type exists in Strapi</li>
              <li>Ensure you have published featured work entries</li>
              <li>Check API token permissions in Strapi admin</li>
              <li>Verify environment variables are set correctly</li>
              <li>Check browser console and server logs for errors</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
