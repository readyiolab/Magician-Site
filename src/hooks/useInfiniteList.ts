import { useEffect, useRef, useState } from "react";

/** Slice a list into pages and reveal more as the sentinel scrolls into view. */
export function useInfiniteList<T>(items: T[], pageSize = 9) {
  const [page, setPage] = useState(1);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Reset to first page whenever the source list changes (e.g. filters update)
  useEffect(() => { setPage(1); }, [items]);

  const visible = items.slice(0, page * pageSize);
  const hasMore = visible.length < items.length;

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setPage((p) => p + 1);
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, visible.length]);

  return { visible, hasMore, sentinelRef, loadMore: () => setPage((p) => p + 1), total: items.length };
}
