import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { toast } from "sonner";

const Contact = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
        <h1 className="text-4xl md:text-5xl tracking-tight mb-4">Get in Touch</h1>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Have a question about a listing? Need help finding the right magician for your event? Or are you a performer with a query about your profile? We're here to help.
        </p>
        <p className="text-sm text-muted-foreground mb-8">📧 hello@spellbound.com</p>

        <div className="rounded-[1.5rem] bg-card border border-border p-6 md:p-8">
          {sent ? (
            <p className="text-center py-8">✨ Message sent. We'll respond within 1–2 business days.</p>
          ) : (
            <form onSubmit={(e)=>{e.preventDefault();setSent(true);toast.success("Message sent");}} className="space-y-3">
              <input required placeholder="Name" className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input required type="email" placeholder="Email" className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <select className="w-full px-4 py-3 rounded-full border border-input bg-background text-sm">
                <option>General Enquiry</option><option>Listing Question</option><option>Report an Issue</option><option>Press</option>
              </select>
              <textarea required rows={5} placeholder="Your message…" className="w-full px-4 py-3 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <button type="submit" className="w-full px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">Send Message →</button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
