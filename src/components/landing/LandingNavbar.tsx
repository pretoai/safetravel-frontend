
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-full bg-primary p-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-white"
              >
                <path d="M22 4.2c0-1.2-.972-2.2-2.174-2.2C18.926 2 18 2.978 18 4.2s.934 2.2 1.826 2.2c1.202 0 2.174-1 2.174-2.2z"/>
                <path d="M2.5 5.5a2 2 0 1 0 3.902-.6 12.054 12.054 0 0 1 17.963 10.22A2 2 0 1 0 22.5 14.9 12.017 12.017 0 0 1 17 22.242a2 2 0 0 0-1.242-1.28 12.022 12.022 0 0 1-8.139-2.618M8.12 13.088a2 2 0 0 0 2.828 2.831"/>
              </svg>
            </div>
            <span className="font-bold text-xl text-primary">Preto.ai</span>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-sm font-medium transition-colors hover:text-primary">
            Home
          </Link>
          <Link to="/about" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            About
          </Link>
          <Link to="/features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Features
          </Link>
          <Link to="/contact" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>
        
        <div className="flex items-center gap-2">
          <Link to="/auth?tab=login">
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              Log in
            </Button>
          </Link>
          <Link to="/auth?tab=signup">
            <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
              Sign up
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
