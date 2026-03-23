import Image from "next/image";
import Link from "next/link";

// Mock product data
const products = [
  {
    id: "emerald-oasis-niqab",
    name: "The Emerald Oasis Niqab Set",
    price: 1250,
    category: "Limited Edition",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBDCkTzbD7DWdc4OKU6rLDpen5wXUjoRvsSbTKjRaVkZmHI1IzRVN4AUSFNjLZPT8B6vdYkaz4ffjxMbSAR_nPTQSQizPwdnY8vuo2Nj0q0obN0erThXCMOTmfrVbRhkNqiPxzF3WU31aSbLJVoBR9SCVAcTcTWXR-3JrSjwJirPofYR3Fb-ZYV4emc-9AbLhh1vVfWGlo1LyLFN5xyIcov3ZwLgR3W23dq4MYOGImcsmXWMjywLI5KDZTKwzRsH79fzEzAz5WwdkQ",
  },
  {
    id: "heritage-silk-khimayl",
    name: "Heritage Silk Khimayl",
    price: 890,
    category: "Atelier Exclusive",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQE1ofFKkNJhBx1RD58t13SRMAc7BO8jsdsQR1aeumG0AMcvO-KBICzxQ4PIopK-4BxlaqirAcax2dzYcXUsvGGHZOcIoUoToAMeYSrKh8PZPlA48iavhejicXMMkl2dXLb3lI7ML1cJPcbGwmWYS6xkwFyXXOJ6E2_OtGz3VdoOAY_9PqK_sp-QTUXu7eaNX29ucV0h7HfXMMh4phdWIrae9ZX-ZuYxpf4mefCtyKnRFDiTb3JbXCnXJhnvxcGMM1CaLt2OzbWrg",
  },
  {
    id: "desert-rose-arch",
    name: "Desert Rose Arch Abaya",
    price: 1400,
    category: "Sold Out - Restocking Soon",
    soldOut: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBappsvp7G1CfpfSUyr6OcBTp4_7ZWUwbUYOlUmz3fN9wg5uGiziZZcPnz4S0uEdJPMYiCzwPjsIJpvn6v3ZX8Rr1H5DxqM67QCFJGUw7C4yCc0GtjClAY6Ljq5wAf5lrPbdo5N12bkzyXhPiOzKWoKnSutIQmzC31TrjRf3_n7EOyu4XrNkSB-HZ73EvU5zsvTIk6gcMrb2oflc26S-wgXTWed2aIykHU-7kKZVnP8KuxEZpNpWQqmo9iYRXIdIynr3eUdXe4bvRY",
  },
  {
    id: "sultanate-editorial-set",
    name: "The Sultanate Editorial Set",
    price: 2100,
    category: "New Seasonal",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvP7TqmuSbQXCAZFr5NHEtUEkcTGB5KF3ZKX8bctEZMHT464VrrOu9dxUl2TeioeVWXOV6rLq2aVt7ElelnYG6ks_zzzJYmQvYuYI0eyo0PQZ6tTo3nUece06bpikh8jyBO72i7Ro2PzOG6sMNdAorkILmAVQrpgtAVKRGlHyBHGqYuP5jw7iVsyB5MN6KbtyMwvhm4drb2-ObPHePqOfDlMfSwpe1YXumNvlZEZOpRu8cZuTLfuq3hpSD_hBJpN9qM-D_WqDHAc8",
  },
  {
    id: "royal-crepe-foundation",
    name: "Royal Crepe Foundation",
    price: 450,
    category: "Essentials",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBdl8xP5AQJQlPy72NyE4qhc2OIHyRNwYz9YI07yzIJSRy5hyhPZFw3ik0hNGib_L_mDS4-bO_5nunJDRvvuMMyDtim08IiYGRAM2aqfRL8S0zoOlmGdtIGr20mX5YLsSsN6iC87gpYAEuncRrjOQN2t-W98ykPTfyO5R8NoF5lJvJhE8KpJqY6b53OJ-PpYJ4cCMQ7WaUupqWP9Jj9QYDSTHGWHWf1lSQn0P_FWTikgAdIGV4clSRoF5anbl41JA2aKUUxxzMzw4",
  },
  {
    id: "midnight-mughal-wrap",
    name: "Midnight Mughal Wrap",
    price: 1750,
    category: "Atelier Exclusive",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDBrbzY--42GKvA2-gxdtz2puBp4IG0uOzvF7QTMT7YzBXEcYQWDDX89PMc48xbc97ZLHr-Nd0CjwGYUkNgibrgzzsvw_r-qAkvw5Enq218mt4fANud6sCgyrQwqzYbhblfYCgGlqHzzHE-ewF40Dq0CRa7x2oqT9i3pb1PB58gHqg6PdoxAb71rH8iLGGjszX_Pp3lEP_xl2yX6Jz-FZFhuDy9Fy0OXEq5ECtwTeto6mOOkGGMWyoFVCBP6JtQPRB1UM5UWhJXB8s",
  },
];

const occasions = ["Eid Al-Fitr", "Evening Gala", "Daily Modesty"];
const colors = [
  { name: "Emerald", value: "#003527" },
  { name: "Maroon", value: "#b22b1d" },
  { name: "Gold", value: "#735c00" },
  { name: "Onyx", value: "#1b1d0e" },
  { name: "Parchment", value: "#f5f5dc" },
];
const fabrics = ["Silk Crepe", "Chiffon", "Velvet", "Linen"];

interface CollectionsPageProps {
  params: Promise<{ category?: string[] }>;
}

export default async function CollectionsPage({ params }: CollectionsPageProps) {
  const { category } = await params;
  const categorySlug = category?.[0];
  const categoryTitle = categorySlug
    ? categorySlug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "All Collections";

  return (
    <div className="px-8 max-w-[1440px] mx-auto pt-8">
      {/* Breadcrumbs & Title */}
      <div className="mb-12">
        <nav className="flex text-[10px] uppercase tracking-widest font-label text-on-surface-variant/60 mb-4">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/collections" className="hover:text-primary">
            Collections
          </Link>
          {categorySlug && (
            <>
              <span className="mx-2">/</span>
              <span className="text-on-surface">{categoryTitle}</span>
            </>
          )}
        </nav>
        <h1 className="font-headline text-5xl md:text-6xl text-primary font-bold tracking-tight mb-2">
          The Archive
        </h1>
        <p className="font-body text-on-surface-variant max-w-xl italic">
          Exploring the intersection of ancestral silhouettes and modern
          editorial precision.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-12 shrink-0">
          {/* Occasion */}
          <section>
            <h3 className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Occasion
            </h3>
            <div className="space-y-3">
              {occasions.map((occasion, idx) => (
                <label
                  key={occasion}
                  className="flex items-center group cursor-pointer"
                >
                  <input
                    type="checkbox"
                    defaultChecked={idx === 2}
                    className="rounded-sm border-outline-variant text-primary focus:ring-primary h-4 w-4 bg-surface-container-high"
                  />
                  <span
                    className={`ml-3 font-body text-sm transition-colors ${
                      idx === 2
                        ? "text-primary"
                        : "text-on-surface-variant group-hover:text-primary"
                    }`}
                  >
                    {occasion}
                  </span>
                </label>
              ))}
            </div>
          </section>

          {/* Color Palette */}
          <section>
            <h3 className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Color Story
            </h3>
            <div className="flex flex-wrap gap-3">
              {colors.map((color, idx) => (
                <button
                  key={color.name}
                  title={color.name}
                  className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                    idx === 0
                      ? "ring-2 ring-offset-2 ring-primary"
                      : "ring-1 ring-outline-variant"
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </section>

          {/* Price Range */}
          <section>
            <h3 className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Investment Range
            </h3>
            <div className="px-2">
              <input
                type="range"
                className="w-full accent-primary bg-surface-container-high h-1 rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-4 font-body text-[10px] text-on-surface-variant uppercase tracking-wider">
                <span>$250</span>
                <span>$2,500+</span>
              </div>
            </div>
          </section>

          {/* Fabric */}
          <section>
            <h3 className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-6">
              Fabric Selection
            </h3>
            <div className="flex flex-wrap gap-2">
              {fabrics.map((fabric, idx) => (
                <button
                  key={fabric}
                  className={`px-4 py-2 rounded-full font-label text-[10px] uppercase tracking-widest transition-colors ${
                    idx === 0
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  {fabric}
                </button>
              ))}
            </div>
          </section>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sorting & View Info */}
          <div className="flex justify-between items-center mb-10 pb-6 border-b border-outline-variant/10">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              Showing {products.length} of 142 Pieces
            </span>
            <div className="flex items-center space-x-4">
              <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">
                Sort By
              </span>
              <select className="bg-transparent border-none text-xs font-body focus:ring-0 cursor-pointer text-primary pr-8">
                <option>Curated Selection</option>
                <option>Newest First</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-surface-container-low mb-6 aspect-[3/4]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay UI */}
                  <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-primary text-on-primary py-4 font-label text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center space-x-2">
                      <span className="material-symbols-outlined text-sm">
                        shopping_bag
                      </span>
                      <span>Reserve Piece</span>
                    </button>
                  </div>

                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-surface-container-lowest/80 backdrop-blur-sm p-2 rounded-full text-primary hover:bg-primary hover:text-on-primary transition-all">
                      <span className="material-symbols-outlined">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <span
                    className={`font-label text-[10px] uppercase tracking-[0.15em] ${
                      product.soldOut
                        ? "text-secondary font-bold"
                        : product.category === "Limited Edition"
                        ? "text-tertiary"
                        : "text-on-surface-variant/60"
                    }`}
                  >
                    {product.category}
                  </span>
                  <h3 className="font-headline text-lg text-primary group-hover:text-secondary transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center space-x-4">
            <button className="w-12 h-12 flex items-center justify-center border border-outline-variant/30 rounded-full hover:bg-primary hover:text-on-primary transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="font-label text-xs font-bold px-6">1 / 12</span>
            <button className="w-12 h-12 flex items-center justify-center border border-outline-variant/30 rounded-full hover:bg-primary hover:text-on-primary transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
