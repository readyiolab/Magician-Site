import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { countries } from "@/data/spellbound";

const Countries = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Countries" }]} />
      <div className="mb-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Find Magicians by Country</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Spellbound lists professional magicians across 20+ countries worldwide. Select your country below to browse performers in your region.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {countries.map((c) => (
          <Link key={c.slug} to={`/countries/${c.slug}`} className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border card-hover">
            <span className="text-4xl">{c.flag}</span>
            <div>
              <div className="font-medium">{c.name}</div>
              <div className="text-xs text-muted-foreground">{c.count} magicians</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

export default Countries;
