import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

const Terms = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Terms" }]} />
      <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Terms of Use</h1>
      <div className="space-y-6 text-muted-foreground leading-relaxed mt-6">
        <section><h2 className="text-foreground text-xl mb-2">Listing Directory Disclaimer</h2><p>Spellbound is a listing directory only. We do not provide, arrange, or guarantee the services of any magician listed on this platform. All bookings are made directly between the client and the performer.</p></section>
        <section><h2 className="text-foreground text-xl mb-2">Performer Listings</h2><p>Performers are responsible for the accuracy of their own profile content. Spellbound reserves the right to remove listings that violate our guidelines.</p></section>
        <section><h2 className="text-foreground text-xl mb-2">Liability</h2><p>Spellbound accepts no liability for any dispute, cancellation, or issue arising from a booking made via a profile listed on this platform.</p></section>
        <p className="text-xs">This is a placeholder. Have your terms reviewed by a legal professional before launch.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Terms;
