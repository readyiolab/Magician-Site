import { useParams, Navigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import MagicianCard from "@/components/MagicianCard";
import { categories, magicians } from "@/data/spellbound";

const CategoryDetail = () => {
  const { slug } = useParams();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return <Navigate to="/categories" replace />;
  const list = magicians.filter((m) => m.categories.includes(cat.slug));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: cat.name }]} />
        <div className="mb-10 max-w-3xl">
          <div className="text-5xl mb-4">{cat.icon}</div>
          <h1 className="text-4xl md:text-5xl tracking-tight mb-4">{cat.name} Magicians</h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">{cat.intro}</p>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs font-medium text-muted-foreground">Best for:</span>
            {cat.bestFor.map((b) => <span key={b} className="px-3 py-1 rounded-full bg-muted text-xs">{b}</span>)}
          </div>
        </div>
        {list.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((m) => <MagicianCard key={m.slug} m={m} />)}
          </div>
        ) : (
          <div className="text-center py-20 rounded-[2rem] bg-card border border-border">
            <p className="text-muted-foreground mb-4">No {cat.name} magicians listed yet — but we're adding new performers regularly.</p>
            <Link to="/magicians" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">Browse All Magicians</Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryDetail;
