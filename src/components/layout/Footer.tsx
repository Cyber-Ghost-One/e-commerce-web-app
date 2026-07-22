import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white/60 py-10 dark:border-white/10 dark:bg-slate-950/60">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <Link href="/">
            <Logo size="md" />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-500 dark:text-slate-400">
            Thoughtfully curated products for a modern lifestyle. Fast shipping, easy returns.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">Shop</h4>
          <ul className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
            <li><Link href="/shop" className="hover:text-indigo-500">All Products</Link></li>
            <li><Link href="/shop?category=Electronics" className="hover:text-indigo-500">Electronics</Link></li>
            <li><Link href="/shop?category=Footwear" className="hover:text-indigo-500">Footwear</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">Support</h4>
          <ul className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-400">
            <li>Shipping &amp; Returns</li>
            <li>Order Tracking</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">Newsletter</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">Get 15% off your first order.</p>
          <div className="mt-3 flex overflow-hidden rounded-full border border-black/10 dark:border-white/10">
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full bg-transparent px-4 py-2 text-sm outline-none"
            />
            <button className="bg-slate-900 px-4 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
              Join
            </button>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Nimbus Commerce. All rights reserved.
      </p>
    </footer>
  );
}
