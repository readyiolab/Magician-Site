import { ReactNode } from "react";

interface Props {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

const EmptyState = ({ icon = "✨", title, description, action }: Props) => (
  <div className="text-center py-16 md:py-20 px-6 rounded-[2rem] bg-card border border-border">
    <div className="text-5xl md:text-6xl mb-4">{icon}</div>
    <h3 className="text-2xl md:text-3xl tracking-tight mb-2">{title}</h3>
    {description && (
      <p className="text-muted-foreground max-w-md mx-auto mb-6 leading-relaxed">{description}</p>
    )}
    {action}
  </div>
);

export default EmptyState;
