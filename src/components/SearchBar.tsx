import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { events, categories } from "@/data/spellbound";

const SearchBar = () => {
  const [event, setEvent] = useState("");
  const [cat, setCat] = useState("");
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (event) navigate(`/events/${event}`);
    else if (cat) navigate(`/categories/${cat}`);
    else navigate("/magicians");
  };

  return (
    <form
      onSubmit={submit}
      className="flex flex-col md:flex-row items-stretch gap-2 p-2 rounded-[2rem] md:rounded-full bg-background border border-border shadow-lg"
    >
      <select
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        className="flex-1 px-5 py-3 rounded-full bg-transparent text-sm focus:outline-none cursor-pointer"
      >
        <option value="">What's the occasion?</option>
        {events.slice(0, 14).map((e) => (
          <option key={e.slug} value={e.slug}>{e.name}</option>
        ))}
      </select>
      <div className="hidden md:block w-px bg-border my-2" />
      <select
        value={cat}
        onChange={(e) => setCat(e.target.value)}
        className="flex-1 px-5 py-3 rounded-full bg-transparent text-sm focus:outline-none cursor-pointer"
      >
        <option value="">Any category</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:scale-[1.02] transition-all"
      >
        <Search className="w-4 h-4" /> Find Magicians
      </button>
    </form>
  );
};

export default SearchBar;
