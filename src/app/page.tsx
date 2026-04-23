import { Suspense } from "react";
import dynamic from "next/dynamic";

// Static imports for above-fold content (critical for LCP)
import Hero from "@/components/wahed/Hero";
import Philosophy from "@/components/wahed/Philosophy";

const MarqueeProducts = dynamic(
  () => import("@/components/wahed/MarqueeProducts"),
  {
    loading: () => <div className="h-[400px] bg-onyx animate-pulse" />,
  },
);

const CounterSection = dynamic(
  () => import("@/components/wahed/CounterSection"),
  {
    loading: () => <div className="h-[300px] bg-onyx animate-pulse" />,
  },
);

const ProductGrid = dynamic(() => import("@/components/wahed/ProductGrid"), {
  loading: () => <div className="h-[600px] bg-onyx animate-pulse" />,
});

const VideoHub = dynamic(() => import("@/components/wahed/VideoHub"), {
  loading: () => <div className="h-[400px] bg-onyx animate-pulse" />,
});

const TrustSignals = dynamic(() => import("@/components/wahed/TrustSignals"), {
  loading: () => <div className="h-[200px] bg-onyx animate-pulse" />,
});


// Simple loading fallback component
function SectionLoader({ className }: { className?: string }) {
  return (
    <div className={`bg-onyx animate-pulse ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col bg-onyx">
      <main className="flex-1">
        {/* Above-fold: Load immediately */}
        <Hero />

        {/* Decorative Divider */}
        <div className="section-divider mx-auto max-w-4xl" />

        <Philosophy />

        {/* Below-fold: Load dynamically */}
        <Suspense fallback={<SectionLoader className="h-[400px]" />}>
          <MarqueeProducts />
        </Suspense>

        <Suspense fallback={<SectionLoader className="h-[300px]" />}>
          <CounterSection />
        </Suspense>

        <Suspense fallback={<SectionLoader className="h-[600px]" />}>
          <ProductGrid />
        </Suspense>

        <Suspense fallback={<SectionLoader className="h-[400px]" />}>
          <VideoHub />
        </Suspense>

        <Suspense fallback={<SectionLoader className="h-[200px]" />}>
          <TrustSignals />
        </Suspense>
      </main>
    </div>
  );
}
