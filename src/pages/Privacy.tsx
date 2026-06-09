import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

const Privacy = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Privacy" }]} />
      <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: June 2026</p>
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <section><h2 className="text-foreground text-xl mb-2">Data Collected</h2><p>Name and email address submitted through enquiry forms and the profile submission form.</p></section>
        <section><h2 className="text-foreground text-xl mb-2">How It's Used</h2><p>To pass enquiries to the relevant performer and to review profile submissions. Not shared with third parties. Not used for marketing without consent.</p></section>
        <section><h2 className="text-foreground text-xl mb-2">Cookies</h2><p>Basic analytics cookies (Google Analytics or equivalent). Optional. Can be declined.</p></section>
        <section><h2 className="text-foreground text-xl mb-2">GDPR</h2><p>Users in the UK and EU can request deletion of their data at any time by emailing hello@spellbound.com.</p></section>
        <p className="text-xs">This is a placeholder. Have your privacy policy reviewed by a legal professional before launch.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Privacy;
