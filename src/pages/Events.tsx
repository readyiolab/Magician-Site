import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import IconCard from "@/components/IconCard";
import { events } from "@/data/spellbound";

const Events = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Events" }]} />
      <div className="mb-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Find a Magician for Your Event</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Whatever the occasion, we have a magician perfectly suited for it. Browse all event types below to find performers who specialise in exactly what you're planning.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {events.map((e) => (
          <IconCard key={e.slug} to={`/events/${e.slug}`} icon={e.icon} name={e.name} count={e.count} />
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

export default Events;
