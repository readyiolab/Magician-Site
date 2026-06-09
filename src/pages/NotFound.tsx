import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => (
  <div className="min-h-screen bg-background flex flex-col">
    <Header />
    <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
      <div className="text-6xl mb-6">🎩</div>
      <h1 className="text-4xl md:text-5xl tracking-tight mb-4">This Page Has Vanished</h1>
      <p className="text-muted-foreground text-lg mb-8">
        Even the best magicians can't always find what they're looking for. Let us help.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/magicians" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium">Browse All Magicians</Link>
        <Link to="/categories" className="px-6 py-3 rounded-full border border-border hover:bg-muted font-medium">Browse by Category</Link>
        <Link to="/events" className="px-6 py-3 rounded-full border border-border hover:bg-muted font-medium">Browse by Event</Link>
        <Link to="/" className="px-6 py-3 rounded-full border border-border hover:bg-muted font-medium">Homepage</Link>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
