import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";

// Mock product data - in a real app this would come from a database
const products: Record<string, Product> = {
  "empress-silk-suite": {
    id: "empress-silk-suite",
    name: "The Empress Embroidered Silk Suite",
    price: 1250,
    description:
      "Crafted from our signature heavy-weight Mulberry Silk, this piece features hand-laid Zardozi embroidery. The deep emerald hue is achieved through traditional botanical dyeing processes in our Lahore atelier.",
    category: "Pakistani Dresses",
    badge: "Limited Edition",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhR53PagXmQr71k6ZJ1no5P79nue7RAJeEW9TYR58aPDy3in9f_3iSg22VnFzj1hvtYHNpWfEiL5MzoEoPr1XqkUD5HYvt5Fj6jts2va1vWeDyZ_cK8eVcw-Twmy0bvNucUrpuP9AyWmAN2m34AqeVNlx4h7uUv-5C14RgXswyV3pf3AhY3GK2QbLKMjedRYq-y2Prfdk3Yf_4W6FE-Wf25_tV6w-lE5YnAdyKCdgEPjA0RSyWkKl82vf75Se2bQsuMnUMe9WYu5g",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEECqj_QmMSHFGmSwi7hk5GhpPqPNEXnNvFSbkqSdhVfPrIXv4f3R8vvdAe8xwL6EaMyaAdVJO4zAEJEKpa77jT3TXPkTA0Y5pLkjxCzOULdCo6Gw07bW_BVH6VZEBlVBZ5xNfvLmnxIYLkDjbmBhlPheY7tO_Y3Oz_h7UhPTA43qSC-sTPpBbjiQFKeMJ0vMiKyCdPp1I5RRrd3HX8fvd9ilo8srDajMI8crGhZPFA6o2Y5cItasypgjs0dEEJPSlnF_8KiDyIuU",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBkrV11eC0NZuvJiO6kBpw7TR3zfQX7zfRHSERwSlWQylMYXEzwR8SbcxEvNs2p9MEsAtbqdu44BNUWFVEArSFWZgFpX79cz3OtHgrFMaBJ8opka76ZG4YqG1JNB6eAPXxSfMyXC3j2NRe6Tl-9oYyg2vgnAoDmuUXJslSS16U3mG5FysVMXBIzmPZGq2EDSmN6tmEraOXvXjskBSWbbrdCrmrmn2bRsctDcWMaeQaG5CWGo6F0fRAHMZtG5QnfJNraUmaylJzx3u8",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuByi0lVduc_nKkjmLfOdmdnZpZZxA85tMs0gk083j0k5xgT4jujSnr7qvqC3SDrn0NywZeNb60qd-7D8OuQ11WkNDkoBijYgImli6DcW-To45AU5uHcJ9q9r9LWjcbr7dzVt_OoOOfpCIg00nj0UmzoNBo7a1fNiuKS4XWitRlIRKv2mB2ZHqKfCHW-V3fYVx4gm-RtFl_DmhZ4cqxgeEPsj1QkmnyHxL6IuQ3q3zpnN3ONmexmMFTbulr4P9jIPO42aFjZ-06kA_I",
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: [
      "100% Mulberry Silk base",
      "Mughal-inspired gold zari motifs",
      "Hand-stitched velvet piping",
      "Concealed zip closure at back",
      "Traditional hand-wash only",
    ],
  },
};

// Related products
const relatedProducts = [
  {
    id: "silk-heirloom-scarf",
    name: "Silk Heirloom Scarf",
    price: 185,
    category: "Accessories",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7FjI1jE53tkjKQndaUHUAlg6844wDQDBEwA6NnyR1nesuXcPPN7FeJdHn4L7oNd_IUiK2gc-o0bRLWhkqcIhDZnF1oeS-w_uZi7fUr2msHF9oCTg1UFXBGUxvMaM17ZJGZR8prdhapFGKUQm_NjX2DA-ulrCOeghGPDY_O6P4_ur0h5uFHisGomzNBn41pTCE3ZNWnFKvp2woSnCThvTpKDOV8_ubrDLEiDxx19Xuns9KP9gPiome8MIryXBhitmt6Qx0fDPBO68",
  },
  {
    id: "mughal-beaded-clutch",
    name: "Mughal Beaded Clutch",
    price: 420,
    category: "Atelier Exclusive",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEH60PXuFD2Im17rE-ESXlTufdPB0Qmi4pJKxXFm4tv_3RCqWlSIj87kwafXRCJM9fGay9MCKyiOKKdVu1mSAZtT9aF29gJqwtpGgPMyqugkM73m8vtlWnXJuNOcW_nvD778HQPPDLojhODCQg_t6mWkZpSK5SMd5631BiJga9nb0DlNi35OLcc30TwcRQcWPiafxe0pPY-95ipq9aOKkIxkbqmmPurdwj98rE1H4waqzVHBZAlzpk9lwsjwEfltP8fxP-EeYMOZM",
  },
  {
    id: "sultana-earrings",
    name: "The Sultana Earrings",
    price: 650,
    category: "Jewelry",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBqsunbOvM5qSqrlFE_EkNpavb33XfKoVNW820-1xuBXH4fzuM-ija7KD_ltOEgqg-u4TKBg1uwC3IXhwL40Nu4VwhN_TpG9pv2TfwOjmwr8mnqVV8jATfvG5XB_oo0dl9x7Zb7DKHqextzxmLqOpuDT-Dkq9e_yyeEaQmh33GV6f7sFe9aAG1dJBnRaxXZVqJ6n4hB7TgWnmcKQoEHrm5-Fp1mGdbGOUiO39qw0LYZf8FkIvNwoh7bJ4LBfYFC_glyB0qV796fRws",
  },
  {
    id: "velvet-loafers",
    name: "Embroidered Velvet Loafers",
    price: 290,
    category: "Footwear",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbMGvvFABFlxBQAAph_T5-kAAPhf6-SlcVniOx2N5TW9dsQpCaLvF-SHdwCh7W8bMEp13yPiRqCWdMdSh-ys6H3C6WYC3m1mnktLUw9ch8-phpoL_r2l-WEoUuuFgQXl5ONmKXciR0RrKAxBTHDosuD5hb175TOs9q31AyLKI1lIdoVkreOogYQZ1YwibTn89La3dRIIxPAVlYFbsg_pFNwyKEwDZA6Ra-BwfVuwmgZKg4cjJQzg2V0pyqKgoaCaBz7DdZMpHKEHE",
  },
];

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  badge?: string;
  images: string[];
  sizes: string[];
  specs: string[];
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  
  // For demo purposes, show the empress product for any ID
  const product = products[id] || products["empress-silk-suite"];
  
  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-[1440px] mx-auto px-8 pt-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Gallery Section */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-6">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
            {product.images.slice(1).map((img, idx) => (
              <div
                key={idx}
                className="w-20 h-28 shrink-0 bg-surface-container-high cursor-pointer overflow-hidden rounded-lg border border-transparent hover:border-tertiary"
              >
                <Image
                  src={img}
                  alt={`${product.name} view ${idx + 2}`}
                  width={80}
                  height={112}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="grow aspect-[4/5] bg-surface-container-low overflow-hidden arch-mask relative group">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={600}
              height={750}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            {product.badge && (
              <div className="absolute top-6 left-6">
                <span className="bg-secondary text-on-secondary text-[0.7rem] font-bold tracking-[0.2em] px-3 py-1 uppercase">
                  {product.badge}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Product Info Section */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <nav className="flex gap-2 mb-8 text-[0.7rem] uppercase tracking-widest text-on-surface-variant/60 font-label">
            <Link href="/" className="hover:text-primary">
              Shop
            </Link>
            <span>/</span>
            <Link href="/collections/pakistani-dresses" className="hover:text-primary">
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-on-surface">{product.name.split(" ").slice(0, 3).join(" ")}</span>
          </nav>

          <h1 className="text-5xl font-headline font-bold text-primary mb-2 leading-tight">
            {product.name}
          </h1>
          <p className="text-2xl font-body text-tertiary mb-8">
            ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>

          {/* Product Description */}
          <div className="bg-surface-container-low p-8 mb-10 rounded-xl relative">
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary flex items-center justify-center rounded-full text-white shadow-lg">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
            </div>
            <h3 className="font-label text-[0.75rem] font-bold tracking-[0.1em] uppercase mb-3 text-tertiary">
              Fabric Description
            </h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              {product.description}
            </p>
          </div>

          {/* Size Selector */}
          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <h3 className="font-label text-[0.75rem] font-bold tracking-[0.1em] uppercase text-primary">
                Select Size
              </h3>
              <button className="text-[0.7rem] underline text-on-surface-variant hover:text-tertiary transition-colors">
                Size Guide
              </button>
            </div>
            <div className="flex gap-3">
              {product.sizes.map((size, idx) => (
                <button
                  key={size}
                  className={`w-12 h-12 flex items-center justify-center text-sm font-medium rounded-full transition-colors ${
                    idx === 1
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container hover:bg-surface-container-high"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4">
            <button className="w-full py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold tracking-widest uppercase text-sm rounded-md shadow-lg hover:shadow-xl transition-all scale-100 active:scale-95">
              Add to Bag
            </button>
            <button className="w-full py-5 flex items-center justify-center gap-2 text-primary font-label font-bold tracking-widest uppercase text-sm hover:bg-surface-container-low transition-colors rounded-md">
              <span className="material-symbols-outlined text-sm">favorite</span>
              Save to Wishlist
            </button>
          </div>

          {/* Specifications */}
          <div className="mt-12 space-y-6">
            <div className="border-b border-outline-variant/15 pb-4">
              <div className="flex justify-between items-center cursor-pointer group">
                <span className="font-label text-[0.75rem] font-bold tracking-wider uppercase text-primary">
                  Detailed Specifications
                </span>
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                  expand_more
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-on-surface-variant list-disc pl-5">
                {product.specs.map((spec, idx) => (
                  <li key={idx}>{spec}</li>
                ))}
              </ul>
            </div>
            <div className="border-b border-outline-variant/15 pb-4">
              <div className="flex justify-between items-center cursor-pointer group">
                <span className="font-label text-[0.75rem] font-bold tracking-wider uppercase text-primary">
                  Ethical Craftsmanship
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  add
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items Section */}
      <section className="mt-40 mb-20">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-label text-[0.7rem] font-bold tracking-[0.2em] uppercase text-tertiary">
              The Curated Selection
            </span>
            <h2 className="text-4xl font-headline font-bold text-primary mt-2">
              Complete the Look
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-sm font-label font-bold tracking-widest uppercase border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors"
          >
            View All Collection
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </div>
  );
}
