"use client"

import type React from "react"
import { useState, useMemo } from "react"
import Image from "next/image"
import { DM_Sans } from "next/font/google"

// Load DM Sans font using Next.js font optimization
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
})

interface Product {
  id: number
  name: string
  category: string
  image: string
  materials: string[]
  description: string
  size?: "normal" | "wide" | "tall" // For asymmetric grid
  finish?: string
}

const ALL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Industrial Phenolic Tag",
    category: "Phenolic Tags",
    image: "/images/products-page/industrial-phenolic-tag.png",
    materials: ["Phenolic Resin", "Engraved"],
    description: "Durable, custom-engraved tags for harsh industrial environments.",
    size: "normal",
    finish: "Matte Laminate",
  },
  {
    id: 2,
    name: "Full Vehicle Wrap",
    category: "Vehicle Graphics",
    image: "/images/products-page/full-vehicle-wrap.png",
    materials: ["Vinyl", "UV Laminate"],
    description: "High-impact graphics to turn your fleet into mobile billboards.",
    size: "wide",
    finish: "Gloss or Matte",
  },
  {
    id: 3,
    name: "Premium Business Cards",
    category: "General Printing",
    image: "/images/products-page/premium-business-cards.png",
    materials: ["350gsm Cardstock", "Matte Finish"],
    description: "Make a lasting impression with high-quality, custom-designed business cards.",
    size: "normal",
    finish: "Spot UV option",
  },
  {
    id: 4,
    name: "Acrylic Office Sign",
    category: "Acrylic Boards & Displays",
    image: "/images/products-page/acrylic-office-sign.png",
    materials: ["Clear Acrylic", "Standoffs"],
    description: "Sleek and modern signage for professional office spaces.",
    size: "tall",
    finish: "Polished Edges",
  },
  {
    id: 5,
    name: "Custom Enamel Lapel Pins",
    category: "Promotional Items",
    image: "/images/products-page/custom-enamel-lapel-pins.png",
    materials: ["Enamel", "Metal Alloy"],
    description: "Wearable branding that showcases your logo with pride.",
    size: "normal",
    finish: "Gold/Silver Plating",
  },
  {
    id: 6,
    name: "Large Event Banner",
    category: "Event Supplies",
    image: "/images/products-page/large-event-banner.png",
    materials: ["PVC Vinyl", "Grommets"],
    description: "Eye-catching banners for trade shows, conferences, and events.",
    size: "wide",
    finish: "Weatherproof",
  },
  {
    id: 7,
    name: "Engraved Brass Nameplate",
    category: "Phenolic Tags",
    image: "/images/products-page/engraved-brass-nameplate.png",
    materials: ["Brass", "Laser Engraved"],
    description: "Elegant and durable brass plates for premium identification.",
    size: "normal",
    finish: "Lacquered",
  },
  {
    id: 8,
    name: "Die-Cut Vehicle Decals",
    category: "Vehicle Graphics",
    image: "/images/products-page/die-cut-vehicle-decals.png",
    materials: ["Vinyl", "Contour Cut"],
    description: "Custom-shaped decals for versatile vehicle branding.",
    size: "normal",
    finish: "Outdoor Grade",
  },
  {
    id: 9,
    name: "Marketing Flyers",
    category: "General Printing",
    image: "/images/products-page/marketing-flyers.png",
    materials: ["150gsm Paper", "Full Color"],
    description: "Effective promotional flyers for campaigns and announcements.",
    size: "tall",
    finish: "Gloss or Silk",
  },
  {
    id: 10,
    name: "Illuminated Acrylic Display",
    category: "Acrylic Boards & Displays",
    image: "/images/products-page/illuminated-acrylic-display.png",
    materials: ["LED", "Frosted Acrylic"],
    description: "Striking illuminated displays that highlight your products or brand.",
    size: "tall",
    finish: "Edge-lit",
  },
  {
    id: 11,
    name: "Custom PVC Badges",
    category: "Promotional Items",
    image: "/images/products-page/custom-pvc-badges.png",
    materials: ["PVC", "Digital Print"],
    description: "Durable and vibrant badges for events and identification.",
    size: "normal",
    finish: "Epoxy Dome option",
  },
  {
    id: 12,
    name: "Roll-Up Banner Stand",
    category: "Event Supplies",
    image: "/images/products-page/roll-up-banner-stand.png",
    materials: ["Aluminum Stand", "Print Media"],
    description: "Portable and easy-to-set-up roll-up banners for any occasion.",
    size: "tall",
    finish: "Anti-curl Media",
  },
]

const CATEGORIES = [
  "All Products",
  "Phenolic Tags",
  "Vehicle Graphics",
  "General Printing",
  "Acrylic Boards & Displays",
  "Promotional Items",
  "Event Supplies",
]

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className={`product-card ${product.size || "normal"}`}>
      <div className="image-thumbnail-wrapper">
        <Image
          src={product.image || "/placeholder.svg"} // Fallback to placeholder if image somehow missing
          alt={product.name}
          fill // Changed from layout="fill" to fill for Next.js 13+ Image component
          className="object-cover transition-transform duration-400 hover:scale-105"
        />
        <div className="metallic-edge-overlay" />
      </div>
      <div className="card-content">
        <h4 className="text-xl font-bold mb-2 text-gray-900">{product.name}</h4>
        <div className="material-tags">
          {product.materials.map((material) => (
            <span key={material} className="material-tag">
              {material}
            </span>
          ))}
        </div>
        <div className="card-footer">
          <button className="cta-button">{product.category === "Vehicle Graphics" ? "Get Quote" : "Customize"}</button>
        </div>
      </div>
      <div className="details-overlay">
        <h5 className="text-lg font-bold mb-2 text-orange-400">{product.name}</h5>
        <p className="mb-1">
          <strong>Category:</strong> {product.category}
        </p>
        {product.finish && (
          <p className="mb-2">
            <strong>Typical Finish:</strong> {product.finish}
          </p>
        )}
        <p className="text-sm leading-relaxed">{product.description}</p>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All Products")

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") {
      return ALL_PRODUCTS
    }
    return ALL_PRODUCTS.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  return (
    <div className={`${dmSans.className} min-h-screen bg-gray-50`}>
      <style jsx>{`
        .product-page-container {
          background-color: #f9fafb;
          background-image: url("data:image/svg+xml,%3Csvg width='6' height='6' viewBox='0 0 6 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fillOpacity='0.015' fillRule='evenodd'%3E%3Cpath d='M5 0h1L0 6V5zM6 5v1H5z'/%3E%3C/g%3E%3C/svg%3E");
          min-height: 100vh;
          color: #333d47;
        }

        .sidebar {
          background-color: #ffffff;
          box-shadow: 2px 0px 10px rgba(0, 0, 0, 0.03);
          padding: 2rem 1.5rem;
        }

        .sidebar h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: #1a202c;
        }

        .sidebar ul {
          list-style: none;
          padding: 0;
        }

        .sidebar li button {
          display: block;
          width: 100%;
          text-align: left;
          padding: 0.75rem 1rem;
          margin-bottom: 0.5rem;
          border-radius: 6px;
          font-weight: 500;
          color: #4a5568;
          transition: all 0.2s ease-in-out;
          border: 1px solid transparent;
          background: none;
          cursor: pointer;
        }

        .sidebar li button:hover {
          background-color: #f0f4f8;
          color: #ff6b35;
        }

        .sidebar li button.active {
          background-color: #ff6b35;
          color: white;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
        }

        .product-grid-area {
          padding: 2rem;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          grid-auto-rows: minmax(200px, auto);
          gap: 2rem;
          grid-auto-flow: dense;
        }

        .product-card {
          background-color: #ffffff;
          border-radius: 8px;
          box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.04), 0px 6px 20px rgba(0, 0, 0, 0.03);
          overflow: hidden;
          position: relative;
          transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.06), 0px 12px 30px rgba(0, 0, 0, 0.05);
        }

        .product-card.wide {
          grid-column: span 2;
        }

        .product-card.tall {
          grid-row: span 2;
        }

        .image-thumbnail-wrapper {
          position: relative;
          overflow: hidden;
          padding-top: 75%;
          background-color: #e2e8f0;
        }

        .product-card.wide .image-thumbnail-wrapper {
          padding-top: 50%;
        }

        .product-card.tall .image-thumbnail-wrapper {
          padding-top: 120%;
          height: 100%;
          flex-grow: 1;
        }

        .metallic-edge-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border-radius: 6px 6px 0 0;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.4), inset 0 0 0 2px rgba(255, 107, 53, 0.3);
          opacity: 0;
          transition: opacity 0.3s ease-out;
          pointer-events: none;
        }

        .product-card:hover .metallic-edge-overlay {
          opacity: 1;
        }

        .card-content {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .material-tags {
          margin-bottom: 1rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .material-tag {
          background-color: #edf2f7;
          color: #4a5568;
          font-size: 0.75rem;
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          font-weight: 500;
        }

        .card-footer {
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
        }

        .cta-button {
          width: 100%;
          background-color: #ff6b35;
          color: white;
          padding: 0.75rem;
          border: none;
          border-radius: 6px;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.2s ease-out;
        }

        .cta-button:hover {
          background-color: #e05a2d;
        }

        .details-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(26, 32, 44, 0.95), rgba(26, 32, 44, 0.7));
          color: white;
          padding: 1.5rem;
          transform: translateY(100%);
          opacity: 0;
          transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.35s ease-out;
          pointer-events: none;
        }

        .product-card:hover .details-overlay {
          transform: translateY(0);
          opacity: 1;
          pointer-events: auto;
        }

        @media (max-width: 768px) {
          .product-page-container {
            flex-direction: column;
          }
          .sidebar {
            width: 100%;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            padding: 1.5rem;
          }
          .sidebar h3 {
            text-align: center;
          }
          .sidebar ul {
            display: flex;
            overflow-x: auto;
            padding-bottom: 1rem;
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .sidebar ul::-webkit-scrollbar {
            display: none;
          }
          .sidebar li {
            flex-shrink: 0;
          }
          .sidebar li button {
            white-space: nowrap;
            margin-right: 0.5rem;
          }
          .product-grid-area {
            padding: 1.5rem;
          }
          .product-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .product-card.wide,
          .product-card.tall {
            grid-column: span 1;
            grid-row: span 1;
          }
          .product-card.tall .image-thumbnail-wrapper {
            padding-top: 75%;
            height: auto;
            flex-grow: 0;
          }
        }
      `}</style>

      <div className="product-page-container md:flex">
        <aside className="sidebar md:w-1/4 lg:w-1/5 xl:w-1/6">
          <h3>Product Categories</h3>
          <ul>
            {CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  onClick={() => setActiveCategory(category)}
                  className={activeCategory === category ? "active" : ""}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <main className="product-grid-area md:w-3/4 lg:w-4/5 xl:w-5/6">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
            <p className="text-gray-600 text-lg">
              {activeCategory === "All Products"
                ? "Explore our complete range of printing and branding solutions"
                : `Browse our ${activeCategory.toLowerCase()} collection`}
            </p>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
