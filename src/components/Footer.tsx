import { Link } from "react-router-dom";
import { Instagram, Youtube, Facebook, Twitter } from "lucide-react";
import { categories, events, countries } from "@/data/spellbound";

const Footer = () => (
  <footer className="border-t border-border mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">S</span>
            </div>
            <span className="text-xl font-bold font-serif">Spellbound</span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">The World's Magician Finder</p>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            We help event clients find and book professional magicians worldwide. Every listing is manually reviewed. No booking fees. Ever.
          </p>
          <div className="flex gap-3 mt-4">
            {[Instagram, Youtube, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-border hover:bg-muted flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-base mb-4">Categories</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}><Link to={`/categories/${c.slug}`} className="hover:text-foreground transition-colors">{c.name}</Link></li>
            ))}
            <li><Link to="/categories" className="hover:text-foreground transition-colors">View All →</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-base mb-4">Events</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {events.slice(0, 6).map((e) => (
              <li key={e.slug}><Link to={`/events/${e.slug}`} className="hover:text-foreground transition-colors">{e.name}</Link></li>
            ))}
            <li><Link to="/events" className="hover:text-foreground transition-colors">View All →</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-base mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground transition-colors">About</Link></li>
            <li><Link to="/join" className="hover:text-foreground transition-colors">List Your Profile</Link></li>
            <li><Link to="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
            <li><Link to="/resources" className="hover:text-foreground transition-colors">Resources</Link></li>
            <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-6 border-t border-border mb-6">
        {countries.slice(0, 6).map((c) => (
          <Link key={c.slug} to={`/countries/${c.slug}`} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            {c.flag} {c.name}
          </Link>
        ))}
      </div>
      <div className="flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
        <p>© 2026 Spellbound. This website lists magicians only and does not provide or guarantee their services.</p>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-foreground">Terms of Use</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
