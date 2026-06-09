export const MagicianCardSkeleton = () => (
  <div className="rounded-[2rem] overflow-hidden bg-card border border-border animate-pulse">
    <div className="aspect-[4/3] bg-muted" />
    <div className="p-5 space-y-3">
      <div className="h-5 w-2/3 rounded-full bg-muted" />
      <div className="h-3 w-1/2 rounded-full bg-muted" />
      <div className="flex gap-1.5">
        <div className="h-6 w-20 rounded-full bg-muted" />
        <div className="h-6 w-16 rounded-full bg-muted" />
      </div>
      <div className="h-3 w-full rounded-full bg-muted" />
      <div className="h-3 w-5/6 rounded-full bg-muted" />
    </div>
  </div>
);

export const IconCardSkeleton = () => (
  <div className="p-6 rounded-[1.5rem] bg-card border border-border animate-pulse space-y-3">
    <div className="h-10 w-10 rounded-full bg-muted" />
    <div className="h-4 w-2/3 rounded-full bg-muted" />
    <div className="h-3 w-full rounded-full bg-muted" />
    <div className="h-3 w-16 rounded-full bg-muted mt-2" />
  </div>
);

export const ArticleCardSkeleton = () => (
  <div className="rounded-[1.5rem] overflow-hidden bg-card border border-border animate-pulse">
    <div className="aspect-[16/10] bg-muted" />
    <div className="p-5 space-y-3">
      <div className="h-3 w-24 rounded-full bg-muted" />
      <div className="h-5 w-3/4 rounded-full bg-muted" />
      <div className="h-3 w-full rounded-full bg-muted" />
    </div>
  </div>
);

export const Spinner = ({ label }: { label?: string }) => (
  <div className="flex items-center justify-center gap-3 py-8 text-muted-foreground text-sm">
    <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
    {label || "Loading…"}
  </div>
);
