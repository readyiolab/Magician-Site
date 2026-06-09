import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import IconCard from "@/components/IconCard";
import { categories } from "@/data/spellbound";

const Categories = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
      <div className="mb-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Browse Magicians by Category</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Every magician has a style. Some dazzle with sleight of hand at your dinner table. Others command a stage. Some will read your thoughts. Browse all performing styles below to find the right fit for your event.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((c) => (
          <IconCard key={c.slug} to={`/categories/${c.slug}`} icon={c.icon} name={c.name} count={c.count} tagline={c.tagline} />
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

export default Categories;
