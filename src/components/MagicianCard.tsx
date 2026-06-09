import { Link } from "react-router-dom";
import { MapPin, Star, ArrowUpRight } from "lucide-react";
import { Magician, categories } from "@/data/spellbound";

const MagicianCard = ({ m }: { m: Magician }) => {
  const catNames = m.categories
    .slice(0, 3)
    .map((s) => categories.find((c) => c.slug === s)?.name)
    .filter(Boolean) as string[];

  return (
    <Link
      to={`/magicians/${m.slug}`}
      className="group block rounded-[2rem] overflow-hidden bg-card border border-border card-hover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={m.photo}
          alt={`${m.name}, ${catNames[0] || "magician"} in ${m.city}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-md text-xs font-semibold">
          <Star className="w-3 h-3 fill-current" />
          {m.rating.toFixed(1)}
          <span className="text-muted-foreground font-normal">({m.reviewCount})</span>
        </div>
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xl tracking-tight">{m.name}</h3>
            <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="w-3 h-3" /> {m.city}, {m.country}
            </p>
          </div>
          <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {catNames.map((n) => (
            <span key={n} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
              {n}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{m.shortBio}</p>
      </div>
    </Link>
  );
};

export default MagicianCard;
