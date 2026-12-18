import { collectionFor } from "../../../shared/workshop";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowRight, ChevronDown, Truck, MapPin, Calendar } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import PublicLayout from "@/components/PublicLayout";
import { useSiteContent } from "@/hooks/useSiteContent";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663636425749/NnkxhKXWD7fvxT2jVUmqJK/hero-workshop-KY7LMQoA4LrMirx4g7bW3D.webp";
const ABOUT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663636425749/NnkxhKXWD7fvxT2jVUmqJK/about-workshop-mDbzEm83VeFf26wFs83pMw.webp";

export default function Home() {
  const { content } = useSiteContent();
  const { data: featured, isLoading } = trpc.products.list.useQuery({ featured: true });
  const featuredProducts = featured?.filter(p => collectionFor(p)).slice(0, 6);
  const { data: upcomingShows, isLoading: isLoadingShows } = trpc.tradeShows.list.useQuery({ activeOnly: true });

  return (
    <PublicLayout>
      {/* ─── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image — TODO: replace with real workshop photo */}
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Mr. Todd's workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#3E2723]/80 via-[#3E2723]/60 to-[#3E2723]/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p
            className="text-[var(--theme-primary,#C9A227)] text-xs tracking-[0.4em] uppercase mb-6"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {content.hero_subtitle || "Handcrafted in Omaha, Nebraska"}
          </p>
          <h1
            className="text-[var(--theme-text,#F5F0EB)] text-5xl md:text-7xl lg:text-8xl font-cinzel font-semibold leading-tight mb-6"
            style={{ fontFamily: "Cinzel, serif", textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
          >
            {content.hero_title || "Mr. Todd's Workshop"}
          </h1>
          <p
            className="text-[var(--theme-text,#D7CCC8)] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed opacity-90"
            style={{ fontFamily: "Lora, serif" }}
          >
            {content.hero_tagline || "Measured in Grain and Grace."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A227] text-[#3E2723] font-semibold text-sm tracking-widest uppercase rounded hover:bg-[#E8C84A] transition-colors"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Shop the Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#D7CCC8] text-[#D7CCC8] font-semibold text-sm tracking-widest uppercase rounded hover:bg-white/10 transition-colors"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-[#C9A227]" />
        </div>
      </section>

      <section className="bg-[#F5F0EB] py-16 px-6">
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-12">
          <div><h2 className="font-serif text-3xl">For the kitchen</h2>
            <p className="my-4">Spatulas, spreaders, salt pigs and cutting boards. I work with apricot, cherry and a little walnut.</p>
            <Link className="underline" href="/shop">Browse available pieces</Link></div>
          <div><h2 className="font-serif text-3xl">A piece of your own</h2>
            <p className="my-4">Share a memory, a name or a shape. I’ll interpret it as a sculpture, keepsake box, sign or plaque. No cabinetry, exact copies or builds to specified dimensions.</p>
            <p className="mb-4">After we agree on a quote, half is due to begin and half before pickup or shipping.</p>
            <Link className="underline" href="/contact?subject=custom">Start a commission</Link>
          </div>
          <a className="md:col-span-2 underline" href="https://toddboswell.com/shop/#shelf">How a slab of spruce became a shelf for Flatwater Collective ↗</a>
        </div>
      </section>
      {/* ─── Featured Products ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#F5F0EB]">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
              The Collection
            </p>
            <h2
              className="text-[#3E2723] text-3xl md:text-4xl font-cinzel mb-4 relative inline-block"
              style={{ fontFamily: "Cinzel, serif" }}
            >
              Current Pieces
              <span className="block h-0.5 w-16 bg-[#C9A227] mx-auto mt-3" />
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg overflow-hidden animate-pulse">
                  <div className="aspect-[4/3] bg-[#D7CCC8]" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-[#D7CCC8] rounded w-3/4" />
                    <div className="h-3 bg-[#D7CCC8] rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredProducts && featuredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#3E2723] text-[#3E2723] font-semibold text-sm tracking-widest uppercase rounded hover:bg-[#3E2723] hover:text-[#D7CCC8] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  View Full Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-16 max-w-lg mx-auto">
              <p className="text-[#5D4037] text-lg mb-6" style={{ fontFamily: "Lora, serif" }}>
                New pieces coming soon. Sign up below to be notified.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ─── Upcoming Shows ─────────────────────────────────────────────── */}
      {!isLoadingShows && upcomingShows && upcomingShows.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container">
            <div className="text-center mb-14">
              <p className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                Meet the Maker
              </p>
              <h2
                className="text-[#3E2723] text-3xl md:text-4xl font-cinzel mb-4 relative inline-block"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Upcoming Shows
                <span className="block h-0.5 w-16 bg-[#C9A227] mx-auto mt-3" />
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingShows.map(show => (
                <div key={show.id} className="bg-[#F5F0EB] p-8 rounded-lg border border-[#D7CCC8]/50 hover:shadow-xl transition-shadow text-center">
                  <h3 className="text-xl text-[#3E2723] font-cinzel font-semibold mb-3" style={{ fontFamily: "Cinzel, serif" }}>
                    {show.name}
                  </h3>
                  <div className="flex flex-col items-center gap-3 text-[#5D4037]" style={{ fontFamily: "Inter, sans-serif" }}>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#C9A227]" />
                      <span className="text-sm font-medium">
                        {new Date(show.startDate).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                        {show.endDate && show.endDate !== show.startDate && (
                          <> – {new Date(show.endDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</>
                        )}
                        {(!show.endDate || show.endDate === show.startDate) && (
                          <>, {new Date(show.startDate).getFullYear()}</>
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#C9A227]" />
                      <span className="text-sm">{show.location}</span>
                    </div>
                  </div>
                  {show.address && (
                    <p className="text-xs text-[#8D6E63] mt-4" style={{ fontFamily: "Inter, sans-serif" }}>{show.address}</p>
                  )}
                  {show.boothNumber && (
                    <p className="text-xs font-semibold text-[#3E2723] mt-2 tracking-wide uppercase bg-[#D7CCC8]/30 inline-block px-3 py-1 rounded" style={{ fontFamily: "Inter, sans-serif" }}>
                      Booth {show.boothNumber}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Brand Story ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[var(--theme-bg,#3E2723)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={content.home_about_image || ABOUT_IMAGE}
                alt="Workshop"
                className="w-full rounded-lg shadow-2xl object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-[var(--theme-primary,#C9A227)] rounded-lg hidden lg:block" />
            </div>
            <div>
              <p className="text-[var(--theme-primary,#C9A227)] text-xs tracking-[0.3em] uppercase mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
                The Maker
              </p>
              <h2
                className="text-[var(--theme-text,#F5F0EB)] text-3xl md:text-4xl font-cinzel mb-6 leading-tight"
                style={{ fontFamily: "Cinzel, serif" }}
              >
                Designer by trade, carver by accident.
              </h2>
              <div className="space-y-4 text-[var(--theme-text,#D7CCC8)] opacity-90 whitespace-pre-wrap" style={{ fontFamily: "Lora, serif" }}>
                <p className="leading-relaxed">
                  My mother-in-law planted two cherry trees and two apricot trees in Omaha. When the trees came down, I couldn’t bring myself to turn them into firewood. I made her a cane. Then I made a baby toy.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-[#C9A227] font-semibold text-sm tracking-widest uppercase hover:gap-3 transition-all"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Read the Full Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#C9A227]">
        <div className="container text-center">
          <Truck className="w-10 h-10 text-[#3E2723] mx-auto mb-4" strokeWidth={1.5} />
          <h2
            className="text-[#3E2723] text-2xl md:text-3xl font-cinzel mb-4"
            style={{ fontFamily: "Cinzel, serif" }}
          >
            Omaha pickup or paid shipping
          </h2>
          <p className="text-[#5D4037] mb-8 max-w-md mx-auto" style={{ fontFamily: "Lora, serif" }}>
            Pick up by arrangement in Omaha or have your piece shipped. Shipping is added at checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#3E2723] text-[#D7CCC8] font-semibold text-sm tracking-widest uppercase rounded hover:bg-[#5D4037] transition-colors"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Shop Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
