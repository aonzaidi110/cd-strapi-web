import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Loading() {
  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Hero Section Skeleton */}
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-24 border-b border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Skeleton className="h-4 w-32 mx-auto mb-4 md:mb-6 rounded" /> {/* Breadcrumb */}
          <Skeleton className="h-12 sm:h-14 md:h-16 w-3/4 sm:w-2/3 mx-auto mb-6 rounded" /> {/* Title */}
          <Skeleton className="h-5 w-full max-w-3xl mx-auto mb-2 rounded" /> {/* Subtitle line 1 */}
          <Skeleton className="h-5 w-5/6 max-w-2xl mx-auto mb-8 rounded" /> {/* Subtitle line 2 */}
          <Skeleton className="w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl" /> {/* Image placeholder */}
        </div>
      </section>

      {/* Services Grid Skeleton */}
      <main className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          {Array.from({ length: 2 }).map(
            (
              _,
              catIndex, // Simulate 2 categories loading
            ) => (
              <section key={`skel-cat-${catIndex}`} className="mb-16 md:mb-20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center mb-3">
                      <Skeleton className="w-8 h-8 md:w-10 md:h-10 rounded-md mr-3" /> {/* Icon */}
                      <Skeleton className="h-8 md:h-10 w-64 md:w-80 rounded" /> {/* Category Title */}
                    </div>
                    <Skeleton className="h-4 w-full max-w-xl rounded mb-1" /> {/* Description line 1 */}
                    <Skeleton className="h-4 w-5/6 max-w-lg rounded" /> {/* Description line 2 */}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {Array.from({ length: 3 }).map(
                    (
                      _,
                      serviceIndex, // Simulate 3 services per category
                    ) => (
                      <Card
                        key={`skel-service-${catIndex}-${serviceIndex}`}
                        className="bg-white shadow-lg flex flex-col overflow-hidden rounded-lg"
                      >
                        <Skeleton className="w-full h-48" /> {/* Image */}
                        <CardHeader className="pb-3">
                          <Skeleton className="h-6 w-3/4 rounded" /> {/* Service Title */}
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col">
                          <Skeleton className="h-4 w-full rounded mb-2" />
                          <Skeleton className="h-4 w-5/6 rounded mb-4" />
                          <Skeleton className="h-9 w-full mt-auto rounded-md" /> {/* Button */}
                        </CardContent>
                      </Card>
                    ),
                  )}
                </div>
              </section>
            ),
          )}
        </div>
      </main>

      {/* CTA Skeleton */}
      <section className="py-16 md:py-24 bg-printibay-white border-t border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Skeleton className="w-12 h-12 rounded-full mx-auto mb-6" /> {/* Icon */}
          <Skeleton className="h-10 w-1/2 mx-auto mb-6 rounded" /> {/* Title */}
          <Skeleton className="h-5 w-full max-w-xl mx-auto mb-2 rounded" />
          <Skeleton className="h-5 w-5/6 max-w-lg mx-auto mb-10 rounded" />
          <Skeleton className="h-12 w-48 mx-auto rounded-md" /> {/* Button */}
        </div>
      </section>
    </div>
  )
}
