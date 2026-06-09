import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumb = ({ items }: { items: { label: string; to?: string }[] }) => (
  <nav className="flex items-center flex-wrap gap-1 text-sm text-muted-foreground mb-6">
    {items.map((it, i) => (
      <span key={i} className="flex items-center gap-1">
        {i > 0 && <ChevronRight className="w-3 h-3" />}
        {it.to ? (
          <Link to={it.to} className="hover:text-foreground transition-colors">{it.label}</Link>
        ) : (
          <span className="text-foreground">{it.label}</span>
        )}
      </span>
    ))}
  </nav>
);

export default Breadcrumb;
