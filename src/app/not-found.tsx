import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="retro-lattice bg-[#B52218] px-4 py-24 text-[#FFF1D6] sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="retro-shadow-sm inline-block rotate-[-2deg] border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
          404 · Page Not Found
        </span>
        <h1 className="font-display mt-6 text-4xl font-bold sm:text-6xl">
          Looks like this jar isn&apos;t on the shelf.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#FFF1D6]/90">
          Return to our hospitality product collections or jump directly to the bulk supply
          enquiry desk.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="retro-shadow inline-flex min-h-11 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912] transition-transform hover:-translate-y-0.5"
          >
            <span>Return to Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2 border-b-2 border-[#F5B51B] px-4 py-3 text-sm font-bold text-[#FFF1D6] hover:text-[#F5B51B]"
          >
            <span>Enquire for Hotel Supply →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
