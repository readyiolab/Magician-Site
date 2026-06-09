import { Link } from "react-router-dom";

interface Props {
  to: string;
  icon: string;
  name: string;
  count?: number;
  tagline?: string;
  countLabel?: string;
}

const IconCard = ({ to, icon, name, count, tagline, countLabel = "magicians" }: Props) => (
  <Link
    to={to}
    className="group flex flex-col gap-3 p-6 rounded-[1.5rem] bg-card border border-border card-hover"
  >
    <div className="text-4xl">{icon}</div>
    <div>
      <h3 className="text-lg tracking-tight">{name}</h3>
      {tagline && <p className="text-sm text-muted-foreground mt-1 leading-snug">{tagline}</p>}
    </div>
    {count !== undefined && (
      <span className="mt-auto text-xs font-medium text-muted-foreground">
        {count} {countLabel}
      </span>
    )}
  </Link>
);

export default IconCard;
