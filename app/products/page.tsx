"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useMemo, useEffect, useRef } from "react" // Added React for forwardRef if needed
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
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

interface ProductItem {
  name: string
  slug: string // Added slug property
  imageSrc?: string
  imageQuery?: string
}

interface ProductCategory {
  id: string
  icon: string
  name: string
  description: string
  imageQuery: string // For category banner
  imageSrc: string // For category banner
  products: ProductItem[]
}

// Helper function to generate slugs (simple version)
const generateSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/[^\w-]+/g, "") // Remove non-word characters except hyphens
    .replace(/--+/g, "-") // Replace multiple hyphens with single
    .replace(/^-+|-+$/g, "") // Trim hyphens from start/end
}

const productCatalogData: ProductCategory[] = [
  {
    id: "general-promotional",
    icon: "🎯",
    name: "General & Promotional Products",
    description: "High-quality custom items to elevate your brand presence and make lasting impressions.",
    imageQuery:
      "Modern flat lay of diverse promotional products: enamel pins, keychains, bottle openers, tie clips, medals, lanyards. Printibay orange and charcoal accents, clean background.",
    imageSrc: "/images/products/category-general-promotional.png",
    products: [
      {
        name: "Soft Enamel Lapel Pin",
        slug: "soft-enamel-lapel-pin",
        imageSrc: "/images/products/items/soft-enamel-lapel-pin.png",
        imageQuery: "High quality soft enamel lapel pin with butterfly clutch",
      },
      {
        name: "Hard Enamel Lapel Pin",
        slug: "hard-enamel-lapel-pin",
        imageSrc: "/images/products/items/hard-enamel-lapel-pin.png",
        imageQuery: "Premium hard enamel lapel pin with polished gold finish",
      },
      {
        name: "Glitter Enamel Lapel Pin",
        slug: "glitter-enamel-lapel-pin",
        imageQuery: "Sparkling glitter enamel lapel pin, vibrant colors",
      },
      {
        name: "Glow-in-the-Dark Enamel Lapel Pin",
        slug: "glow-in-the-dark-enamel-lapel-pin",
        imageQuery: "Luminous glow-in-the-dark enamel pin, custom shape",
      },
      {
        name: "Soft Enamel Keychain",
        slug: "soft-enamel-keychain",
        imageSrc: "/images/products/items/soft-enamel-keychain.png",
        imageQuery: "Custom soft enamel keychain with sturdy ring",
      },
      {
        name: "Hard Enamel Keychain",
        slug: "hard-enamel-keychain",
        imageQuery: "Premium hard enamel keychain with polished gold finish and sturdy ring",
      },
      {
        name: "Bottle Opener (Soft Enamel, Antique Brass/Nickel)",
        slug: "soft-enamel-bottle-opener",
        imageSrc: "/images/products/product-bottle-openers.png",
        imageQuery: "Custom bottle opener with soft enamel design, available in antique brass and nickel finishes",
      },
      {
        name: "Tie Clip (Soft Enamel)",
        slug: "soft-enamel-tie-clip",
        imageSrc: "/images/products/product-tie-clips.png",
        imageQuery: "Elegant tie clip with custom soft enamel logo",
      },
      {
        name: "Cufflinks (Soft Enamel)",
        slug: "soft-enamel-cufflinks",
        imageQuery: "Pair of custom soft enamel cufflinks, corporate design",
      },
      {
        name: "Coins (Soft Enamel)",
        slug: "soft-enamel-coins",
        imageQuery: "Custom challenge coin with soft enamel detailing, antique finish",
      },
      {
        name: "Medals (Soft Enamel, Ribbon attached)",
        slug: "soft-enamel-medals",
        imageQuery: "Custom award medal with soft enamel design and attached ribbon",
      },
      {
        name: "Pet Tag (Soft Enamel or Printed)",
        slug: "custom-pet-tag",
        imageQuery: "Custom pet ID tag, available in soft enamel or printed designs",
      },
      {
        name: "Bag Hanger (Soft Enamel or Printed)",
        slug: "custom-bag-hanger",
        imageQuery: "Foldable bag hanger with custom soft enamel or printed top",
      },
      { name: "PVC Keychain", slug: "pvc-keychain", imageQuery: "Custom 2D PVC keychain, flexible and durable" },
      {
        name: "PVC Patch (Hook & Loop)",
        slug: "pvc-patch-hook-loop",
        imageSrc: "/images/products/product-pvc-patches.png",
        imageQuery: "Custom PVC patch with hook and loop backing, tactical design",
      },
      {
        name: "Printed Lanyards (Lobster Hook / Safety Buckle / Breakaway)",
        slug: "printed-lanyards",
        imageQuery: "Full-color printed lanyards with various attachments: lobster hook, safety buckle, breakaway clip",
      },
    ],
  },
  {
    id: "industrial-branding",
    icon: "🛠️",
    name: "Industrial & Branding Materials",
    description:
      "Durable and precision-crafted materials for industrial identification and robust branding applications.",
    imageQuery:
      "Collection of industrial tags and branding materials: phenolic labels, stainless steel engraved tags, brass tags, chromed badges, acrylic cutouts. Rugged and precise, printibay style.",
    imageSrc: "/images/products/category-industrial-branding.png",
    products: [
      {
        name: "Phenolic Label / Phenolic Tags (Heat/chemical/fire resistant)",
        slug: "phenolic-tags",
        imageSrc: "/images/products/items/phenolic-tag-engraved.png",
        imageQuery: "Set of durable engraved phenolic tags for industrial use, heat, chemical and fire resistant",
      },
      {
        name: "Stainless Steel Engraved Tags",
        slug: "stainless-steel-engraved-tags",
        imageSrc: "/images/products/items/stainless-steel-tag.png",
        imageQuery: "Brushed stainless steel tag with precise laser engraving",
      },
      {
        name: "Brass Metal Tags",
        slug: "brass-metal-tags",
        imageQuery: "Polished brass metal tag with custom engraving",
      },
      {
        name: "Chromed Metal Badges",
        slug: "chromed-metal-badges",
        imageQuery: "Shiny chromed metal badges with embossed logo",
      },
      {
        name: "Antique Copper Label",
        slug: "antique-copper-label",
        imageQuery: "Engraved label plate made from antique copper, vintage style",
      },
      {
        name: "Acrylic Tags / Cutouts",
        slug: "acrylic-tags-cutouts",
        imageQuery: "Laser-cut acrylic tags in various colors and shapes",
      },
      {
        name: "Custom Name Badges (Metallic or PVC)",
        slug: "custom-name-badges",
        imageQuery:
          "Professional custom name badges, available in metallic or PVC materials, with magnetic or pin backing",
      },
    ],
  },
  {
    id: "vehicle-branding",
    icon: "🚗",
    name: "Vehicle Branding Products",
    description: "Transform your vehicles into moving advertisements with our high-impact wraps and decals.",
    imageQuery:
      "Dynamic showcase of vehicle branding: a fully wrapped van, partial truck graphics, die-cut bike stickers, reflective decals. Printibay orange and charcoal, motion blur.",
    imageSrc: "/images/products/category-vehicle-branding.png",
    products: [
      {
        name: "Vehicle Sticker (Full Vinyl Wrap)",
        slug: "full-vehicle-vinyl-wrap",
        imageSrc: "/images/products/items/vehicle-vinyl-wrap-detail.png",
        imageQuery: "Close up detail of a high-quality full vinyl vehicle wrap",
      },
      {
        name: "Vehicle Sticker (Partial or Side Panel)",
        slug: "partial-vehicle-wrap",
        imageQuery: "Partial vehicle wrap graphics on a commercial van side panel",
      },
      {
        name: "Die-Cut Stickers for Bikes",
        slug: "die-cut-bike-stickers",
        imageSrc: "/images/products/items/die-cut-decals.png",
        imageQuery: "Custom die-cut vinyl stickers for bicycles and motorcycles",
      },
      {
        name: "Truck & Van Branding (Full/Side Panels)",
        slug: "truck-van-branding",
        imageQuery: "Full and partial branding graphics for trucks and vans",
      },
      {
        name: "Reflective Vehicle Decals",
        slug: "reflective-vehicle-decals",
        imageQuery: "High-visibility reflective decals for vehicles, safety and branding",
      },
      {
        name: "Magnetic Vehicle Branding Panel",
        slug: "magnetic-vehicle-panel",
        imageQuery: "Removable magnetic branding panels for vehicles, custom printed",
      },
      {
        name: "Fleet Branding Kit (Multiple Vehicle Coordination)",
        slug: "fleet-branding-kit",
        imageQuery: "Coordinated set of branding decals for a fleet of vehicles",
      },
    ],
  },
  {
    id: "commercial-stationery",
    icon: "🖨️",
    name: "Commercial & Stationery Printing",
    description: "Comprehensive printing solutions for your business needs, from stationery to large format displays.",
    imageQuery:
      "Assortment of commercial printing: business cards, flyers, brochures, label stickers, silkscreen boards, wall graphics, signage, exhibition stands. Professional and vibrant, printibay design.",
    imageSrc: "/images/products/category-commercial-stationery.png",
    products: [
      {
        name: "Business Cards (Standard/Embossed/Custom Finish)",
        slug: "custom-business-cards",
        imageSrc: "/images/products/items/premium-business-card-stack.png",
        imageQuery: "Stack of thick premium business cards with spot UV, embossed, and custom finishes",
      },
      {
        name: "Flyers (Multi-size)",
        slug: "marketing-flyers",
        imageQuery: "Collection of A4, A5, DL marketing flyers, various designs",
      },
      {
        name: "Brochures (Folded or Flat)",
        slug: "printed-brochures",
        imageSrc: "/images/products/items/folded-brochures.png",
        imageQuery: "Collection of professionally designed tri-fold, bi-fold, or flat brochures",
      },
      {
        name: "Label Stickers (Roll or Cut Sheet)",
        slug: "custom-label-stickers",
        imageQuery: "Custom printed label stickers on a roll and as cut sheets, various materials",
      },
      {
        name: "Silkscreen-Printed Boards or Panels",
        slug: "silkscreen-printed-boards",
        imageQuery: "Silkscreen printed signs on PVC, metal, or wooden boards and panels",
      },
      {
        name: "Wall Branding Stickers",
        slug: "wall-branding-stickers",
        imageQuery: "Large format custom wall branding stickers and murals for office or retail interiors",
      },
      {
        name: "Signage (Indoor, Outdoor, Acrylic, PVC Foam, Illuminated)",
        slug: "custom-signage",
        imageQuery:
          "Assortment of custom signage: indoor acrylic signs, outdoor PVC foam boards, illuminated lightboxes",
      },
      {
        name: "Exhibition Stands (Pop-ups, Booths, Display Boards)",
        slug: "exhibition-stands",
        imageQuery: "Portable exhibition stands including pop-up displays, booth backdrops, and display boards",
      },
      {
        name: "Acrylic Boards / Display Plates / Menu Boards",
        slug: "acrylic-display-boards",
        imageQuery: "Custom acrylic boards, display plates, and menu boards with UV printing or engraving",
      },
    ],
  },
  {
    id: "packaging-custom-boxes",
    icon: "📦",
    name: "Packaging & Custom Boxes",
    description: "Tailor-made packaging solutions that protect your products and enhance your brand identity.",
    imageQuery:
      "Variety of custom packaging: rigid product boxes, gift boxes with foam lining, food trays, corrugated shipping boxes, printed shopping bags. Elegant and functional, printibay branding.",
    imageSrc: "/images/products/category-packaging-boxes.png",
    products: [
      {
        name: "Product Packaging Boxes (Rigid/Foldable)",
        slug: "custom-product-packaging",
        imageSrc: "/images/products/items/custom-rigid-box.png",
        imageQuery: "Luxury rigid product box with magnetic closure and foil stamping, or custom foldable boxes",
      },
      {
        name: "Gift Boxes (Foam/Fabric-lined)",
        slug: "custom-gift-boxes",
        imageQuery: "Elegant custom gift boxes with foam or fabric lining for premium products",
      },
      {
        name: "Chocolate Boxes / Food Trays / Kraft Meal Packs",
        slug: "food-packaging",
        imageQuery: "Custom food-grade packaging: chocolate boxes, disposable food trays, and kraft meal packs",
      },
      {
        name: "Custom Corrugated Shipping Boxes",
        slug: "custom-shipping-boxes",
        imageQuery: "Branded corrugated shipping boxes with custom logo print, various sizes",
      },
      {
        name: "Printed Shopping Bags (Paper or Fabric)",
        slug: "printed-shopping-bags",
        imageQuery: "Custom printed shopping bags made from paper or fabric, with brand logo and various handle types",
      },
    ],
  },
  {
    id: "on-site-services",
    icon: "🛠️",
    name: "On-Site Services",
    description:
      "Convenient and professional services delivered directly at your location for seamless project execution.",
    imageQuery:
      "Professional performing on-site mobile engraving on an industrial panel, and another applying custom cut vinyl graphics to an office window. Printibay service van in background.",
    imageSrc: "/images/products/category-on-site-services.png",
    products: [
      {
        name: "Mobile Engraving (On-location)",
        slug: "mobile-engraving-service",
        imageSrc: "/images/products/items/mobile-engraving-service.png",
        imageQuery: "Technician performing on-site mobile engraving on equipment or large items",
      },
      {
        name: "Custom Cut Vinyl for Wall/Window Graphics",
        slug: "on-site-vinyl-application",
        imageQuery: "Professional applying custom cut vinyl graphics to an office window or wall on-site",
      },
    ],
  },
]

const ProductSkeletonCard = () => (
  <div className="bg-white p-3.5 rounded-xl shadow-sm border border-printibay-gray-medium/20 flex flex-col group overflow-hidden">
    <Skeleton className="w-full aspect-[4/3] rounded-lg bg-printibay-gray-medium/30 mb-3" />
    <Skeleton className="h-5 w-3/4 mb-2 rounded bg-printibay-gray-medium/30" />
    <Skeleton className="h-9 w-full mt-auto rounded-md bg-printibay-gray-medium/30" />
  </div>
)

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [sortOrder, setSortOrder] = useState("name-asc")
  const [isLoading, setIsLoading] = useState(true)
  const [mainHeaderHeight, setMainHeaderHeight] = useState(109) // Default to user's 109px

  const filterBarContainerRef = useRef<HTMLDivElement>(null)
  const filterBarItselfRef = useRef<HTMLDivElement>(null)
  const [isFilterBarFixed, setIsFilterBarFixed] = useState(false)
  const [filterBarHeight, setFilterBarHeight] = useState(0)
  const originalFilterBarTopRef = useRef(0)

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
    let catalog = productCatalogData.map((category) => ({
      ...category,
      products: category.products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase())),
    }))
    if (selectedCategories.length > 0) {
      catalog = catalog.filter((category) => selectedCategories.includes(category.id))
    }
    catalog = catalog.filter((category) => category.products.length > 0)
    catalog.forEach((category) => {
      category.products.sort((a, b) => {
        if (sortOrder === "name-asc") return a.name.localeCompare(b.name)
        if (sortOrder === "name-desc") return b.name.localeCompare(a.name)
        return 0
      })
    })
    return catalog
  }, [searchTerm, selectedCategories, sortOrder])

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
              {productCatalogData.map((category) => (
                <DropdownMenuCheckboxItem
                  key={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryChange(category.id)}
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
    <div className="bg-printibay-gray-soft min-h-screen">
      <div className="container mx-auto px-4 md:px-6 pt-8 md:pt-12">
        <Breadcrumb className="mb-6 md:mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Our Products</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <header className="text-center mb-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal">Our Products</h1>
          <p className="mt-3 text-lg text-printibay-charcoal/70 max-w-2xl mx-auto">
            Explore our comprehensive range of printing, branding, and promotional solutions tailored to your needs.
          </p>
        </header>
      </div>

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
              <section key={category.id} aria-labelledby={category.id}>
                <div className="flex items-center mb-4">
                  <span className="text-2xl md:text-3xl mr-3">{category.icon}</span>
                  <h2
                    id={category.id}
                    className="font-heading text-xl md:text-2xl font-semibold text-printibay-charcoal"
                  >
                    {category.name}
                  </h2>
                </div>
                <div className="relative w-full h-40 md:h-56 rounded-xl overflow-hidden shadow-lg mb-6 bg-printibay-gray-medium">
                  <Image
                    src={category.imageSrc || "/placeholder.svg?width=1000&height=350&query=category+banner"}
                    alt={`${category.name} category banner`}
                    layout="fill"
                    objectFit="cover"
                    priority={productCatalogData.indexOf(category) < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                  <p className="absolute bottom-4 left-4 md:bottom-5 md:left-5 text-printibay-white text-base md:text-lg font-semibold max-w-xl p-1.5 bg-black/40 rounded-md text-shadow">
                    {category.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {category.products.map((product) => (
                    <div
                      key={product.name}
                      className="bg-white p-3.5 rounded-xl shadow-sm border border-printibay-gray-medium/20 flex flex-col group overflow-hidden hover:shadow-xl hover:border-printibay-orange/50 transition-all duration-300 ease-out"
                    >
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 bg-printibay-gray-soft group-hover:scale-105 transition-transform duration-300">
                        <Image
                          src={
                            product.imageSrc ||
                            `/placeholder.svg?width=400&height=300&query=${encodeURIComponent(product.name) || "/placeholder.svg"}`
                          }
                          alt={product.name}
                          layout="fill"
                          objectFit="cover"
                        />
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <h3 className="font-semibold text-sm text-printibay-charcoal group-hover:text-printibay-orange transition-colors mb-2 flex-grow line-clamp-2 leading-snug">
                        {product.name}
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
                  ))}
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
    </div>
  )
}
