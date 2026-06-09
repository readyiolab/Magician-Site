import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import MagicianCard from "@/components/MagicianCard";
import EmptyState from "@/components/EmptyState";
import { MagicianCardSkeleton, Spinner } from "@/components/Skeletons";
import { magicians, categories, events, countries } from "@/data/spellbound";
import { useDebounce } from "@/hooks/useDebounce";
import { useInfiniteList } from "@/hooks/useInfiniteList";
import { X, Search } from "lucide-react";

const PAGE_SIZE = 9;

const Magicians = () => {
  const [initialLoading, setInitialLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setInitialLoading(false), 350); return () => clearTimeout(t); }, []);

  const [params, setParams] = useSearchParams();
  const initialCat = params.get("category") || "";
  const initialEvent = params.get("event") || "";
  const initialCountry = params.get("country") || "";

  const [q, setQ] = useState("");
  const debouncedQ = useDebounce(q, 300);
  const isTyping = q !== debouncedQ;

  const [cat, setCat] = useState<string[]>(initialCat ? [initialCat] : []);
  const [evt, setEvt] = useState<string[]>(initialEvent ? [initialEvent] : []);
  const [country, setCountry] = useState<string[]>(initialCountry ? [initialCountry] : []);
  const [sort, setSort] = useState("recent");

  // Brief skeleton flash when filters change so updates feel responsive
  const [filtering, setFiltering] = useState(false);
  useEffect(() => {
    setFiltering(true);
    const t = setTimeout(() => setFiltering(false), 200);
    return () => clearTimeout(t);
  }, [debouncedQ, cat, evt, country, sort]);

  const toggle = (list: string[], setList: (l: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const filtered = useMemo(() => {
    const needle = debouncedQ.trim().toLowerCase();
    let r = magicians.filter((m) => {
      if (needle && !`${m.name} ${m.city} ${m.country} ${m.shortBio}`.toLowerCase().includes(needle)) return false;
      if (cat.length && !m.categories.some((c) => cat.includes(c))) return false;
      if (evt.length && !m.events.some((e) => evt.includes(e))) return false;
      if (country.length && !country.includes(m.countrySlug)) return false;
      return true;
    });
    if (sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    if (sort === "az") r = [...r].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") r = [...r].sort((a, b) => b.name.localeCompare(a.name));
    return r;
  }, [debouncedQ, cat, evt, country, sort]);

  const { visible, hasMore, sentinelRef, loadMore } = useInfiniteList(filtered, PAGE_SIZE);

  const activeCount = cat.length + evt.length + country.length;
  const clearAll = () => { setCat([]); setEvt([]); setCountry([]); setQ(""); setParams({}); };

  const showSkeletons = initialLoading || filtering || isTyping;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Magicians" }]} />
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-tight mb-3 font-serif">Browse Professional Magicians</h1>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl">
            Explore our full directory of verified performers. Use the filters to find the perfect magician for your event, style preference, and location.
          </p>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-6 md:gap-8">
          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, city or keyword…"
                aria-label="Search magicians"
                className="w-full pl-10 pr-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {isTyping && (
                <span className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin text-muted-foreground" />
              )}
            </div>
            <FilterGroup label="Category" options={categories.map(c => ({ value: c.slug, label: c.name }))} selected={cat} onToggle={(v) => toggle(cat, setCat, v)} />
            <FilterGroup label="Event Type" options={events.slice(0, 10).map(e => ({ value: e.slug, label: e.name }))} selected={evt} onToggle={(v) => toggle(evt, setEvt, v)} />
            <FilterGroup label="Country" options={countries.slice(0, 8).map(c => ({ value: c.slug, label: c.name }))} selected={country} onToggle={(v) => toggle(country, setCountry, v)} />
            <div>
              <label className="block text-sm font-medium mb-2">Sort By</label>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full px-4 py-2 rounded-full border border-input bg-background text-sm">
                <option value="recent">Recently Added</option>
                <option value="rating">Highest Rated</option>
                <option value="az">A–Z</option>
                <option value="za">Z–A</option>
              </select>
            </div>
            {(activeCount > 0 || q) && (
              <button onClick={clearAll} className="text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline">
                Clear all filters
              </button>
            )}
          </aside>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between mb-4 md:mb-6 flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">
                {showSkeletons ? "Searching…" : `Showing ${visible.length} of ${filtered.length} magicians`}
              </p>
            </div>
            {activeCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {[...cat.map(s => ({ s, type: "cat" as const, name: categories.find(c=>c.slug===s)?.name })),
                  ...evt.map(s => ({ s, type: "evt" as const, name: events.find(e=>e.slug===s)?.name })),
                  ...country.map(s => ({ s, type: "country" as const, name: countries.find(c=>c.slug===s)?.name }))]
                  .map((chip) => (
                  <button key={chip.type+chip.s} onClick={() => {
                    if (chip.type === "cat") toggle(cat, setCat, chip.s);
                    if (chip.type === "evt") toggle(evt, setEvt, chip.s);
                    if (chip.type === "country") toggle(country, setCountry, chip.s);
                  }} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-xs hover:bg-muted/70">
                    {chip.name} <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}

            {showSkeletons ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                {Array.from({ length: 6 }).map((_, i) => <MagicianCardSkeleton key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                icon="🎩"
                title="No magicians match those filters"
                description="Try removing a filter or broadening your search to discover more performers."
                action={
                  <button onClick={clearAll} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-transform">
                    Clear all filters
                  </button>
                }
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                  {visible.map((m) => <MagicianCard key={m.slug} m={m} />)}
                </div>

                {hasMore && (
                  <div ref={sentinelRef} className="mt-8 flex flex-col items-center gap-3">
                    <Spinner label={`Loading more magicians… (${visible.length}/${filtered.length})`} />
                    <button onClick={loadMore} className="px-5 py-2 rounded-full border border-border text-sm hover:bg-muted">
                      Load more
                    </button>
                  </div>
                )}
                {!hasMore && filtered.length > PAGE_SIZE && (
                  <p className="text-center text-xs text-muted-foreground mt-10">
                    You've reached the end · {filtered.length} magicians shown
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const FilterGroup = ({ label, options, selected, onToggle }: { label: string; options: { value: string; label: string }[]; selected: string[]; onToggle: (v: string) => void }) => (
  <div>
    <label className="block text-sm font-medium mb-3">{label}</label>
    <div className="space-y-2 max-h-56 overflow-auto pr-1">
      {options.map((o) => (
        <label key={o.value} className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground text-muted-foreground">
          <input type="checkbox" checked={selected.includes(o.value)} onChange={() => onToggle(o.value)} className="rounded" />
          {o.label}
        </label>
      ))}
    </div>
  </div>
);

export default Magicians;
