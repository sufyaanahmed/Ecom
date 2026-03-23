import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";

const categories = [
  {
    title: "The Modern Abaya",
    pieces: 34,
    label: "New Arrival",
    href: "/collections/abayas",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4syMZ-BIgOyUWEoHWULC-eFhPYo2MW_XSCQD-mnHOI5F3Abm4iaipCDj2tsuz-lrgfSAk2PrRhIUQaB4j5DYJTDydEMIADVirHHY1wDxrfOHLtaZtC4SfZEgaUEDqiXd3sSlPW43sn55q9Z5z-njAQR9F_NpHtuTQXgVOaVafhyO-Qj0qpH8pSW1lEEs4hXTDWK6LIzktUtBqy1XP6MR-9jY4ZZNfacGcwZYs-hr9IzTRSbMF1mN-XMytWaPll2-lBzd3wiPyC9U",
    offset: false,
  },
  {
    title: "Heritage Burqas",
    pieces: 12,
    label: "Seasonal",
    href: "/collections/burqas",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwyGaerLc0-ZyWAF2b2nSHdYpQX9lMeC67PdQa2lpSdBI8xUqQmDmkDnxshcMbGxl4zkC9FJiEBW4C-0_5_R2_seag15uBj3rF01hyD5sGifJsI85sRPVmrxKCi3SeE5VMMDKauEJEVA8xMmcoJaaB_Qzg253Fx9UnFTA3ECXnulZjK-DGs5GHKdGqgzpYiUCl9ccg7dk3ZZFL04dm2cwsljcF5Pe83LoKZBhIqGKejuTSR40l5YK3RBU9evKaVN-TmLN0mc9ph2k",
    offset: true,
  },
  {
    title: "Pakistani Suits",
    pieces: 56,
    label: "Bestsellers",
    href: "/collections/pakistani-dresses",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnZxurRNonVwZW_2zzJH5TwOFYOF1CeYa3nLSgsYXADk933DnC7zJOmPig1TqeXAwDDadpMGF59UiZqs_FMbIsYm29mnfL30ZIgDujr15vKCeUQenLy9q8vrpJCGZHG3GuaubxUfX1qnzz89td3mLCOmgS7hpWWSMUO7qR-uaewI28GYajlZtj52vzo0I5JOEt10nDyyUpxsBtf5i4vosAtESBQseanTXoihAqWLj6a0ltEFFSFBQMKOo0nOKAm9x8wPfHUl5vI5I",
    offset: false,
  },
];

const newArrivals = [
  {
    id: "zahra-linen-abaya",
    name: "Zahra Linen Abaya",
    price: 185,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKx0DRy1dwXkLl6zXP_b1TVgJgout2MJMhXzUxB4MzwNdGQQE3W9szvqAnugC-vBYwpAtgWWrEVTzmWB4uUAFkSNn_WsEBh6X1lC2jpegTWDZI3OqedzhUh5BfeQf9EdO5h0VPgSC01GmZcdo_oerXlrZDN41iCMUEYP8Ss8qP9Q8QvcQH0OnK_rK873JKIKiykBDh5SueRKyFScGCV_-k8X-zPXA9n-j3q8QmRLAYOFOr-06Ld86ZSOU3ljHhToJc-RZgw5z7W5U",
    badge: "NEW",
  },
  {
    id: "silk-road-kaftan",
    name: "Silk Road Kaftan",
    price: 240,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHVm0ujG9mdskVqInRl8iPrmncqxRRC-zoPGWj4WNxe9iTfK6m5S26_3FGPBRZ6Zf68Zpb11E85udqwaMfjLAfV53q3yLBnzO65lQybtiMZ_1Pl793kRL14JNnqtpo6E95dgB_EBEMrI_gBfWpEU2AKRjd_oQnF1Ak0dKKlyAgTXwzfjykfTpbYPn85g2Rq2T1qFwGUYBrchT0gkD8Q9vQEYBrOeLKnsanevGKtlXGbYskidRMjDG5i6KJwvNhUfTTBdR-iTT4nHA",
  },
  {
    id: "sultanate-noir-veil",
    name: "Sultanate Noir Veil",
    price: 95,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAF2XZVjnv_EM0Q3cuGS7htOtb6Si-LR9OK9ldpxE8xHSgXadfqNkUMSOrZo-YY5tjsuAjaC-ugwb6dHxqqbFKrwtaDFCIA6jsu8ix0PNf9ioM-FqtXXIuEL0RRB_koMbNepNeCdJ5_ypusUc6ZsdRgFa_NAsKrQcUeUZ5ez3qjmVeSfxp33sq8As-E-ut2mbzdnigPQUBgZ5M0Xg35YltoNmViw5NxBPZbRz1RyETpa8yYzTW1r-hqSB2YoBI_v8MQKian2fcs_dQ",
  },
  {
    id: "indigo-mughal-kurta",
    name: "Indigo Mughal Kurta",
    price: 160,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBKcn6yXWoPekSOWTz6wLqhIF90xrjbWg6B4YzcdO1gcYLYtjEJSgg6PNitaD_uQDSQ8_EGUhfN6Uhsonu0qnKnOMYOghkNrn7OUNjE1IkrIRu6jOTdLHLLfq7wEKq96_7jX6LLFyvnb2b5mxIT4VONzm0_OiF1DtwivY7aWE5gb4hyBufPoCAkFuvH5fdBjhHBia1ofDXo4e1AJ5ct9IipKuVGOOOYiHCP9_8AX20S1PaGtTK0gb4OfNRRA_GOCvGixfAWCWmQBRk",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative editorial-grid gap-0 overflow-hidden px-8 md:px-0">
        <div className="col-span-12 md:col-span-7 flex flex-col justify-center items-start md:pl-32 py-20 z-10">
          <span className="font-label text-xs tracking-[0.2em] text-tertiary mb-6 uppercase">
            The Autumn Editorial 2024
          </span>
          <h1 className="font-headline text-5xl md:text-8xl text-primary leading-[1.1] mb-8 max-w-xl">
            A Journey Through <br />
            <span className="italic font-normal">Silk and Sand.</span>
          </h1>
          <p className="font-body text-on-surface-variant text-lg max-w-md mb-12 leading-relaxed">
            Discover a curated collection of handcrafted Abayas and Pakistani
            Ensembles, where heritage meets the sharp edge of modern minimalism.
          </p>
          <div className="flex gap-4">
            <Link
              href="/collections"
              className="bg-primary text-on-primary px-10 py-5 rounded-lg flex items-center gap-3 hover:shadow-xl transition-all duration-300 group"
            >
              <span className="font-label text-sm tracking-widest font-semibold">
                EXPLORE ATELIER
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_right_alt
              </span>
            </Link>
          </div>
        </div>
        <div className="col-span-12 md:col-span-5 relative mt-12 md:mt-0">
          <div className="aspect-[4/5] w-full bg-surface-container-high mughal-arch overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn4VhdThKGbXy4QPdBgWbVg9QXIkMOU7WdROX5coU1OTfZX6DUrldybGEYOdKmSq4a9YcEAz93KAld-RZHFl4TYWhkiDHnaDO5o6E2DxYrfbiIyUxQZRkbtxgFUT1FIIHsIJQvkjv7w0Ica5gVxqhWbZJkdWd7geyrrcX0bCbMDCvgKzqv50fZhJjVIIN_8uc0hpj6Byo7VDiFWLn5Q0cg1P1rbTg26AEXx-LEOzMzNacS69jlqpib8M35p4wU9H5ZLGqFMAEI5og"
              alt="Model in elegant dark green emerald abaya"
              width={600}
              height={750}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-8 -left-12 w-48 h-48 bg-tertiary/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-32 px-8 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h2 className="font-headline text-4xl text-primary mb-4">
              Curated Curations
            </h2>
            <p className="text-on-surface-variant">
              The architectural silhouette of tradition, refined for the
              contemporary world.
            </p>
          </div>
          <div className="h-[1px] flex-grow mx-12 mb-4 bg-outline-variant/20 hidden md:block"></div>
          <Link
            href="/collections"
            className="font-label text-xs tracking-widest text-primary border-b border-primary py-1 mb-2"
          >
            VIEW ALL CATEGORIES
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`group cursor-pointer ${cat.offset ? "mt-12" : ""}`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  width={400}
                  height={533}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <h3 className="font-headline text-2xl text-primary mb-2">
                {cat.title}
              </h3>
              <p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">
                {cat.pieces} Pieces &bull; {cat.label}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="font-headline text-5xl text-primary mb-6">
              New Arrivals
            </h2>
            <div className="w-24 h-1 bg-tertiary mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Experience */}
      <section className="py-32 px-8 flex flex-col md:flex-row gap-20 items-center max-w-[1440px] mx-auto">
        <div className="w-full md:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-tertiary-fixed-dim/30 rounded-full blur-2xl"></div>
          <div className="relative w-full h-[600px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBved1UcaFB5TZ-Z24eANUxiEJEyAQ4gVZD_xd0CQaEN06j2ndfckR_XSujsF0IUuRlFlSM3gGQ385ffcZ-GkI37SCwxNygZ8UrVDK_t1dVSJ4lwTNTTEON4GbCx1XyHnyE8f6F6zzQie6zeeE-L6jQSJzMHLxdOir5wMtXcsTmWDtfpbHuup7fZ1ozr2qLZmvlrlbp35XpbdGyTtvc41tqJpiFsMQnmakNgD0Q62_L9SzMaFnvjTqr56egG38ONxI0WD6lNeKA91o"
              alt="Intricate fabric details and embroidery"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-xl shadow-2xl"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-primary p-12 text-on-primary max-w-sm hidden md:block z-20">
            <p className="font-headline text-xl italic mb-4 text-on-primary-container">
              &ldquo;Modesty is not just a style, it is a statement of grace and
              sovereign identity.&rdquo;
            </p>
            <span className="font-label text-xs tracking-widest">
              &mdash; THE SULTANATE EDITORIAL
            </span>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="font-headline text-5xl text-primary mb-8">
            The Craft of the <br />
            Modern Sovereign
          </h2>
          <div className="space-y-12">
            <div className="flex gap-6">
              <span className="material-symbols-outlined text-tertiary text-4xl">
                auto_awesome
              </span>
              <div>
                <h4 className="font-headline text-xl mb-2">
                  Artisan Hand-Embroidery
                </h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Each piece is a labor of devotion, featuring traditional
                  techniques passed down through generations of master craftsmen
                  in Lahore and Dubai.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="material-symbols-outlined text-tertiary text-4xl">
                eco
              </span>
              <div>
                <h4 className="font-headline text-xl mb-2">
                  Sustainable Pure Silks
                </h4>
                <p className="text-on-surface-variant leading-relaxed">
                  We source only the finest natural fibers, ensuring that your
                  garments are as kind to the earth as they are comfortable on
                  your skin.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <span className="material-symbols-outlined text-tertiary text-4xl">
                public
              </span>
              <div>
                <h4 className="font-headline text-xl mb-2">Global Shipping</h4>
                <p className="text-on-surface-variant leading-relaxed">
                  Our atelier ships worldwide, bringing the elegance of the
                  Orient to every doorstep with premium, discreet packaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Bento Grid */}
      <section className="bg-surface py-32 px-8">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-headline text-4xl text-primary mb-16 text-center">
            Season Favorites
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-8 h-auto md:h-[800px]">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-surface-container-high">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYKAK4NnFWGMHxHglc9Z2OFPAouKiBLsDrASPVGS-ZHQv9J3RMi_g9a0G7APqwwYyoPIY_Mj2McHSiaGhdvftMuHaVrqb9wcvBXZvjEgBSIDNXKwRKIwh-6S6ahehtJF6kqZdnwBAPrVw5W10Cer5RCcyUKDLQOGyXxjzj2l0SIaU0ZMMKLs4reKOpTSuXC6oUj_wfcNvofhF0LIwSQNabA5jIO2LtTuM7-7yTcTk13aR77v9HnQuXi12O7OlwgXr0U7SwA7DY_wA"
                alt="Full length luxury abaya in desert"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-12">
                <span className="font-label text-xs tracking-widest text-on-primary-container mb-2">
                  SIGNATURE PIECE
                </span>
                <h3 className="font-headline text-3xl text-on-primary mb-6">
                  The Royal Hijaz Abaya
                </h3>
                <Link
                  href="/product/royal-hijaz-abaya"
                  className="bg-surface-container-lowest text-primary px-8 py-3 w-fit font-label text-xs tracking-widest hover:bg-tertiary hover:text-on-tertiary transition-colors"
                >
                  SHOP THE ICON
                </Link>
              </div>
            </div>

            <div className="md:col-span-2 relative group overflow-hidden bg-surface-container-high h-[300px] md:h-auto">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEssmxLppvwds6UfSkecE6_MwOGpV7FQ0edltHpWrvUScuRFekCAT87oOTOjsClaKehcwAWOgGMlqFia5_XmszECW0FRStlNO04odOGsxo7gyKFLSOyABYuhfUrtI6YcnulhR39QCihSp5YySJtYT8ItC2_w38AT5SZ4ph8-VOya6A224vMbpUC-AwpXdwtiuQYIj4SZkjdJvdEh_suaJ4ZBa-iTluIsirBJWdA62oyPKgRlnKa_TFTz0JhdtXAB_H-5XStqV9a0c"
                alt="Gold silk pakistani dress"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <h3 className="font-headline text-2xl text-white">
                  Gold Collection
                </h3>
              </div>
            </div>

            <div className="relative group overflow-hidden bg-surface-container-high h-[300px] md:h-auto">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkcS5NaKhx0QRw_M28zzHVzdJkcp7ZmqUjdENFcxL5bSh9rX6c1psZ9xykOlFosEnoguE1jPKAU_My9mMM8kvxJy1Vws9kV-AubTOzQdQIhn2a_Hb6hjidxiNdD5BBsBLXtD-wRO6Mxguw0qIa_6NXVf8x1Ivqs9pVWvyBBkF0qmIcLIIfvm8bOYJ_prQ_CYPWZDXMK3YIaW-l8LZm4TDnm1nP8SrJfQGHzQc45NpLm-mperX3KzdDz4M2zjmx8TL970mSExgCrXE"
                alt="Pakistani suits close up"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md">
                <p className="font-label text-[10px] text-tertiary mb-1">
                  ESSENTIALS
                </p>
                <h4 className="font-body font-bold text-primary">
                  Nida Fabric Set
                </h4>
              </div>
            </div>

            <div className="relative group overflow-hidden bg-surface-container-high h-[300px] md:h-auto">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjCMj9fXCs4VXl0VjvPwXAs6fkCfNj1jG4EtG9N_5UPfMcDdMGQagyIO_bEtJMWxAs2BsIyb4mmZxab8612APxKKl4b92FwiZpta4421hO_n8MvRhy_MFkYlvuPYGOlxLplxsGGy9ihzIspyvmTL8QUENKU0QAAz9sNW5rIQqSsPU_O53OGWU8fVF-Z5DWl02cxgiciHp91oA1r_D5JYLUrX4yGIPTYtwLcSgTPoGjVEKnyYYtgq6v-soBYyzNeotAe6HzL9UWzi4"
                alt="Model with luxury scarf"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/90 backdrop-blur-md">
                <p className="font-label text-[10px] text-tertiary mb-1">
                  ACCESSORIES
                </p>
                <h4 className="font-body font-bold text-primary">
                  Embroidered Chiffon
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 px-8 max-w-4xl mx-auto text-center">
        <h2 className="font-headline text-4xl text-primary mb-6">
          Join the Editorial
        </h2>
        <p className="text-on-surface-variant mb-12 max-w-xl mx-auto">
          Subscribe to receive early access to new collections, exclusive
          atelier insights, and the Modern Sultanate Lookbook.
        </p>
        <form className="flex flex-col md:flex-row gap-4">
          <input
            type="email"
            placeholder="Your email address"
            className="grow bg-surface-container-high border-none p-5 focus:ring-2 focus:ring-tertiary transition-all"
          />
          <button
            type="submit"
            className="bg-primary text-on-primary px-12 py-5 font-label tracking-widest hover:bg-primary-container transition-colors"
          >
            SUBSCRIBE
          </button>
        </form>
      </section>
    </>
  );
}
