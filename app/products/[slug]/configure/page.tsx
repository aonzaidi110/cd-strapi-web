"use client"

import type React from "react" // Added type React
import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ChevronLeft, UploadCloud, ShoppingCart, MessageSquare, Minus, Plus, Eye } from "lucide-react" // Added Eye icon

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter, // Added DialogFooter
  DialogClose, // Added DialogClose
} from "@/components/ui/dialog" // Added Dialog components
import { ScrollArea } from "@/components/ui/scroll-area" // Added ScrollArea
import { cn } from "@/lib/utils"

// Types (simplified for brevity, expand as needed)
interface ProductOption {
  id: string
  name: string
  additionalPrice: number // Additive price
  icon?: string // e.g. for material image
  colors?: string[] // for PVC color swatches
}

interface TieredPrice {
  minQuantity: number
  pricePerUnit: number
}

interface Accessory {
  id: string
  name: string
  price: number
}

interface ProductData {
  slug: string
  name: string
  category: string
  description: string
  baseImageUrl: string
  gallery?: string[]
  materials: ProductOption[]
  sizes: ProductOption[]
  finishes: ProductOption[]
  quantityTiers: TieredPrice[]
  accessories: Accessory[]
  defaultSelections: {
    material: string
    size: string
    finish: string
    quantity: number
    delivery: string
  }
  deliveryOptions: {
    standard: { name: string; days: string; price: number }
    rush: { name: string; days: string; price: number; surchargePercent: number }
  }
  baseUnitPrice?: number // Optional: if quantityTiers are not exhaustive or for a base reference
}

// Mock Product Data (Expanded) - REMAINS THE SAME
const productsDatabase: Record<string, ProductData> = {
  "soft-enamel-lapel-pin": {
    slug: "soft-enamel-lapel-pin",
    name: "Soft Enamel Lapel Pin",
    category: "Promotional Products",
    description: "Customize material, finish, quantity and accessories for your perfect lapel pin.",
    baseImageUrl: "/images/products/items/soft-enamel-lapel-pin.png",
    gallery: [
      "/images/products/items/soft-enamel-lapel-pin.png",
      "/images/products/items/hard-enamel-lapel-pin.png",
      "/images/products/product-lapel-pins.jpg",
    ],
    materials: [
      { id: "zinc-alloy", name: "Zinc Alloy (Standard)", additionalPrice: 0 },
      { id: "brass", name: "Brass", additionalPrice: 0.3 },
      { id: "iron", name: "Iron", additionalPrice: -0.1 },
    ],
    sizes: [
      { id: "1.00", name: '1.00"', additionalPrice: 0 },
      { id: "1.25", name: '1.25"', additionalPrice: 0.2 },
      { id: "1.50", name: '1.50"', additionalPrice: 0.4 },
      { id: "custom", name: "Custom Size", additionalPrice: 0.6 },
    ],
    finishes: [
      { id: "polished-gold", name: "Polished Gold", additionalPrice: 0 },
      { id: "polished-nickel", name: "Polished Nickel", additionalPrice: 0 },
      { id: "antique-brass", name: "Antique Brass", additionalPrice: 0.15 },
      { id: "dye-black", name: "Dye Black", additionalPrice: 0.2 },
    ],
    quantityTiers: [
      { minQuantity: 50, pricePerUnit: 5.0 },
      { minQuantity: 100, pricePerUnit: 3.5 },
      { minQuantity: 250, pricePerUnit: 2.75 },
      { minQuantity: 500, pricePerUnit: 2.25 },
      { minQuantity: 1000, pricePerUnit: 1.95 },
    ],
    accessories: [
      { id: "butterfly-clutch", name: "Butterfly Clutch (Standard)", price: 0 },
      { id: "rubber-clutch", name: "Rubber Clutch", price: 0.1 },
      { id: "deluxe-clutch", name: "Deluxe Clutch", price: 0.25 },
      { id: "safety-pin", name: "Safety Pin", price: 0.15 },
      { id: "magnet", name: "Magnet Backing", price: 0.5 },
    ],
    defaultSelections: {
      material: "zinc-alloy",
      size: "1.00",
      finish: "polished-gold",
      quantity: 100,
      delivery: "standard",
    },
    deliveryOptions: {
      standard: { name: "Standard", days: "7-10", price: 0 },
      rush: { name: "Rush", days: "2-3", price: 0, surchargePercent: 10 },
    },
  },
  "hard-enamel-lapel-pin": {
    slug: "hard-enamel-lapel-pin",
    name: "Hard Enamel Lapel Pin",
    category: "Promotional Products",
    description: "Premium hard enamel pins with a smooth, durable finish.",
    baseImageUrl: "/images/products/items/hard-enamel-lapel-pin.png",
    gallery: ["/images/products/items/hard-enamel-lapel-pin.png", "/images/products/items/soft-enamel-lapel-pin.png"],
    materials: [
      { id: "brass-hard", name: "Brass (Standard Hard Enamel)", additionalPrice: 0.2 },
      { id: "iron-hard", name: "Iron (Hard Enamel)", additionalPrice: 0 },
    ],
    sizes: [
      { id: "0.75", name: '0.75"', additionalPrice: 0 },
      { id: "1.00", name: '1.00"', additionalPrice: 0.15 },
      { id: "1.25", name: '1.25"', additionalPrice: 0.3 },
    ],
    finishes: [
      { id: "polished-gold", name: "Polished Gold", additionalPrice: 0 },
      { id: "polished-silver", name: "Polished Silver", additionalPrice: 0 },
      { id: "black-nickel", name: "Black Nickel", additionalPrice: 0.1 },
    ],
    quantityTiers: [
      { minQuantity: 50, pricePerUnit: 5.5 },
      { minQuantity: 100, pricePerUnit: 4.0 },
      { minQuantity: 250, pricePerUnit: 3.25 },
      { minQuantity: 500, pricePerUnit: 2.75 },
      { minQuantity: 1000, pricePerUnit: 2.45 },
    ],
    accessories: [
      { id: "butterfly-clutch", name: "Butterfly Clutch (Standard)", price: 0 },
      { id: "deluxe-clutch", name: "Deluxe Clutch", price: 0.25 },
      { id: "magnet", name: "Magnet Backing", price: 0.5 },
    ],
    defaultSelections: {
      material: "brass-hard",
      size: "1.00",
      finish: "polished-gold",
      quantity: 100,
      delivery: "standard",
    },
    deliveryOptions: {
      standard: { name: "Standard", days: "10-14", price: 0 },
      rush: { name: "Rush", days: "5-7", price: 0, surchargePercent: 15 },
    },
  },
  "phenolic-tags": {
    slug: "phenolic-tags",
    name: "Phenolic Tags",
    category: "Industrial & Branding Materials",
    description: "Durable, engraved phenolic tags for industrial applications.",
    baseImageUrl: "/images/products/items/phenolic-tag-engraved.png",
    materials: [
      { id: "phenolic-black-white", name: "Black Phenolic (White Text)", additionalPrice: 0 },
      { id: "phenolic-white-black", name: "White Phenolic (Black Text)", additionalPrice: 0 },
      { id: "phenolic-red-white", name: "Red Phenolic (White Text)", additionalPrice: 0.1 },
    ],
    sizes: [
      { id: "2x1", name: '2" x 1"', additionalPrice: 0 },
      { id: "3x1.5", name: '3" x 1.5"', additionalPrice: 0.5 },
      { id: "custom", name: "Custom Size", additionalPrice: 1.0 },
    ],
    finishes: [
      { id: "standard-cut", name: "Standard Cut", additionalPrice: 0 },
      { id: "rounded-corners", name: "Rounded Corners", additionalPrice: 0.05 },
    ],
    quantityTiers: [
      { minQuantity: 10, pricePerUnit: 4.0 },
      { minQuantity: 50, pricePerUnit: 2.5 },
      { minQuantity: 100, pricePerUnit: 1.75 },
      { minQuantity: 250, pricePerUnit: 1.25 },
    ],
    accessories: [
      { id: "holes-2", name: "Two Mounting Holes", price: 0.05 },
      { id: "adhesive-backing", name: "Adhesive Backing", price: 0.2 },
    ],
    defaultSelections: {
      material: "phenolic-black-white",
      size: "2x1",
      finish: "standard-cut",
      quantity: 50,
      delivery: "standard",
    },
    deliveryOptions: {
      standard: { name: "Standard", days: "5-7", price: 0 },
      rush: { name: "Rush", days: "1-2", price: 0, surchargePercent: 20 },
    },
  },
}

const getProductBySlug = (slug: string): ProductData | undefined => {
  return productsDatabase[slug]
}

export default function ProductConfigurePage() {
  const params = useParams()
  const slug = typeof params.slug === "string" ? params.slug : ""

  const [product, setProduct] = useState<ProductData | null>(null)

  const [selectedMaterial, setSelectedMaterial] = useState("")
  const [selectedSize, setSelectedSize] = useState("")
  const [customSize, setCustomSize] = useState("")
  const [selectedFinish, setSelectedFinish] = useState("")
  const [quantity, setQuantity] = useState(100)
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>([])
  const [designNotes, setDesignNotes] = useState("")
  const [selectedDelivery, setSelectedDelivery] = useState("standard")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false) // State for summary modal

  useEffect(() => {
    if (slug) {
      const fetchedProduct = getProductBySlug(slug)
      if (fetchedProduct) {
        setProduct(fetchedProduct)
        setSelectedMaterial(fetchedProduct.defaultSelections.material)
        setSelectedSize(fetchedProduct.defaultSelections.size)
        setSelectedFinish(fetchedProduct.defaultSelections.finish)
        setQuantity(fetchedProduct.defaultSelections.quantity)
        setSelectedDelivery(fetchedProduct.defaultSelections.delivery)
        const standardAccessory = fetchedProduct.accessories.find((acc) => acc.price === 0)
        if (standardAccessory) {
          setSelectedAccessories([standardAccessory.id])
        }
      }
    }
  }, [slug])

  const { totalPrice, pricePerUnit, startingPrice } = useMemo(() => {
    if (!product) return { totalPrice: 0, pricePerUnit: 0, startingPrice: 0 }

    const tier = product.quantityTiers
      .slice()
      .reverse()
      .find((t) => quantity >= t.minQuantity)
    const baseUnitPriceForTier = tier
      ? tier.pricePerUnit
      : product.quantityTiers[0]?.pricePerUnit || product.baseUnitPrice || 5

    const materialCost = product.materials.find((m) => m.id === selectedMaterial)?.additionalPrice || 0
    const sizeCost = product.sizes.find((s) => s.id === selectedSize)?.additionalPrice || 0
    const finishCost = product.finishes.find((f) => f.id === selectedFinish)?.additionalPrice || 0
    const accessoriesCost = selectedAccessories.reduce((total, accId) => {
      const acc = product.accessories.find((a) => a.id === accId)
      return total + (acc?.price || 0)
    }, 0)

    const currentPricePerUnit = baseUnitPriceForTier + materialCost + sizeCost + finishCost + accessoriesCost
    let currentTotalPrice = currentPricePerUnit * quantity

    if (selectedDelivery === "rush" && product.deliveryOptions.rush.surchargePercent > 0) {
      currentTotalPrice *= 1 + product.deliveryOptions.rush.surchargePercent / 100
    }

    const finalPricePerUnit = quantity > 0 ? currentTotalPrice / quantity : 0
    const lowestTierPrice =
      product.quantityTiers[product.quantityTiers.length - 1]?.pricePerUnit ||
      product.quantityTiers[0]?.pricePerUnit ||
      0

    return {
      totalPrice: currentTotalPrice,
      pricePerUnit: finalPricePerUnit,
      startingPrice: lowestTierPrice,
    }
  }, [product, selectedMaterial, selectedSize, quantity, selectedFinish, selectedAccessories, selectedDelivery])

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-printibay-gray-soft font-dmsans-mono">
        Loading product details...
      </div>
    )
  }

  const handleQuantityChange = (value: number) => {
    const minQty = product.quantityTiers[0]?.minQuantity || 50
    setQuantity(Math.max(minQty, value))
  }

  const handleAccessoryToggle = (accessoryId: string) => {
    setSelectedAccessories((prev) =>
      prev.includes(accessoryId) ? prev.filter((id) => id !== accessoryId) : [...prev, accessoryId],
    )
  }

  const nextImage = () => {
    if (product.gallery && product.gallery.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % product.gallery!.length)
    }
  }
  const prevImage = () => {
    if (product.gallery && product.gallery.length > 0) {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + product.gallery!.length) % product.gallery!.length)
    }
  }

  const currentProductImage = product.gallery ? product.gallery[currentImageIndex] : product.baseImageUrl

  const ConfigurationStep = ({ title, step, children }: { title: string; step: number; children: React.ReactNode }) => (
    <section
      aria-labelledby={`step-${step}-title`}
      className="py-6 md:py-8 border-b border-printibay-gray-medium/30 last:border-b-0"
    >
      <h2 id={`step-${step}-title`} className="text-lg md:text-xl font-heading mb-4">
        <span className="text-printibay-orange mr-2">{step}.</span>
        {title}
      </h2>
      {children}
    </section>
  )

  const renderSummaryDetails = () => (
    <div className="space-y-2.5 text-sm font-body">
      <div className="flex justify-between">
        <span className="text-printibay-charcoal/70">Material:</span>{" "}
        <span className="font-semibold text-right">
          {product.materials.find((m) => m.id === selectedMaterial)?.name}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-printibay-charcoal/70">Size:</span>{" "}
        <span className="font-semibold text-right">
          {selectedSize === "custom" ? customSize || "Custom" : product.sizes.find((s) => s.id === selectedSize)?.name}
        </span>
      </div>
      <div className="flex justify-between">
        <span className="text-printibay-charcoal/70">Finish:</span>{" "}
        <span className="font-semibold text-right">{product.finishes.find((f) => f.id === selectedFinish)?.name}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-printibay-charcoal/70">Quantity:</span>{" "}
        <span className="font-semibold text-right">{quantity} pcs</span>
      </div>
      {selectedAccessories.length > 0 && (
        <div className="flex justify-between">
          <span className="text-printibay-charcoal/70">Accessories:</span>
          <span className="font-semibold text-right">
            {selectedAccessories.map((accId) => product.accessories.find((a) => a.id === accId)?.name).join(", ")}
          </span>
        </div>
      )}
      <div className="flex justify-between">
        <span className="text-printibay-charcoal/70">Delivery:</span>{" "}
        <span className="font-semibold text-right">
          {selectedDelivery === "standard" ? product.deliveryOptions.standard.name : product.deliveryOptions.rush.name}
        </span>
      </div>
      {uploadedFile && (
        <div className="flex justify-between">
          <span className="text-printibay-charcoal/70">Design File:</span>{" "}
          <span className="font-semibold text-right truncate" title={uploadedFile.name}>
            {uploadedFile.name}
          </span>
        </div>
      )}
      {designNotes && (
        <div className="flex flex-col text-left">
          <span className="text-printibay-charcoal/70">Notes:</span>{" "}
          <p className="font-normal text-xs text-printibay-charcoal/90 whitespace-pre-wrap">{designNotes}</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="bg-printibay-gray-soft min-h-screen font-dmsans-mono text-printibay-charcoal overflow-x-hidden">
      <style jsx global>{`
  body { font-family: var(--font-dmsans-mono), monospace; }
  h1, h2, h3, h4, h5, h6 { font-family: var(--font-pilu), var(--font-dmsans), sans-serif; font-weight: 700; letter-spacing: -0.025em; }
  p { line-height: 1.65; }
  .font-heading { font-family: var(--font-pilu), var(--font-dmsans), sans-serif; }
  .font-body { font-family: var(--font-dmsans-mono), monospace; }
`}</style>

      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* MODIFICATION START: Add "Back to Products" link */}
        <div className="mb-4">
          {" "}
          {/* Added mb-4 for spacing */}
          <Link
            href="/products"
            className="flex items-center text-sm text-printibay-orange hover:underline font-medium"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Products
          </Link>
        </div>
        {/* MODIFICATION END */}

        <div className="mb-6 md:mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <Breadcrumb>
            <BreadcrumbList className="text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/products">Products</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/products?category=${product.category.toLowerCase().replace(/\s+/g, "-")}`}>
                    {product.category}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <header className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-2">{product.name}</h1>
          <p className="text-base md:text-lg text-printibay-charcoal/80 font-body max-w-3xl">{product.description}</p>
        </header>

        <div className="flex flex-col lg:flex-row gap-10 md:gap-16">
          {/* Left Column: Image Preview */}
          <div className="lg:w-2/5 xl:w-1/3">
            {/* This parent div constrains the sticky element */}
            <div className="sticky top-24 space-y-4">
              {" "}
              {/* Adjusted top to 24 (96px) for header clearance */}
              <div className="relative aspect-square bg-white rounded-lg shadow-xl overflow-hidden border border-printibay-gray-medium/30">
                <Image
                  src={currentProductImage || "/placeholder.svg?width=600&height=600&query=product+image"}
                  alt={product.name}
                  layout="fill"
                  objectFit="contain"
                  className="p-6 md:p-8 transition-opacity duration-300"
                />
                {product.gallery && product.gallery.length > 1 && (
                  <>
                    <Button
                      onClick={prevImage}
                      variant="outline"
                      size="icon"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      onClick={nextImage}
                      variant="outline"
                      size="icon"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5 rotate-180" />
                    </Button>
                  </>
                )}
              </div>
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex justify-center gap-2">
                  {product.gallery.map((imgSrc, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={cn(
                        "w-14 h-14 rounded-md overflow-hidden border-2 transition-all",
                        index === currentImageIndex
                          ? "border-printibay-orange"
                          : "border-transparent hover:border-printibay-gray-medium",
                      )}
                    >
                      <Image
                        src={imgSrc || "/placeholder.svg"}
                        alt={`Thumbnail ${index + 1}`}
                        width={56}
                        height={56}
                        objectFit="cover"
                      />
                    </button>
                  ))}
                </div>
              )}
              <div className="text-center pt-2">
                <span className="bg-printibay-orange/10 text-printibay-orange font-semibold py-2 px-4 rounded-full text-sm">
                  Starts at SAR {startingPrice.toFixed(2)} / pc
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Configuration Form */}
          <div className="lg:w-3/5 xl:w-2/3">
            <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl border border-printibay-gray-medium/30">
              <ConfigurationStep title="Material" step={1}>
                <RadioGroup
                  value={selectedMaterial}
                  onValueChange={setSelectedMaterial}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4"
                >
                  {product.materials.map((mat) => (
                    <Label
                      key={mat.id}
                      htmlFor={`mat-${mat.id}`}
                      className={cn(
                        "border rounded-md p-3.5 flex flex-col items-center justify-center text-center cursor-pointer hover:border-printibay-orange transition-all h-full",
                        selectedMaterial === mat.id
                          ? "border-printibay-orange ring-2 ring-printibay-orange bg-printibay-orange/5"
                          : "border-printibay-gray-medium/70",
                      )}
                    >
                      <RadioGroupItem value={mat.id} id={`mat-${mat.id}`} className="sr-only" />
                      <span className="text-xs font-medium">{mat.name}</span>
                      {mat.additionalPrice !== 0 && (
                        <span className="text-xxs text-printibay-charcoal/60">
                          {mat.additionalPrice > 0
                            ? `+SAR ${mat.additionalPrice.toFixed(2)}`
                            : `-SAR ${Math.abs(mat.additionalPrice).toFixed(2)}`}
                        </span>
                      )}
                    </Label>
                  ))}
                </RadioGroup>
              </ConfigurationStep>

              <ConfigurationStep title="Size" step={2}>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger id="size-select" className="border-printibay-gray-medium/70 h-11 text-sm">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes.map((size) => (
                      <SelectItem key={size.id} value={size.id} className="text-xs">
                        {size.name}{" "}
                        {size.additionalPrice !== 0 &&
                          `(${size.additionalPrice > 0 ? "+" : ""}SAR ${size.additionalPrice.toFixed(2)})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedSize === "custom" && (
                  <Input
                    type="text"
                    placeholder="Enter custom dimensions (e.g., 1.75in x 2in)"
                    value={customSize}
                    onChange={(e) => setCustomSize(e.target.value)}
                    className="mt-3 border-printibay-gray-medium/70 h-11 text-sm"
                  />
                )}
              </ConfigurationStep>

              <ConfigurationStep title="Finish" step={3}>
                <Select value={selectedFinish} onValueChange={setSelectedFinish}>
                  <SelectTrigger id="finish-select" className="border-printibay-gray-medium/70 h-11 text-sm">
                    <SelectValue placeholder="Select finish" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.finishes.map((finish) => (
                      <SelectItem key={finish.id} value={finish.id} className="text-xs">
                        {finish.name}{" "}
                        {finish.additionalPrice !== 0 &&
                          `(${finish.additionalPrice > 0 ? "+" : ""}SAR ${finish.additionalPrice.toFixed(2)})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </ConfigurationStep>

              <ConfigurationStep title="Quantity" step={4}>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQuantityChange(quantity - (product.quantityTiers[0]?.minQuantity || 50))}
                    disabled={quantity <= (product.quantityTiers[0]?.minQuantity || 50)}
                    className="h-11 w-11 border-printibay-gray-medium/70"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      handleQuantityChange(
                        Number.parseInt(e.target.value, 10) || product.quantityTiers[0]?.minQuantity || 50,
                      )
                    }
                    min={product.quantityTiers[0]?.minQuantity || 50}
                    step={product.quantityTiers[0]?.minQuantity || 50}
                    className="w-24 text-center border-printibay-gray-medium/70 h-11 text-sm"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleQuantityChange(quantity + (product.quantityTiers[0]?.minQuantity || 50))}
                    className="h-11 w-11 border-printibay-gray-medium/70"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-3 space-y-1 text-xs text-printibay-charcoal/70">
                  {product.quantityTiers.map((tier) => (
                    <p
                      key={tier.minQuantity}
                      className={cn(
                        quantity >= tier.minQuantity &&
                          !product.quantityTiers.find(
                            (nextTier) => nextTier.minQuantity > tier.minQuantity && quantity >= nextTier.minQuantity,
                          )
                          ? "font-semibold text-printibay-orange"
                          : "",
                      )}
                    >
                      {tier.minQuantity}+ pcs: SAR {tier.pricePerUnit.toFixed(2)} ea
                    </p>
                  ))}
                </div>
              </ConfigurationStep>

              <ConfigurationStep title="Accessories" step={5}>
                <div className="space-y-3">
                  {product.accessories.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex items-center space-x-3 p-3 border border-printibay-gray-medium/50 rounded-md"
                    >
                      <Checkbox
                        id={`acc-${acc.id}`}
                        checked={selectedAccessories.includes(acc.id)}
                        onCheckedChange={() => handleAccessoryToggle(acc.id)}
                      />
                      <Label htmlFor={`acc-${acc.id}`} className="text-xs font-normal cursor-pointer flex-grow">
                        {acc.name}
                      </Label>
                      <span className="text-xs text-printibay-charcoal/70">
                        {acc.price > 0 ? `+SAR ${acc.price.toFixed(2)}` : acc.price === 0 ? "Included" : ""}
                      </span>
                    </div>
                  ))}
                </div>
              </ConfigurationStep>

              <ConfigurationStep title="Upload Design File" step={6}>
                <div className="mt-1 flex justify-center px-6 py-10 border-2 border-printibay-gray-medium/50 border-dashed rounded-md hover:border-printibay-orange/50 transition-colors">
                  <div className="space-y-1 text-center">
                    <UploadCloud className="mx-auto h-12 w-12 text-printibay-gray-dark" />
                    <div className="flex text-sm text-printibay-charcoal/70">
                      <Label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md font-medium text-printibay-orange hover:text-printibay-orange/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-printibay-orange"
                      >
                        <span>Upload a file</span>
                        <Input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)}
                          accept=".pdf,.ai,.png,.jpg,.jpeg,.svg,.eps"
                        />
                      </Label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-printibay-gray-dark">PDF, AI, SVG, PNG, JPG up to 10MB</p>
                    {uploadedFile && <p className="text-xs text-green-600 mt-1">Selected: {uploadedFile.name}</p>}
                  </div>
                </div>
                <Textarea
                  placeholder="Add design notes or special instructions..."
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                  className="mt-3 border-printibay-gray-medium/70 min-h-[100px] text-sm"
                />
              </ConfigurationStep>

              <ConfigurationStep title="Delivery Option" step={7}>
                <RadioGroup value={selectedDelivery} onValueChange={setSelectedDelivery} className="space-y-3">
                  <Label
                    htmlFor="delivery-standard"
                    className={cn(
                      "flex items-center space-x-3 p-4 border rounded-md cursor-pointer hover:border-printibay-orange transition-all",
                      selectedDelivery === "standard"
                        ? "border-printibay-orange ring-2 ring-printibay-orange"
                        : "border-printibay-gray-medium/70",
                    )}
                  >
                    <RadioGroupItem value="standard" id="delivery-standard" />
                    <span className="text-xs font-medium">
                      {product.deliveryOptions.standard.name} ({product.deliveryOptions.standard.days} days)
                    </span>
                  </Label>
                  <Label
                    htmlFor="delivery-rush"
                    className={cn(
                      "flex items-center space-x-3 p-4 border rounded-md cursor-pointer hover:border-printibay-orange transition-all",
                      selectedDelivery === "rush"
                        ? "border-printibay-orange ring-2 ring-printibay-orange"
                        : "border-printibay-gray-medium/70",
                    )}
                  >
                    <RadioGroupItem value="rush" id="delivery-rush" />
                    <span className="text-xs font-medium">
                      {product.deliveryOptions.rush.name} ({product.deliveryOptions.rush.days} days)
                    </span>
                    <span className="text-xxs text-printibay-orange/80 ml-auto">
                      +{product.deliveryOptions.rush.surchargePercent}% surcharge
                    </span>
                  </Label>
                </RadioGroup>
              </ConfigurationStep>

              {/* Detailed Summary Section (Now part of the main flow) */}
              <section className="py-6 md:py-8 mt-4">
                <h3 className="text-xl font-heading mb-4">Final Quote Summary</h3>
                <Separator className="mb-4 bg-printibay-gray-medium/50" />
                {renderSummaryDetails()}
                <Separator className="my-5 bg-printibay-gray-medium/50" />
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-md font-body">
                    <span className="text-printibay-charcoal/70">Price per unit:</span>
                    <span className="font-semibold">SAR {pricePerUnit.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-2xl font-heading">
                    <span className="text-printibay-charcoal">Total Price:</span>
                    <span className="text-printibay-orange">SAR {totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button
                    size="lg"
                    className="w-full bg-printibay-orange hover:bg-printibay-orange/90 text-white font-semibold text-base py-3.5 h-14 text-lg"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2.5" /> Add to Quote
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full text-printibay-charcoal border-printibay-charcoal/50 hover:bg-printibay-charcoal/5 text-base py-3 h-14"
                  >
                    Contact Us for Bulk Customization
                  </Button>
                </div>
                <div className="mt-6 text-center">
                  <a
                    href="https://wa.me/966598769111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs text-green-600 hover:text-green-700 font-medium"
                  >
                    <MessageSquare className="w-4 h-4 mr-1.5" /> Need help? Chat with us now
                  </a>
                </div>
                <p className="mt-4 text-xs text-printibay-charcoal/60 text-center">
                  All prices exclude VAT. Final quote will be reviewed by our team.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Sticky Bottom Bar */}
      <div className="hidden lg:flex fixed bottom-0 left-0 right-0 bg-printibay-white border-t border-printibay-gray-medium shadow-[0_-4px_15px_rgba(0,0,0,0.08)] z-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={currentProductImage || "/placeholder.svg"}
              alt={product.name}
              width={56}
              height={56}
              className="rounded-md object-contain bg-printibay-gray-soft p-1"
            />
            <div>
              <h3 className="font-heading text-lg font-semibold text-printibay-charcoal">{product.name}</h3>
              <p className="text-xs text-printibay-charcoal/70">
                {quantity} pcs &bull; {product.materials.find((m) => m.id === selectedMaterial)?.name} &bull;{" "}
                {product.sizes.find((s) => s.id === selectedSize)?.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {" "}
            {/* Reduced gap from 6 to 4 */}
            <Dialog open={isSummaryModalOpen} onOpenChange={setIsSummaryModalOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="text-sm h-12 border-printibay-gray-medium hover:bg-printibay-gray-soft"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Summary
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg font-body">
                <DialogHeader>
                  <DialogTitle className="font-heading text-xl">Your Configuration Summary</DialogTitle>
                  <DialogDescription>Review your selections for {product.name}.</DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[50vh] pr-3">
                  <div className="py-4">{renderSummaryDetails()}</div>
                </ScrollArea>
                <DialogFooter className="sm:justify-start">
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">
                      Close
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <div className="text-right">
              <p className="text-xs text-printibay-charcoal/70">Total Price</p>
              <p className="text-2xl font-heading font-bold text-printibay-orange">SAR {totalPrice.toFixed(2)}</p>
            </div>
            <Button
              size="lg"
              className="bg-printibay-orange hover:bg-printibay-orange/90 text-white font-semibold text-base px-8 h-12"
            >
              <ShoppingCart className="w-5 h-5 mr-2" /> Add to Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Footer CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white p-3 border-t border-printibay-gray-medium shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-50">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-hidden">
            <Image
              src={product.baseImageUrl || "/placeholder.svg"}
              alt={product.name}
              width={40}
              height={40}
              className="rounded object-contain bg-printibay-gray-soft p-0.5"
            />
            <div className="overflow-hidden">
              <p className="text-xs font-semibold truncate text-printibay-charcoal">{product.name}</p>
              <p className="text-sm font-bold text-printibay-orange">SAR {totalPrice.toFixed(2)}</p>
            </div>
          </div>
          <Button
            size="sm"
            className="bg-printibay-orange hover:bg-printibay-orange/90 text-white font-semibold text-xs px-4 h-10 whitespace-nowrap"
          >
            Add to Quote
          </Button>
        </div>
      </div>
    </div>
  )
}
