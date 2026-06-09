import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import EmptyState from "@/components/EmptyState";
import { ArticleCardSkeleton, Spinner } from "@/components/Skeletons";
import { resourceArticles } from "@/data/spellbound";
import { useInfiniteList } from "@/hooks/useInfiniteList";

const PAGE_SIZE = 6;

const Resources = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 350); return () => clearTimeout(t); }, []);

  const { visible, hasMore, sentinelRef, loadMore } = useInfiniteList(resourceArticles, PAGE_SIZE);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Resources" }]} />
        <div className="mb-8 md:mb-12 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3 md:mb-4 font-serif">Magician Booking Resources & Guides</h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Planning an event and not sure where to start with entertainment? Our resource library covers everything — from how to choose the right type of magician to what questions to ask before you book.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {Array.from({ length: 6 }).map((_, i) => <ArticleCardSkeleton key={i} />)}
          </div>
        ) : resourceArticles.length === 0 ? (
          <EmptyState icon="📚" title="No articles yet" description="Check back soon for booking guides and tips." />
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {visible.map((a) => (
                <Link key={a.slug} to={`/resources/${a.slug}`} className="group block rounded-[1.5rem] overflow-hidden bg-card border border-border card-hover">
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img src={a.image} alt={a.title} loading="lazy" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-muted">{a.category}</span>
                      <span>{a.date}</span>
                      <span>{a.readTime}</span>
                    </div>
                    <h3 className="text-lg tracking-tight leading-snug">{a.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{a.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
            {hasMore && (
              <div ref={sentinelRef} className="mt-8 flex flex-col items-center gap-3">
                <Spinner label={`Loading more guides… (${visible.length}/${resourceArticles.length})`} />
                <button onClick={loadMore} className="px-5 py-2 rounded-full border border-border text-sm hover:bg-muted">
                  Load more
                </button>
              </div>
            )}
            {!hasMore && resourceArticles.length > PAGE_SIZE && (
              <p className="text-center text-xs text-muted-foreground mt-10">
                You've reached the end · {resourceArticles.length} guides
              </p>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Resources;
