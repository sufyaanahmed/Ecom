import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low text-primary font-body text-sm tracking-wide w-full mt-20 rounded-t-[2rem]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-[1440px] mx-auto">
        <div className="space-y-6">
          <Link
            href="/"
            className="text-xl font-bold text-primary font-headline block"
          >
            SULTANATE
          </Link>
          <p className="text-on-surface-variant/80 max-w-xs leading-relaxed">
            A digital atelier redefining heritage silhouettes for the modern
            global woman. Based in Dubai, shipping worldwide.
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="font-label font-bold uppercase tracking-widest text-primary">
            The Atelier
          </h4>
          <ul className="space-y-3">
            <li>
              <Link
                href="/about"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                About Our Atelier
              </Link>
            </li>
            <li>
              <Link
                href="/sustainability"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                Sustainable Craftsmanship
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-label font-bold uppercase tracking-widest text-primary">
            Services
          </h4>
          <ul className="space-y-3">
            <li>
              <Link
                href="/shipping"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/bespoke"
                className="text-on-surface-variant hover:text-secondary transition-colors duration-300"
              >
                Bespoke Fitting
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-label font-bold uppercase tracking-widest text-primary">
            The Journal
          </h4>
          <p className="text-on-surface-variant/80 text-xs">
            Join our inner circle for early access to new collections and
            editorial stories.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-surface-container-high border-none w-full text-xs font-label uppercase tracking-widest px-4 py-3 focus:ring-0"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary px-6 py-3"
            >
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </form>
        </div>
      </div>

      <div className="px-12 py-8 border-t border-outline-variant/10 max-w-[1440px] mx-auto text-center">
        <p className="text-[0.65rem] tracking-[0.2em] font-label text-on-surface-variant/60 uppercase">
          © {new Date().getFullYear()} THE MODERN SULTANATE EDITORIAL. ALL
          RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
