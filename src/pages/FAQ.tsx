import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import FAQAccordion from "@/components/FAQAccordion";
import { faqs } from "@/data/spellbound";

const FAQ = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "FAQ" }]} />
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Everything you need to know about finding and booking a professional magician through Spellbound. Can't find your answer? Contact us and we'll help.
        </p>
      </div>
      <div className="space-y-10">
        {faqs.map((g) => (
          <section key={g.group}>
            <h2 className="text-2xl tracking-tight mb-4">{g.group}</h2>
            <FAQAccordion items={g.items} />
          </section>
        ))}
      </div>
    </main>
    <Footer />
  </div>
);

export default FAQ;
