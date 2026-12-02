import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroSearch } from "@/components/marketplace/hero-search";
import { ListingCard } from "@/components/marketplace/listing-card";
import { CategoryBrowser } from "@/components/marketing/category-browser";
import { ContentIcon } from "@/components/marketing/content-icon";
import { getFavoriteIdSet } from "@/lib/favorites";
import { getContent } from "@/lib/content";
import { getAreas, searchListings } from "@/lib/listings";
import { toCardModel } from "@/lib/listing-view";
import { API_ORIGIN } from "@/lib/api-base";
import { siteUrl } from "@/lib/site";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1572727850654-f50a7ead20df?auto=format&fit=crop&w=1200&h=630&q=85";

export const metadata: Metadata = {
  title: "Gida — Find a home in Lagos, without the guesswork",
  description:
    "A Lagos-first property marketplace. Search homes for rent and sale, with visible fees, clear listing status and honest freshness dates.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Gida — Find a home in Lagos, without the guesswork",
    description:
      "A Lagos-first property marketplace with visible fees, clear listing status and honest freshness dates.",
    type: "website",
    locale: "en_NG",
    siteName: "Gida",
    url: "/",
    images: [
      {
        url: HERO_IMAGE,
        width: 1200,
        height: 630,
        alt: "Dense residential rooftops viewed from above",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gida — Find a home in Lagos, without the guesswork",
    description:
      "A Lagos-first property marketplace with visible fees, clear listing status and honest freshness dates.",
    images: [HERO_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Gida",
  url: siteUrl.origin,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl.origin}/listings?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featuredResult, rentResult, saleResult, areas, trustBlock, audienceBlock, categoryBlock] =
    await Promise.all([
      searchListings({ sort: "newest", size: 3 }).catch(() => null),
      searchListings({ listingType: "RENT", size: 1 }).catch(() => null),
      searchListings({ listingType: "SALE", size: 1 }).catch(() => null),
      getAreas(6),
      getContent("trust_points"),
      getContent("audience_paths"),
      getContent("category_groups"),
    ]);
  const featured = featuredResult?.items.map(toCardModel) ?? [];
  const rentCount = rentResult?.total ?? 0;
  const saleCount = saleResult?.total ?? 0;
  const favorites = await getFavoriteIdSet();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative -mt-20">
        <div className="relative overflow-hidden min-h-[680px] flex flex-col">
          <Image
            src="https://images.unsplash.com/photo-1572727850654-f50a7ead20df?auto=format&fit=crop&w=2600&h=1800&q=85"
            alt="Dense residential rooftops viewed from above"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[center_42%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/10 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />

          <div className="container mx-auto relative z-10 flex flex-col flex-1 w-full px-6 sm:px-10 lg:px-14 pt-36 sm:pt-44 pb-10 sm:pb-12">
            <div className="text-white max-w-xl">
              <Badge
                variant="secondary"
                className="mb-5 w-fit px-3 py-1 text-sm gap-2 bg-white/95 text-neutral-900 hover:bg-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Lagos, Nigeria
              </Badge>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.3rem] leading-[1.05] font-semibold">
                Find a home you won&apos;t have to second guess.
              </h1>
              <p className="mt-5 max-w-lg text-white/85 text-lg leading-relaxed">
                See disclosed costs, listing status, and confirmation dates as you search Lagos homes.
              </p>
              <Link
                href="/how-it-works"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-white/85 underline underline-offset-4 transition-colors hover:text-white"
              >
                How Gida works <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="pt-12 sm:pt-14">
              <HeroSearch areas={areas} />
              {areas.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/85">
                  <span className="mr-1 font-medium">Browse Lagos areas</span>
                  {areas.slice(0, 3).map((area) => (
                    <Link
                      key={area.slug}
                      href={`/listings?location=${area.slug}`}
                      className="rounded-full border border-white/35 bg-black/15 px-3 py-1.5 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {area.name}
                    </Link>
                  ))}
                  <Link
                    href="/listings"
                    className="inline-flex min-h-10 items-center gap-1 font-medium underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    See all areas <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {audienceBlock.items.some((path) => path.href && path.href !== "/listings") && (
        <section className="border-b border-border py-3 md:py-4" aria-labelledby="other-gida-paths">
          <div className="container mx-auto flex flex-wrap items-center gap-x-6 gap-y-2 px-4 sm:px-10 lg:px-14">
            <h2 id="other-gida-paths" className="sr-only">Other ways to use Gida</h2>
            <span className="text-sm text-muted-foreground">Also on Gida</span>
            <nav aria-label="Other ways to use Gida" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {audienceBlock.items
                .filter((path) => path.href && path.href !== "/listings")
                .map((path) => (
                  <Link
                    key={path.label}
                    href={path.href!}
                    className="group inline-flex min-h-10 items-center gap-2 text-sm font-medium hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {String(path.payload.cta ?? path.label)}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
            </nav>
          </div>
        </section>
      )}

      <section className="py-14 md:py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="mb-3 text-sm font-medium text-accent">Latest listings</p>
              <h2 className="font-heading text-3xl font-semibold mb-2">The newest homes on Gida.</h2>
              <p className="text-muted-foreground">Fresh listings from across Lagos, updated as new homes are published.</p>
            </div>
            <Link href="/listings" className="inline-flex items-center gap-1 text-sm font-medium hover:text-accent">
              See all listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {featured.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((listing) => (
                <ListingCard
                  key={`${listing.id}-${favorites.has(listing.id) ? "s" : "u"}`}
                  listing={listing}
                  saved={favorites.has(listing.id)}
                  mediaOrigin={API_ORIGIN}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-border bg-card p-6 text-sm text-muted-foreground">
              New homes will appear here as soon as they are published.
            </p>
          )}
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 max-w-2xl">
            <h2 className="font-heading text-3xl font-semibold mb-2">What are you looking for?</h2>
            <p className="text-muted-foreground">
              Switch between renting and buying, then pick a property type. Every card opens the
              results for that exact combination.
            </p>
          </div>

          <CategoryBrowser block={categoryBlock} counts={{ RENT: rentCount, SALE: saleCount }} />
        </div>
      </section>

      <section className="py-14 md:py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-10 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-3xl font-semibold">Check the details before you enquire.</h2>
            </div>
            <Link href="/trust" className="inline-flex items-center gap-1 text-sm font-medium hover:text-accent">
              Read the trust model <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {trustBlock.items.map((point) => (
              <div key={point.label} className="py-6 sm:px-6 lg:border-r lg:border-border lg:last:border-r-0">
                <ContentIcon name={point.iconName} className="mb-4 h-7 w-7 text-accent" />
                <h3 className="font-heading text-lg font-semibold">{point.label}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40 py-12 md:py-14">
        <div className="container mx-auto px-4 sm:px-10 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl font-semibold">Have a property to list?</h2>
              <p className="mt-3 text-muted-foreground">
                Share the details people need to compare a home and contact you.
              </p>
            </div>
            <Button asChild className="shrink-0 rounded-xl">
              <Link href="/list-your-property">List your property <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
