'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TestSimpleFeaturedWorkPage() {
  const [testResults, setTestResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testBasicAPI = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/test-basic-featured-work');
      const data = await response.json();
      setTestResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testBasicAPI();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Simple Featured Work Test</h1>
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
          {/* Test Button */}
          <Button onClick={testBasicAPI} disabled={loading}>
            {loading ? 'Testing...' : 'Test Basic API'}
          </Button>

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-800">Error:</h3>
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Results Display */}
          {testResults && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Test Results</h2>
              
              {testResults.success ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded p-4">
                    <h3 className="font-semibold text-green-800">✅ Success!</h3>
                    <p className="text-green-600">Found {testResults.count} featured work items</p>
                  </div>

                  {testResults.data?.data && testResults.data.data.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-2">Featured Work Items:</h3>
                      <div className="space-y-2">
                        {testResults.data.data.map((item: any, index: number) => (
                          <div key={item.id} className="border rounded p-3 bg-gray-50">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                              <div><strong>ID:</strong> {item.id}</div>
                              <div><strong>Title:</strong> {item.title || 'No title'}</div>
                              <div><strong>Description:</strong> {item.description || 'No description'}</div>
                              <div><strong>Tag:</strong> {item.tag || 'No tag'}</div>
                              <div><strong>Project Link:</strong> {item.projectLink || 'No link'}</div>
                              <div><strong>Has Image:</strong> {item.image ? 'Yes' : 'No'}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded p-4">
                  <h3 className="font-semibold text-red-800">❌ Failed</h3>
                  <p className="text-red-600">{testResults.message}</p>
                  {testResults.error && (
                    <p className="text-red-500 text-sm mt-2">{testResults.error}</p>
                  )}
                </div>
              )}

              {/* Raw Data */}
              <details className="mt-6">
                <summary className="cursor-pointer font-semibold">View Raw Data</summary>
                <pre className="mt-2 text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
                  {JSON.stringify(testResults, null, 2)}
                </pre>
              </details>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="font-semibold text-blue-800 mb-3">Quick Setup Instructions:</h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-700 text-sm">
              <li>Go to <a href="http://localhost:1337/admin" target="_blank" rel="noopener noreferrer" className="underline">Strapi Admin</a></li>
              <li>Content-Type Builder → Create new <strong>Collection Type</strong> "Featured Work"</li>
              <li>Add these <strong>required fields only</strong>:</li>
              <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                <li><strong>title</strong> (Text, Short text, Required)</li>
                <li><strong>description</strong> (Text, Long text, Required)</li>
                <li><strong>tag</strong> (Text, Short text, Required)</li>
                <li><strong>image</strong> (Media, Single media, Required, Images only)</li>
                <li><strong>projectLink</strong> (Text, Short text, Required)</li>
              </ul>
              <li>Save and restart Strapi</li>
              <li>Content Manager → Featured Work → Create new entry</li>
              <li><strong>Save and Publish</strong> the entry</li>
              <li>Click "Test Basic API" above</li>
            </ol>
            
            <div className="mt-4 p-3 bg-blue-100 rounded">
              <h4 className="font-semibold text-blue-800 mb-1">Sample Entry:</h4>
              <ul className="text-xs text-blue-700 space-y-1">
                <li><strong>Title:</strong> "Vehicle Wrap Project"</li>
                <li><strong>Description:</strong> "Full branding for logistics company"</li>
                <li><strong>Tag:</strong> "Vehicle Wrap"</li>
                <li><strong>Project Link:</strong> "/gallery/vehicle-wrap"</li>
                <li><strong>Image:</strong> Upload any image</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
