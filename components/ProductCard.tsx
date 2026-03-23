import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  badge?: string;
  soldOut?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  category,
  badge,
  soldOut,
}: ProductCardProps) {
  return (
    <Link href={`/product/${id}`} className="group cursor-pointer block">
      <div className="relative overflow-hidden bg-surface-container-lowest mb-6">
        {badge && (
          <span className="absolute top-4 left-4 z-10 bg-secondary text-on-secondary font-label text-[10px] px-3 py-1 rounded-full tracking-tighter uppercase">
            {badge}
          </span>
        )}

        <Image
          src={image}
          alt={name}
          width={400}
          height={500}
          className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-all duration-500"
        />

        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button className="bg-surface-container-lowest p-3 rounded-full text-primary hover:bg-primary hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">shopping_bag</span>
          </button>
          <button className="bg-surface-container-lowest p-3 rounded-full text-primary hover:bg-primary hover:text-on-primary transition-colors">
            <span className="material-symbols-outlined">favorite</span>
          </button>
        </div>
      </div>

      <div className="px-2 space-y-1">
        {category && (
          <span
            className={`font-label text-[10px] uppercase tracking-[0.15em] ${
              soldOut ? "text-secondary font-bold" : "text-tertiary"
            }`}
          >
            {soldOut ? "Sold Out - Restocking Soon" : category}
          </span>
        )}
        <h4 className="font-body font-medium text-on-surface group-hover:text-secondary transition-colors">
          {name}
        </h4>
        <p className="font-label text-sm text-tertiary">
          ${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>
    </Link>
  );
}
