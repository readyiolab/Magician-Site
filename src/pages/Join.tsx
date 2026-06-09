import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { categories, events, countries } from "@/data/spellbound";
import { toast } from "sonner";

const benefits = [
  { icon: "🎯", title: "Targeted Reach", body: "Clients browsing Spellbound are actively looking to hire. They have a date, a budget, and an event to plan." },
  { icon: "💰", title: "Zero Commission", body: "Every booking you land through Spellbound is yours entirely. No percentage, no finder's fee, no hidden costs." },
  { icon: "🌐", title: "Your Own Profile Page", body: "A professional landing page that showcases your bio, photos, showreel, reviews, and social links." },
  { icon: "📈", title: "SEO-Powered Visibility", body: "Our category, event, and city pages rank highly on Google. When someone searches, Spellbound appears — and so do you." },
  { icon: "📩", title: "Direct Enquiries", body: "Clients contact you through your profile's enquiry form. All communication is direct — no middleman, no delays." },
  { icon: "✅", title: "Trusted Platform", body: "Spellbound manually reviews every listing. Being listed signals credibility to clients comparing options." },
];

const tiers = [
  { name: "Free", price: "£0", features: ["Basic profile listing", "Name, location, categories", "Enquiry form (email)", "Listed in directory"] },
  { name: "Pro", price: "£9.99/mo", featured: true, features: ["Everything in Free", "Full bio + photos", "Video embed (showreel)", "Social + website links", "Client reviews enabled"] },
  { name: "Elite", price: "£19.99/mo", features: ["Everything in Pro", "Priority placement", "Featured on homepage", "Verified badge", "Analytics dashboard"] },
];

const Join = () => {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "List Your Profile" }]} />
        <div className="mb-12 max-w-3xl">
          <h1 className="text-4xl md:text-5xl tracking-tight mb-4">List Your Profile on Spellbound</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Reach thousands of clients actively searching for professional magicians. Your profile. Your bookings. Zero commission.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl tracking-tight mb-6">Why Join Spellbound?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl bg-card border border-border">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="text-lg mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl tracking-tight mb-6">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {tiers.map((t) => (
              <div key={t.name} className={`p-6 rounded-2xl border ${t.featured ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border"}`}>
                <h3 className="text-xl mb-1">{t.name}</h3>
                <div className="text-3xl font-bold font-serif mb-4">{t.price}</div>
                <ul className="space-y-2 text-sm">
                  {t.features.map((f) => <li key={f}>✓ {f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-card border border-border p-6 md:p-10 mb-16 max-w-3xl">
          <h2 className="text-2xl md:text-3xl tracking-tight mb-6">Submit Your Profile</h2>
          {submitted ? (
            <div className="space-y-3">
              <div className="text-3xl">✨</div>
              <p className="font-medium">Thank you! We've received your submission.</p>
              <p className="text-sm text-muted-foreground">We'll review your profile within 2–3 business days. You'll hear from us by email once approved.</p>
            </div>
          ) : (
            <form onSubmit={(e)=>{e.preventDefault();setSubmitted(true);toast.success("Profile submitted");}} className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Full Performing Name" className="px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input required type="email" placeholder="Email Address" className="px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input required placeholder="City" className="px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <select required className="px-4 py-3 rounded-full border border-input bg-background text-sm">
                <option value="">Country</option>
                {countries.map(c=> <option key={c.slug}>{c.name}</option>)}
              </select>
              <select required className="px-4 py-3 rounded-full border border-input bg-background text-sm">
                <option value="">Primary Category</option>
                {categories.map(c=> <option key={c.slug}>{c.name}</option>)}
              </select>
              <input placeholder="Website URL" className="px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <textarea required rows={5} placeholder="Tell clients about your performing style, experience, notable gigs…" className="sm:col-span-2 px-4 py-3 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <button type="submit" className="sm:col-span-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-[1.01] transition-all">Submit My Profile →</button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Join;
