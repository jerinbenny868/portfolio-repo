import React from "react";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background text-muted-foreground border-t border-border py-6 mt-20">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()} Jerin Benny. All rights reserved.
        </p>

        {/* Right: Scroll to top */}
        <button
          onClick={scrollToTop}
          className="text-primary hover:text-foreground transition"
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
