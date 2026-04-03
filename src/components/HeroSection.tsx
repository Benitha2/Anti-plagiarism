import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, FileSearch, CheckCircle } from "lucide-react";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    {/* Background decoration */}
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
    </div>

    <div className="container py-20 md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
          <Shield className="h-4 w-4" />
          Trusted by 500+ Institutions
        </div>

        <h1 className="mb-6 font-heading text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl">
          Protect Academic{" "}
          <span className="gradient-text">Integrity</span>{" "}
          with Confidence
        </h1>

        <p className="mb-8 text-lg text-muted-foreground md:text-xl">
          Advanced plagiarism detection powered by N-gram analysis and cosine similarity.
          Upload documents, get instant results with highlighted matches.
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link to="/register">
            <Button size="lg" className="gap-2 px-8 text-base">
              Start Checking Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <a href="#how-it-works">
            <Button variant="outline" size="lg" className="px-8 text-base">
              See How It Works
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8">
          {[
            { value: "99.2%", label: "Accuracy Rate" },
            { value: "< 30s", label: "Average Scan Time" },
            { value: "10M+", label: "Documents Scanned" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl font-bold text-primary">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
