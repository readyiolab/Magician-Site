import { useParams, Navigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { resourceArticles } from "@/data/spellbound";

const ResourceArticle = () => {
  const { slug } = useParams();
  const a = resourceArticles.find((x) => x.slug === slug);
  if (!a) return <Navigate to="/resources" replace />;
  const related = resourceArticles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: a.title }]} />
        <article className="space-y-6">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="px-3 py-1 rounded-full bg-muted">{a.category}</span>
            <span>{a.date}</span>
            <span>{a.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl tracking-tight leading-tight">{a.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">{a.excerpt}</p>
          <div className="aspect-[16/9] rounded-[1.5rem] overflow-hidden">
            <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-5 text-base leading-relaxed text-foreground/90">
            {a.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="my-10 p-6 rounded-2xl bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-medium">Ready to Book? Browse our verified magicians.</p>
            <Link to="/magicians" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium whitespace-nowrap">Browse Magicians →</Link>
          </div>
        </article>

        <section className="mt-16">
          <h2 className="text-2xl tracking-tight mb-6">Related Articles</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((r) => (
              <Link key={r.slug} to={`/resources/${r.slug}`} className="block rounded-2xl bg-card border border-border p-4 card-hover">
                <h3 className="text-base mb-2 leading-snug">{r.title}</h3>
                <p className="text-xs text-muted-foreground">{r.readTime}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ResourceArticle;
