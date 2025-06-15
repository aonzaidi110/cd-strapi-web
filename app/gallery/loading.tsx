import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Hero Section Skeleton */}
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-20 border-b border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Skeleton className="h-4 w-32 mx-auto mb-4 md:mb-6 rounded bg-printibay-gray-medium/30" /> {/* Breadcrumb */}
          <Skeleton className="h-12 sm:h-14 md:h-16 w-3/4 sm:w-2/3 mx-auto mb-6 rounded bg-printibay-gray-medium/30" />{" "}
          {/* Title */}
          <Skeleton className="h-5 w-full max-w-3xl mx-auto mb-2 rounded bg-printibay-gray-medium/30" />{" "}
          {/* Subtitle line 1 */}
          <Skeleton className="h-5 w-5/6 max-w-2xl mx-auto rounded bg-printibay-gray-medium/30" />{" "}
          {/* Subtitle line 2 */}
        </div>
      </section>

      {/* Gallery Content Skeleton */}
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Tabs Skeleton */}
          <div className="mb-8 md:mb-12 flex flex-wrap justify-center gap-2 p-1.5 bg-printibay-gray-medium/20 rounded-lg">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-9 w-24 rounded-md bg-printibay-gray-medium/30" />
            ))}
          </div>

          {/* Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl overflow-hidden shadow-lg bg-white border border-printibay-gray-medium/20"
              >
                <Skeleton className="w-full aspect-[4/3] bg-printibay-gray-medium/30" />
                <div className="p-4">
                  <Skeleton className="h-5 w-3/4 mb-2 rounded bg-printibay-gray-medium/30" />
                  <Skeleton className="h-3 w-1/2 rounded bg-printibay-gray-medium/30" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
