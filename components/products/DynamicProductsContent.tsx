"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useMemo, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, X, Settings, ChevronDown, FilterIcon, Trash2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { ProductCategory } from "@/lib/types/product-catalog"

interface DynamicProductsContentProps {
  productCategories?: ProductCategory[] | null;
}

// Fallback static data (same as original)
const fallbackProductsData = [
  {
    id: 1,
    name: "General & Promotional Products",
    description: "High-quality custom items to elevate your brand presence and make lasting impressions.",
    slug: "general-promotional",
    icon: "🎯",
    bannerImage: undefined,
    displayOrder: 1,
    products: [
      {
        id: 1,
        title: "Soft Enamel Lapel Pin",
        slug: "soft-enamel-lapel-pin",
        description: "High-quality soft enamel lapel pins for branding and promotional use.",
        icon: undefined,
        displayOrder: 1,
        categoryId: 1,
        createdAt: "",
        updatedAt: "",
        publishedAt: "",
      },
      {
        id: 2,
        title: "Hard Enamel Lapel Pin",
        slug: "hard-enamel-lapel-pin",
        description: "Durable hard enamel lapel pins with premium finish.",
        icon: undefined,
        displayOrder: 2,
        categoryId: 1,
        createdAt: "",
        updatedAt: "",
        publishedAt: "",
      },
    ],
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
];

const ProductSkeletonCard = () => (
  <div className="bg-white p-3.5 rounded-xl shadow-sm border border-printibay-gray-medium/20 flex flex-col group overflow-hidden">
    <Skeleton className="w-full aspect-[4/3] rounded-lg bg-printibay-gray-medium/30 mb-3" />
    <Skeleton className="h-5 w-3/4 mb-2 rounded bg-printibay-gray-medium/30" />
    <Skeleton className="h-9 w-full mt-auto rounded-md bg-printibay-gray-medium/30" />
  </div>
)

export default function DynamicProductsContent({ productCategories }: DynamicProductsContentProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortOrder, setSortOrder] = useState("name-asc")
  const [isLoading, setIsLoading] = useState(true)
  const [mainHeaderHeight, setMainHeaderHeight] = useState(109)

  const filterBarContainerRef = useRef<HTMLDivElement>(null)
  const filterBarItselfRef = useRef<HTMLDivElement>(null)
  const [isFilterBarFixed, setIsFilterBarFixed] = useState(false)
  const [filterBarHeight, setFilterBarHeight] = useState(0)
  const originalFilterBarTopRef = useRef(0)

  // Use Strapi data if available, otherwise fallback to static data
  const catalogData = productCategories && productCategories.length > 0 ? productCategories : fallbackProductsData;

  // Helper function to get image URL with better error handling and filename fallback
  const getImageUrl = (url: string) => {
    if (!url) {
      console.warn('🖼️ No image URL provided');
      return '';
    }
    
    // If already a full URL, return as-is
    if (url.startsWith('http')) {
      console.log('🖼️ Using full URL:', url);
      return url;
    }
    
    // Get Strapi base URL from environment or default
    const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
    
    // Try the original URL first
    let fullUrl = `${strapiUrl}${url}`;
    console.log('🖼️ Trying original image URL:', fullUrl);
    
    // If the URL contains hyphens, try with underscores (common Strapi filename issue)
    if (url.includes('-')) {
      const underscoreUrl = url.replace(/-/g, '_');
      const fallbackUrl = `${strapiUrl}${underscoreUrl}`;
      console.log('🖼️ Also trying underscore version:', fallbackUrl);
      
      // Return both URLs for the Image component to try
      return fullUrl;
    }
    
    return fullUrl;
  };

  useEffect(() => {
    const headerElement = document.querySelector("header")
    if (headerElement) {
      setMainHeaderHeight(headerElement.offsetHeight)
    }

    if (filterBarItselfRef.current) {
      setFilterBarHeight(filterBarItselfRef.current.offsetHeight)
    }
  }, [])

  useEffect(() => {
    if (filterBarContainerRef.current) {
      originalFilterBarTopRef.current = filterBarContainerRef.current.offsetTop
    }

    const handleScroll = () => {
      if (!filterBarContainerRef.current) return

      const currentScrollY = window.scrollY
      const triggerPoint = originalFilterBarTopRef.current - mainHeaderHeight

      if (currentScrollY > triggerPoint) {
        setIsFilterBarFixed(true)
      } else {
        setIsFilterBarFixed(false)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [mainHeaderHeight])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const clearAllFilters = () => {
    setSearchTerm("")
    setSelectedCategories([])
    setSortOrder("name-asc")
  }

  const filteredAndSortedCatalog = useMemo(() => {
    let catalog = catalogData.map((category) => ({
      ...category,
      products: category.products.filter((product) => product.title.toLowerCase().includes(searchTerm.toLowerCase())),
    }))
    if (selectedCategories.length > 0) {
      catalog = catalog.filter((category) => selectedCategories.includes(category.id.toString()))
    }
    catalog = catalog.filter((category) => category.products.length > 0)
    catalog.forEach((category) => {
      category.products.sort((a, b) => {
        if (sortOrder === "name-asc") return a.title.localeCompare(b.title)
        if (sortOrder === "name-desc") return b.title.localeCompare(a.title)
        return 0
      })
    })
    return catalog
  }, [searchTerm, selectedCategories, sortOrder, catalogData])

  const renderFilterControlsContent = () => (
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 h-auto md:h-20 py-3 md:py-0">
        <div className="relative w-full md:w-auto md:flex-grow md:max-w-xs lg:max-w-sm">
          <Input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-8 h-10 text-sm bg-white border-printibay-gray-medium focus:border-printibay-orange shadow-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-printibay-gray-dark" />
          {searchTerm && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 text-printibay-gray-dark hover:text-printibay-charcoal"
              onClick={() => setSearchTerm("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-10 text-sm w-full md:w-auto bg-white shadow-sm border-printibay-gray-medium hover:border-printibay-orange"
            >
              <FilterIcon className="mr-2 h-4 w-4" />
              Categories
              {selectedCategories.length > 0 && (
                <span className="ml-2 bg-printibay-orange text-white text-xs font-semibold px-1.5 py-0.5 rounded-full">
                  {selectedCategories.length}
                </span>
              )}
              <ChevronDown className="ml-auto md:ml-2 h-4 w-4 opacity-70" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[280px] sm:w-[320px]">
            <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <ScrollArea className="h-[250px] sm:h-[300px]">
              {catalogData.map((category) => (
                <DropdownMenuCheckboxItem
                  key={category.id}
                  checked={selectedCategories.includes(category.id.toString())}
                  onCheckedChange={() => handleCategoryChange(category.id.toString())}
                  className="text-sm"
                >
                  {category.name}
                </DropdownMenuCheckboxItem>
              ))}
            </ScrollArea>
          </DropdownMenuContent>
        </DropdownMenu>

        <Select value={sortOrder} onValueChange={setSortOrder}>
          <SelectTrigger className="h-10 text-sm w-full md:w-auto md:min-w-[180px] bg-white shadow-sm border-printibay-gray-medium focus:border-printibay-orange">
            <SelectValue placeholder="Sort by..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc" className="text-sm">
              Sort: Name A-Z
            </SelectItem>
            <SelectItem value="name-desc" className="text-sm">
              Sort: Name Z-A
            </SelectItem>
          </SelectContent>
        </Select>

        {(selectedCategories.length > 0 || searchTerm) && (
          <Button
            variant="ghost"
            onClick={clearAllFilters}
            className="h-10 text-sm w-full md:w-auto text-printibay-orange hover:text-printibay-orange hover:bg-printibay-orange/10 px-3"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <>
      <div ref={filterBarContainerRef} className="relative z-30">
        {isFilterBarFixed && <div style={{ height: `${filterBarHeight}px` }} />}
        <div
          ref={filterBarItselfRef}
          className={cn(
            "transition-all ease-in-out duration-300",
            isFilterBarFixed
              ? `fixed left-0 right-0 bg-printibay-gray-soft/90 backdrop-blur-md shadow-lg border-b border-printibay-gray-medium/30`
              : "relative bg-printibay-gray-soft border-b border-transparent shadow-none",
          )}
          style={isFilterBarFixed ? { top: `${mainHeaderHeight}px`, width: "100%" } : {}}
        >
          {renderFilterControlsContent()}
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        <main className="space-y-12">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, catIndex) => (
              <section key={`skel-cat-${catIndex}`}>
                <Skeleton className="h-8 w-1/2 mb-4 rounded bg-printibay-gray-medium/30" />
                <Skeleton className="w-full h-40 md:h-56 rounded-xl mb-6 bg-printibay-gray-medium/30" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {Array.from({ length: 4 }).map((_, prodIndex) => (
                    <ProductSkeletonCard key={`skel-prod-${catIndex}-${prodIndex}`} />
                  ))}
                </div>
              </section>
            ))
          ) : filteredAndSortedCatalog.length > 0 ? (
            filteredAndSortedCatalog.map((category) => (
              <section key={category.id} aria-labelledby={category.id.toString()}>
                <div className="flex items-center mb-4">
                  <span className="text-2xl md:text-3xl mr-3">{category.icon}</span>
                  <h2
                    id={category.id.toString()}
                    className="font-heading text-xl md:text-2xl font-semibold text-printibay-charcoal"
                  >
                    {category.name}
                  </h2>
                </div>
                <div className="relative w-full h-40 md:h-56 rounded-xl overflow-hidden shadow-lg mb-6 bg-printibay-gray-medium">
                  <Image
                    src={category.bannerImage ? getImageUrl(category.bannerImage.url) : "/placeholder.svg?width=1000&height=350&query=category+banner"}
                    alt={`${category.name} category banner`}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 1000px"
                    priority={catalogData.indexOf(category) < 2}
                    onError={(e) => {
                      console.error('❌ Category banner image failed to load:', {
                        originalUrl: category.bannerImage?.url,
                        constructedUrl: category.bannerImage?.url ? getImageUrl(category.bannerImage.url) : 'N/A',
                        categoryName: category.name,
                        categoryId: category.id
                      });
                      e.currentTarget.src = '/placeholder.svg?width=1000&height=350&query=category+banner';
                    }}
                    onLoad={() => {
                      console.log('✅ Category banner loaded successfully:', category.name);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                  <p className="absolute bottom-4 left-4 md:bottom-5 md:left-5 text-printibay-white text-base md:text-lg font-semibold max-w-xl p-1.5 bg-black/40 rounded-md text-shadow">
                    {category.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {category.products.map((product) => {
                    console.log('🔍 Product data:', {
                      id: product.id,
                      title: product.title,
                      slug: product.slug,
                      hasIcon: !!product.icon,
                      iconUrl: product.icon?.url,
                      iconAlt: product.icon?.alt,
                      iconWidth: product.icon?.width,
                      iconHeight: product.icon?.height
                    });
                    return (
                    <div
                      key={product.id}
                      className="bg-white p-3.5 rounded-xl shadow-sm border border-printibay-gray-medium/20 flex flex-col group overflow-hidden hover:shadow-xl hover:border-printibay-orange/50 transition-all duration-300 ease-out"
                    >
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 bg-printibay-gray-soft group-hover:scale-105 transition-transform duration-300">
                        {product.icon && product.icon.url ? (
                          <Image
                            src={getImageUrl(product.icon.url)}
                            alt={product.icon.alt || product.title}
                            fill
                            style={{ objectFit: 'cover' }}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            onError={(e) => {
                              console.error('❌ Product image failed to load:', {
                                originalUrl: product.icon?.url,
                                constructedUrl: getImageUrl(product.icon?.url || ''),
                                productTitle: product.title,
                                productId: product.id
                              });
                              
                              // Try to fix the filename issue by replacing hyphens with underscores
                              if (product.icon?.url && product.icon.url.includes('-')) {
                                const fixedUrl = product.icon.url.replace(/-/g, '_');
                                const fallbackUrl = `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${fixedUrl}`;
                                console.log('🔄 Trying fallback URL with underscores:', fallbackUrl);
                                
                                // Try the fallback URL
                                const img = new window.Image();
                                img.onload = () => {
                                  console.log('✅ Fallback image loaded successfully:', fallbackUrl);
                                  e.currentTarget.src = fallbackUrl;
                                };
                                img.onerror = () => {
                                  console.log('❌ Fallback image also failed, using placeholder');
                                  e.currentTarget.src = `/placeholder.svg?width=400&height=300&query=${encodeURIComponent(product.title)}`;
                                };
                                img.src = fallbackUrl;
                              } else {
                                e.currentTarget.src = `/placeholder.svg?width=400&height=300&query=${encodeURIComponent(product.title)}`;
                              }
                            }}
                            onLoad={() => {
                              console.log('✅ Product image loaded successfully:', product.title);
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-printibay-gray-medium/20">
                            <div className="text-center">
                              <div className="text-4xl mb-2">📦</div>
                              <div className="text-xs text-printibay-gray-dark">No Image Available</div>
                              <div className="text-xs text-printibay-gray-dark mt-1">{product.title}</div>
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <h3 className="font-semibold text-sm text-printibay-charcoal group-hover:text-printibay-orange transition-colors mb-2 flex-grow line-clamp-2 leading-snug">
                        {product.title}
                      </h3>
                      <Button
                        variant="primary"
                        size="sm"
                        className="w-full mt-auto text-xs bg-printibay-orange hover:bg-printibay-orange/90 group-hover:bg-printibay-orange text-white"
                        asChild
                      >
                        <Link href={`/products/${product.slug}/configure`}>
                          <Settings className="mr-1.5 h-3.5 w-3.5" />
                          Configure / Quote
                        </Link>
                      </Button>
                    </div>
                    )
                  })}
                </div>
              </section>
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-lg border border-printibay-gray-medium/30">
              <FilterIcon className="mx-auto h-16 w-16 text-printibay-orange/30 mb-6" />
              <h3 className="text-2xl font-semibold text-printibay-charcoal mb-3">No Products Match Your Filters</h3>
              <p className="text-printibay-charcoal/70 mb-6 max-w-md mx-auto">
                Try adjusting your search terms, clearing some category filters, or view all our available products.
              </p>
              <Button
                variant="primary"
                onClick={clearAllFilters}
                className="bg-printibay-orange hover:bg-printibay-orange/90 px-8 py-3 text-base"
              >
                Show All Products
              </Button>
            </div>
          )}
        </main>
      </div>
    </>
  )
}
