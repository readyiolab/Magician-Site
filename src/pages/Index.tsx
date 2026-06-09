import { Link } from "react-router-dom";
import { ArrowRight, Search, User, Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MagicianCard from "@/components/MagicianCard";
import IconCard from "@/components/IconCard";
import FAQAccordion from "@/components/FAQAccordion";
import { categories, events, countries, magicians, testimonials, homepageFaqs } from "@/data/spellbound";
import { Star } from "lucide-react";

const Index = () => {
  const featured = magicians.slice(0, 8);
  const steps = [
    { icon: Search, title: "Search & Filter", body: "Filter by location, event type, magic style, or budget. Find the right fit in seconds." },
    { icon: User, title: "Explore Profiles", body: "Browse rich profiles with bios, showreels, reviews, and the events performers specialise in." },
    { icon: Mail, title: "Contact & Book", body: "Send a direct enquiry. Discuss your event. Confirm the booking. No platform fees, ever." },
  ];

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />

        {/* Categories */}
        <section className="py-12 md:py-16">
          <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Browse by Style</p>
              <h2 className="text-3xl md:text-4xl tracking-tight max-w-2xl">What Kind of Magic Are You Looking For?</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl">From intimate close-up magic to grand stage illusions — every performing style covered.</p>
            </div>
            <Link to="/categories" className="text-sm font-medium hover:text-foreground text-muted-foreground">View All Categories →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((c) => (
              <IconCard key={c.slug} to={`/categories/${c.slug}`} icon={c.icon} name={c.name} count={c.count} tagline={c.tagline} />
            ))}
          </div>
        </section>

        {/* Featured Magicians */}
        <section className="py-12 md:py-16">
          <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Hand-Picked Talent</p>
              <h2 className="text-3xl md:text-4xl tracking-tight">Recently Added Performers</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl">Fresh listings from professional magicians around the world. Reviewed and verified by our team.</p>
            </div>
            <Link to="/magicians" className="text-sm font-medium text-muted-foreground hover:text-foreground">Browse All 200+ Magicians →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((m) => <MagicianCard key={m.slug} m={m} />)}
          </div>
        </section>

        {/* Events */}
        <section className="py-12 md:py-16">
          <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Browse by Occasion</p>
              <h2 className="text-3xl md:text-4xl tracking-tight">Magic for Every Event</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl">Whether it's an intimate dinner or a 500-person gala, we have the right magician for every occasion.</p>
            </div>
            <Link to="/events" className="text-sm font-medium text-muted-foreground hover:text-foreground">View All Event Types →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {events.slice(0, 12).map((e) => (
              <IconCard key={e.slug} to={`/events/${e.slug}`} icon={e.icon} name={e.name} count={e.count} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 md:py-16">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Simple Process</p>
            <h2 className="text-3xl md:text-4xl tracking-tight max-w-2xl mx-auto">Booking a Magician Has Never Been This Easy</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="relative p-8 rounded-[1.5rem] bg-card border border-border">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4">
                  <s.icon className="w-5 h-5" />
                </div>
                <div className="text-xs text-muted-foreground mb-1">Step {i + 1}</div>
                <h3 className="text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Countries */}
        <section className="py-12 md:py-16">
          <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Worldwide Coverage</p>
              <h2 className="text-3xl md:text-4xl tracking-tight">Find Magicians Near You</h2>
              <p className="text-muted-foreground mt-3 max-w-2xl">We list performers across 20+ countries. Local talent for local events.</p>
            </div>
            <Link to="/countries" className="text-sm font-medium text-muted-foreground hover:text-foreground">View All Countries →</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {countries.map((c) => (
              <Link key={c.slug} to={`/countries/${c.slug}`} className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border card-hover">
                <span className="text-2xl">{c.flag}</span>
                <div>
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.count} magicians</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-12 md:py-16">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">What Clients Say</p>
            <h2 className="text-3xl md:text-4xl tracking-tight">Real Reviews from Real Events</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 rounded-[1.5rem] bg-card border border-border">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-base leading-relaxed mb-6">"{t.text}"</p>
                <div className="text-sm">
                  <div className="font-medium">{t.author}</div>
                  <div className="text-muted-foreground text-xs mt-1">{t.event}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mid CTA */}
        <section className="my-16 rounded-[2.5rem] bg-card border border-border p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl tracking-tight mb-4">Ready to Add Magic to Your Event?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Browse our full directory of verified professional magicians. Find your perfect performer in minutes — no account needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/magicians" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:scale-105 transition-all">
              Browse All Magicians <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/join" className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-border hover:bg-muted font-medium transition-all">
              I'm a Magician
            </Link>
          </div>
        </section>

        {/* Performer strip */}
        <section className="my-12 rounded-[2rem] bg-primary text-primary-foreground p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl md:text-3xl mb-2 font-serif">Are You a Professional Magician?</h3>
            <p className="opacity-80 text-sm md:text-base">Join Spellbound and reach thousands of clients actively looking to book performers. Free basic listing. Premium options available.</p>
          </div>
          <Link to="/join" className="px-8 py-4 rounded-full bg-background text-foreground font-medium hover:scale-105 transition-all whitespace-nowrap">
            Add Your Profile →
          </Link>
        </section>

        {/* FAQ */}
        <section className="py-12 md:py-16 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Quick Answers</p>
            <h2 className="text-3xl md:text-4xl tracking-tight">Frequently Asked Questions</h2>
          </div>
          <FAQAccordion items={homepageFaqs} />
          <div className="text-center mt-8">
            <Link to="/faq" className="text-sm font-medium hover:underline">See All FAQs →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
