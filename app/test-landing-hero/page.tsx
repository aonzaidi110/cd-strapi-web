import { Suspense } from 'react';
import Link from 'next/link';
import { getLandingHero } from '@/lib/api/landing-hero';
import DynamicHero from '@/components/landing/DynamicHero';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Database, Home } from 'lucide-react';

// Loading component
function LandingHeroTestLoading() {
  return (
    <div className="space-y-8">
      <div className="bg-gray-200 rounded-lg h-96 animate-pulse"></div>
      <div className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
    </div>
  );
}

// Server component to fetch and test landing hero
async function LandingHeroTestContent() {
  try {
    const heroData = await getLandingHero();
    
    return (
      <div className="space-y-8">
        {/* Debug Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Landing Hero Debug Information</h2>
          
          {heroData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-blue-700">Title:</h3>
                  <p className="text-blue-600">"{heroData.title}"</p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-700">Subtitle:</h3>
                  <p className="text-blue-600">"{heroData.subtitle}"</p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-700">Primary Button:</h3>
                  <p className="text-blue-600">"{heroData.primaryButtonText}"</p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-700">Secondary Button:</h3>
                  <p className="text-blue-600">"{heroData.secondaryButtonText}"</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-blue-700">Cover Image:</h3>
                <p className="text-blue-600">{heroData.coverImage.url}</p>
              </div>
              
              {heroData.heroImages && heroData.heroImages.length > 0 && (
                <div>
                  <h3 className="font-semibold text-blue-700">Hero Images ({heroData.heroImages.length}):</h3>
                  <ul className="list-disc list-inside text-blue-600">
                    {heroData.heroImages.map((image, index) => (
                      <li key={index}>{image.url} - {image.alt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-yellow-700 bg-yellow-100 p-4 rounded">
              <p className="font-semibold">No hero data found</p>
              <p>The component will fall back to static content.</p>
            </div>
          )}
        </div>

        {/* Hero Section Preview */}
        <div className="border-2 border-dashed border-blue-300 rounded-lg p-4">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Hero Section Preview:</h2>
          <DynamicHero heroData={heroData} />
        </div>

        {/* Raw Data */}
        {heroData && (
          <details className="bg-gray-50 rounded-lg p-6">
            <summary className="cursor-pointer text-lg font-semibold mb-4">View Raw Hero Data</summary>
            <pre className="bg-white p-4 rounded border text-xs overflow-auto max-h-96">
              {JSON.stringify(heroData, null, 2)}
            </pre>
          </details>
        )}
      </div>
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-red-800 mb-2">Error Loading Landing Hero</h3>
          <p className="text-red-600 mb-6">{errorMessage}</p>
          <div className="space-y-3">
            <Button asChild variant="outline" className="w-full">
              <Link href="/test-strapi">Test Strapi Connection</Link>
            </Button>
            <Button asChild variant="default" className="w-full">
              <Link href="/">View Landing Page</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }
}

export default function TestLandingHeroPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Landing Hero Test</h1>
            <p className="text-gray-600">
              Testing dynamic landing hero integration with Strapi.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Landing Page
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/test-strapi">
                <Database className="h-4 w-4 mr-2" />
                Test API
              </Link>
            </Button>
          </div>
        </div>

        {/* Content */}
        <Suspense fallback={<LandingHeroTestLoading />}>
          <LandingHeroTestContent />
        </Suspense>

        {/* Instructions */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">How to Set Up Landing Hero:</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-700">
            <li>Go to <a href="http://localhost:1337/admin" target="_blank" rel="noopener noreferrer" className="underline">Strapi Admin</a></li>
            <li>Navigate to Content-Type Builder</li>
            <li>Create a new <strong>Single Type</strong> called "Landing Hero"</li>
            <li>Add the required fields (title, subtitle, coverImage, etc.)</li>
            <li>Save and restart Strapi</li>
            <li>Go to Content Manager → Landing Hero</li>
            <li>Add your hero content:</li>
            <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
              <li><strong>Title:</strong> Your main headline (use \n for line breaks)</li>
              <li><strong>Subtitle:</strong> Supporting description</li>
              <li><strong>Cover Image:</strong> Main hero image</li>
              <li><strong>Hero Images:</strong> 3 images for the collage (optional)</li>
              <li><strong>Button Text:</strong> Custom button labels (optional)</li>
            </ul>
            <li>Save and Publish</li>
            <li>Refresh this page or visit the landing page</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
