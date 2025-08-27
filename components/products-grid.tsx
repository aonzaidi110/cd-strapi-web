'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types/product';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, Package, Calendar, ExternalLink } from 'lucide-react';

interface ProductsGridProps {
  initialProducts?: Product[];
  showLoadMore?: boolean;
}

export function ProductsGrid({ initialProducts = [], showLoadMore = true }: ProductsGridProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchProducts = async (pageNum: number = 1, append: boolean = false) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/products?page=${pageNum}&pageSize=6`);
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch products');
      }
      
      if (append) {
        setProducts(prev => [...prev, ...data.data]);
      } else {
        setProducts(data.data);
      }
      
      // Check if there are more pages
      const { page: currentPage, pageCount } = data.pagination;
      setHasMore(currentPage < pageCount);
      setPage(pageNum);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchProducts(page + 1, true);
    }
  };

  useEffect(() => {
    if (initialProducts.length === 0) {
      fetchProducts();
    }
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Products</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={() => fetchProducts()} variant="outline">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (loading && products.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin mr-2" />
        <span className="text-lg">Loading products...</span>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Products Found</h3>
        <p className="text-gray-500 mb-4">There are no products available at the moment.</p>
        <Button onClick={() => fetchProducts()} variant="outline">
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-4">
              {/* Product Icon */}
              {product.icon && product.icon.url && (
                <div className="w-full h-48 mb-4 overflow-hidden rounded-lg bg-gray-100">
                  <img
                    src={product.icon.url.startsWith('http')
                      ? product.icon.url
                      : `${process.env.NEXT_PUBLIC_STRAPI_URL}${product.icon.url}`
                    }
                    alt={product.icon.alt || product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                </div>
              )}

              {/* Product Title */}
              <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {product.title}
              </CardTitle>

              {/* Product Slug Badge */}
              {product.slug && (
                <Badge variant="secondary" className="w-fit">
                  {product.slug}
                </Badge>
              )}
            </CardHeader>
            
            <CardContent className="pt-0">
              {/* Product Description */}
              <CardDescription className="text-gray-600 mb-4 line-clamp-3">
                {product.description}
              </CardDescription>
              
              {/* Metadata */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(product.publishedAt || product.createdAt)}
                </div>
                <div className="text-xs">
                  ID: {product.id}
                </div>
              </div>
              
              {/* Action Button */}
              <Button 
                variant="outline" 
                className="w-full group-hover:bg-blue-50 group-hover:border-blue-300"
                onClick={() => {
                  // You can add navigation to product detail page here
                  console.log('View product:', product.slug);
                }}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Load More Button */}
      {showLoadMore && hasMore && (
        <div className="text-center">
          <Button 
            onClick={loadMore} 
            disabled={loading}
            variant="outline"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Loading...
              </>
            ) : (
              'Load More Products'
            )}
          </Button>
        </div>
      )}
      
      {/* End Message */}
      {!hasMore && products.length > 0 && (
        <div className="text-center py-4">
          <p className="text-gray-500">You've seen all products!</p>
        </div>
      )}
    </div>
  );
}
