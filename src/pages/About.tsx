import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

const About = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />
      <h1 className="text-4xl md:text-5xl tracking-tight mb-6">About Spellbound</h1>
      <div className="space-y-5 text-muted-foreground leading-relaxed text-base">
        <p className="text-foreground text-lg">Spellbound exists to make booking a professional magician simple, transparent, and accessible — for everyone from wedding planners to corporate event managers to families organising a birthday party.</p>
        <p>We started Spellbound because finding a great magician was harder than it should be. Performers were scattered across personal websites, social media pages, and outdated directories — with no consistent way to compare, evaluate, or reach out. We built the platform we wished had existed.</p>
        <p>We manually review every listing before it goes live. We don't take commissions. We don't meddle in bookings. We simply connect the right performers with the right clients — and get out of the way.</p>
      </div>
      <section className="mt-12 p-6 md:p-8 rounded-2xl bg-card border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl mb-1">Are you a performer?</h3>
          <p className="text-sm text-muted-foreground">Join Spellbound and reach clients who are ready to book.</p>
        </div>
        <Link to="/join" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium whitespace-nowrap">List Your Profile →</Link>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;
