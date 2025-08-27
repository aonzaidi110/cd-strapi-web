'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types/product';

interface StrapiTestResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

interface ProductsResponse {
  success: boolean;
  data?: Product[];
  pagination?: any;
  error?: string;
}

export function StrapiTest() {
  const [connectionTest, setConnectionTest] = useState<StrapiTestResponse | null>(null);
  const [products, setProducts] = useState<ProductsResponse | null>(null);
  const [debugData, setDebugData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/test-strapi');
      const data = await response.json();
      setConnectionTest(data);
    } catch (error) {
      setConnectionTest({
        success: false,
        message: 'Failed to test connection',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      setProducts({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchDebugData = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/debug-strapi');
      const data = await response.json();
      setDebugData(data);
    } catch (error) {
      setDebugData({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">Strapi Integration Test</h1>
      
      {/* Connection Test Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Connection Test</h2>
        
        <button
          onClick={testConnection}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white px-4 py-2 rounded mb-4"
        >
          {loading ? 'Testing...' : 'Test Connection'}
        </button>

        {connectionTest && (
          <div className={`p-4 rounded ${connectionTest.success ? 'bg-green-100 border border-green-400' : 'bg-red-100 border border-red-400'}`}>
            <h3 className="font-semibold">
              {connectionTest.success ? '✅ Success' : '❌ Failed'}
            </h3>
            <p className="mt-2">{connectionTest.message}</p>
            
            {connectionTest.data && (
              <div className="mt-3 text-sm">
                <p><strong>Strapi URL:</strong> {connectionTest.data.strapiUrl}</p>
                <p><strong>Has API Token:</strong> {connectionTest.data.hasApiToken ? 'Yes' : 'No'}</p>
                <p><strong>Products Count:</strong> {connectionTest.data.productsCount}</p>
              </div>
            )}
            
            {connectionTest.error && (
              <div className="mt-3 text-sm text-red-600">
                <strong>Error:</strong> {connectionTest.error}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Products Test Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Products Test</h2>
        
        <button
          onClick={fetchProducts}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-4 py-2 rounded mb-4"
        >
          {loading ? 'Loading...' : 'Fetch Products'}
        </button>

        {products && (
          <div className={`p-4 rounded ${products.success ? 'bg-green-100 border border-green-400' : 'bg-red-100 border border-red-400'}`}>
            <h3 className="font-semibold">
              {products.success ? '✅ Products Loaded' : '❌ Failed to Load Products'}
            </h3>
            
            {products.success && products.data && (
              <div className="mt-4">
                <p className="mb-3"><strong>Found {products.data.length} products:</strong></p>
                <div className="space-y-3">
                  {products.data.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded p-3">
                      <h4 className="font-medium">{product.title}</h4>
                      <p className="text-sm text-gray-600">Slug: {product.slug}</p>
                      <p className="text-sm text-gray-700 mt-1">{product.description}</p>
                      {product.icon && product.icon.url && (
                        <div className="mt-2">
                          <img
                            src={product.icon.url.startsWith('http') ? product.icon.url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${product.icon.url}`}
                            alt={product.icon.alt || product.title}
                            className="w-16 h-16 object-cover rounded"
                            onError={(e) => {
                              console.error('Image failed to load:', product.icon?.url);
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {products.error && (
              <div className="mt-3 text-sm text-red-600">
                <strong>Error:</strong> {products.error}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Debug Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Debug Raw Strapi Response</h2>

        <button
          onClick={fetchDebugData}
          disabled={loading}
          className="bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 text-white px-4 py-2 rounded mb-4"
        >
          {loading ? 'Loading...' : 'Fetch Raw Data'}
        </button>

        {debugData && (
          <div className={`p-4 rounded ${debugData.success ? 'bg-blue-100 border border-blue-400' : 'bg-red-100 border border-red-400'}`}>
            <h3 className="font-semibold">
              {debugData.success ? '📊 Raw Data' : '❌ Debug Failed'}
            </h3>

            {debugData.success && debugData.data && (
              <div className="mt-4">
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-auto max-h-96">
                  {JSON.stringify(debugData.data, null, 2)}
                </pre>
              </div>
            )}

            {debugData.error && (
              <div className="mt-3 text-sm text-red-600">
                <strong>Error:</strong> {debugData.error}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
