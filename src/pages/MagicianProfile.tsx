import { useParams, Link, Navigate } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import MagicianCard from "@/components/MagicianCard";
import { magicians, categories, events } from "@/data/spellbound";
import { MapPin, Star, ExternalLink, Instagram, Youtube, Facebook } from "lucide-react";
import { toast } from "sonner";

const MagicianProfile = () => {
  const { slug } = useParams();
  const m = magicians.find((x) => x.slug === slug);
  const [submitted, setSubmitted] = useState(false);

  if (!m) return <Navigate to="/magicians" replace />;

  const catNames = m.categories.map((s) => categories.find((c) => c.slug === s)).filter(Boolean) as typeof categories;
  const evtNames = m.events.map((s) => events.find((e) => e.slug === s)).filter(Boolean) as typeof events;
  const similar = magicians.filter((x) => x.slug !== m.slug && (x.countrySlug === m.countrySlug || x.categories.some(c => m.categories.includes(c)))).slice(0, 4);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success(`Enquiry sent to ${m.name}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Magicians", to: "/magicians" }, { label: m.name }]} />

        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <img src={m.photo} alt={m.name} className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-card" />
              <div className="flex-1 space-y-3">
                <h1 className="text-4xl md:text-5xl tracking-tight">{m.name}</h1>
                <p className="flex items-center gap-1 text-muted-foreground"><MapPin className="w-4 h-4" /> {m.city}, {m.country}</p>
                <div className="flex flex-wrap gap-2">
                  {catNames.map(c => <span key={c.slug} className="px-3 py-1 rounded-full bg-muted text-xs font-medium">{c.name}</span>)}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex gap-0.5">{Array.from({length:5}).map((_,i)=><Star key={i} className="w-4 h-4 fill-current"/>)}</div>
                  <span className="font-medium">{m.rating}</span>
                  <span className="text-muted-foreground">· {m.reviewCount} reviews</span>
                </div>
              </div>
            </div>

            {/* About */}
            <section>
              <h2 className="text-2xl tracking-tight mb-4">About {m.name}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {m.bio.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6 p-5 rounded-2xl bg-card border border-border">
                <div><div className="text-xs text-muted-foreground">Experience</div><div className="font-medium">{m.yearsActive}</div></div>
                <div><div className="text-xs text-muted-foreground">Languages</div><div className="font-medium">{m.languages}</div></div>
              </div>
            </section>

            {/* Events */}
            <section>
              <h2 className="text-2xl tracking-tight mb-4">Events</h2>
              <div className="flex flex-wrap gap-2">
                {evtNames.map(e => (
                  <Link key={e.slug} to={`/events/${e.slug}`} className="px-4 py-2 rounded-full bg-muted text-sm hover:bg-muted/70">
                    {e.icon} {e.name}
                  </Link>
                ))}
              </div>
            </section>

            {/* Media */}
            {m.showreel && (
              <section>
                <h2 className="text-2xl tracking-tight mb-4">Watch & See</h2>
                <div className="aspect-video rounded-[1.5rem] overflow-hidden bg-muted">
                  <iframe src={m.showreel} className="w-full h-full" allowFullScreen title={`${m.name} showreel`} />
                </div>
                {m.gallery.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
                    {m.gallery.map((g, i) => (
                      <img key={i} src={g} alt={`${m.name} performing ${i+1}`} className="w-full aspect-square object-cover rounded-2xl" />
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Reviews */}
            <section>
              <h2 className="text-2xl tracking-tight mb-4">Client Reviews</h2>
              <div className="space-y-4">
                {m.reviews.map((r, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-card border border-border">
                    <div className="flex gap-0.5 mb-3">{Array.from({length:r.rating}).map((_,j)=><Star key={j} className="w-4 h-4 fill-current"/>)}</div>
                    <p className="leading-relaxed mb-3">"{r.text}"</p>
                    <p className="text-sm text-muted-foreground">{r.author} · {r.event} · {r.city} · {r.date}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Connect */}
            {(m.website || m.socials) && (
              <section>
                <h2 className="text-2xl tracking-tight mb-4">Connect</h2>
                <div className="flex flex-wrap gap-3">
                  {m.website && <a href={m.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-muted text-sm"><ExternalLink className="w-4 h-4"/>Website</a>}
                  {m.socials?.instagram && <a href={m.socials.instagram} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-muted text-sm"><Instagram className="w-4 h-4"/>Instagram</a>}
                  {m.socials?.youtube && <a href={m.socials.youtube} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-muted text-sm"><Youtube className="w-4 h-4"/>YouTube</a>}
                  {m.socials?.facebook && <a href={m.socials.facebook} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-muted text-sm"><Facebook className="w-4 h-4"/>Facebook</a>}
                </div>
              </section>
            )}
          </div>

          {/* Enquiry sidebar */}
          <aside className="lg:sticky lg:top-24 self-start">
            <div className="rounded-[1.5rem] bg-card border border-border p-6">
              <h3 className="text-2xl mb-4">Send an Enquiry</h3>
              {submitted ? (
                <div className="space-y-3">
                  <div className="text-3xl">✨</div>
                  <p className="font-medium">Your enquiry has been sent!</p>
                  <p className="text-sm text-muted-foreground">{m.name} typically responds within 24 hours. Check your inbox for confirmation.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-3">
                  <input required placeholder="Your Name" className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                  <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                  <input required type="date" className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                  <select className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm">
                    <option value="">Event Type</option>
                    {events.map(e => <option key={e.slug} value={e.slug}>{e.name}</option>)}
                  </select>
                  <select className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm">
                    <option>Guest Count</option>
                    <option>Under 20</option><option>20–50</option><option>50–100</option><option>100–200</option><option>200+</option>
                  </select>
                  <textarea required rows={4} placeholder="Tell the magician about your event…" className="w-full px-4 py-3 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                  <button type="submit" className="w-full px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-[1.02] transition-all">Send Enquiry →</button>
                  <p className="text-xs text-muted-foreground">Spellbound does not charge booking fees. All arrangements are made directly between you and the performer.</p>
                </form>
              )}
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl tracking-tight mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map(s => <MagicianCard key={s.slug} m={s} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MagicianProfile;
