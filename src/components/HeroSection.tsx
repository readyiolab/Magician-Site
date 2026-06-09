import { Sparkles } from "lucide-react";
import SearchBar from "./SearchBar";
import { SparkleBurst, CardFan, StarTwinkle, MoonCrescent, DottedRing, TopHatIcon } from "./Sparkles";
import { stats } from "@/data/spellbound";
import heroMagician from "@/assets/hero-magician.jpg";

const HeroSection = () => (
  <section className="relative rounded-[1.75rem] md:rounded-[2.5rem] overflow-hidden bg-card my-6 md:my-10 animate-fade-in motion-reduce:animate-none">
    {/* Background decorative vectors (pointer-events disabled, GPU-cheap transforms) */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden text-foreground/30" aria-hidden="true">
      <DottedRing className="absolute -top-12 -right-12 w-56 h-56 text-foreground/15 animate-spin-slow motion-reduce:animate-none" />
      <StarTwinkle className="absolute top-10 left-1/2 w-4 h-4 animate-twinkle motion-reduce:animate-none" />
      <StarTwinkle className="absolute top-24 right-1/3 w-3 h-3 animate-twinkle [animation-delay:600ms] motion-reduce:animate-none" />
      <StarTwinkle className="absolute bottom-16 left-12 w-5 h-5 animate-twinkle [animation-delay:1200ms] motion-reduce:animate-none" />
      <MoonCrescent className="absolute bottom-10 right-10 w-10 h-10 text-foreground/25 animate-float-slower motion-reduce:animate-none hidden md:block" />
      <CardFan className="absolute bottom-6 left-6 w-24 h-16 text-foreground/20 animate-float-slow motion-reduce:animate-none hidden lg:block" />
      <TopHatIcon className="absolute top-6 right-12 w-9 h-9 text-foreground/30 animate-float-slow motion-reduce:animate-none hidden md:block" />
    </div>

    <div className="relative grid lg:grid-cols-2 gap-6 lg:gap-12 p-5 sm:p-8 md:p-12 lg:p-16">
      <div className="relative aspect-[4/3] lg:aspect-auto rounded-[1.5rem] md:rounded-[2rem] overflow-hidden animate-scale-in motion-reduce:animate-none min-h-[260px] bg-secondary/30 order-2 lg:order-1">
        <img
          src={heroMagician}
          alt="Illustrated magician in a top hat releasing floating playing cards"
          width={1024}
          height={1024}
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
        <SparkleBurst className="absolute top-4 right-4 w-8 h-8 text-foreground/60 animate-twinkle motion-reduce:animate-none" />
        <SparkleBurst className="absolute bottom-8 left-6 w-5 h-5 text-foreground/50 animate-twinkle [animation-delay:400ms] motion-reduce:animate-none" />
        <StarTwinkle className="absolute top-1/3 left-8 w-4 h-4 text-foreground/40 animate-float-slow motion-reduce:animate-none" />
      </div>

      <div className="flex flex-col justify-center space-y-5 md:space-y-6 lg:space-y-8 order-1 lg:order-2">
        <div className="space-y-3 md:space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted text-xs font-medium animate-slide-down motion-reduce:animate-none w-fit">
            <Sparkles className="w-3 h-3" />
            Trusted by Event Planners Worldwide
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight animate-slide-down motion-reduce:animate-none font-serif">
            Find the Perfect Magician for Your Event
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed max-w-xl animate-slide-up stagger-1 motion-reduce:animate-none">
            Browse {stats.magicians} professional magicians for weddings, corporate events, birthday parties, and more.
            No booking fees. No middlemen.
          </p>
        </div>

        <div className="animate-slide-up stagger-2 motion-reduce:animate-none">
          <SearchBar />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-2 md:pt-4 animate-slide-up stagger-3 motion-reduce:animate-none">
          {[
            { v: stats.magicians, l: "Verified Magicians" },
            { v: stats.events, l: "Event Types" },
            { v: stats.countries, l: "Countries" },
            { v: "0%", l: "Booking Fees" },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-xl sm:text-2xl font-bold font-serif">{s.v}</div>
              <div className="text-[11px] sm:text-xs text-muted-foreground leading-tight">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
