import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, User, Briefcase, Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mock logged in state
  const isLoggedIn = location.includes("dashboard") || location.includes("profile");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-blue-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer" data-testid="logo-link">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Briefcase size={24} />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">Skill<span className="text-blue-600">Bridge</span></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/">
              <span className={`text-lg font-medium cursor-pointer ${location === '/' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`} data-testid="nav-home">Home</span>
            </Link>
            <Link href="/search">
              <span className={`text-lg font-medium cursor-pointer ${location === '/search' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`} data-testid="nav-search">Find Workers</span>
            </Link>
            
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            
            {!isLoggedIn ? (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="text-lg font-medium text-slate-600" data-testid="nav-login">Login</Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium px-6 py-2 h-auto" data-testid="nav-register">Join Now</Button>
                </Link>
              </>
            ) : (
              <Link href="/dashboard">
                <Button className="bg-green-600 hover:bg-green-700 text-white text-lg font-medium px-4 py-2 h-auto flex items-center gap-2" data-testid="nav-dashboard">
                  <User size={20} />
                  My Dashboard
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center gap-4">
            <Link href="/search">
              <div className="p-2 text-slate-600 bg-slate-100 rounded-full cursor-pointer" data-testid="mobile-search-btn">
                <SearchIcon size={24} />
              </div>
            </Link>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="border-0 bg-slate-100" data-testid="mobile-menu-btn">
                  <Menu size={28} className="text-slate-700" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px] p-6">
                <div className="flex flex-col gap-6 mt-8">
                  <Link href="/">
                    <div onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-slate-800 py-2 border-b border-slate-100 flex items-center gap-3">
                      Home
                    </div>
                  </Link>
                  <Link href="/search">
                    <div onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-medium text-slate-800 py-2 border-b border-slate-100 flex items-center gap-3">
                      Find Workers
                    </div>
                  </Link>
                  
                  <div className="mt-4 flex flex-col gap-4">
                    {!isLoggedIn ? (
                      <>
                        <Link href="/login">
                          <Button onClick={() => setIsMobileMenuOpen(false)} variant="outline" className="w-full text-xl py-6 h-auto border-blue-200 text-blue-700">Login</Button>
                        </Link>
                        <Link href="/register">
                          <Button onClick={() => setIsMobileMenuOpen(false)} className="w-full text-xl py-6 h-auto bg-blue-600 text-white">Join SkillBridge</Button>
                        </Link>
                      </>
                    ) : (
                      <Link href="/dashboard">
                        <Button onClick={() => setIsMobileMenuOpen(false)} className="w-full text-xl py-6 h-auto bg-green-600 text-white">My Dashboard</Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
      
      <footer className="bg-slate-800 text-slate-300 py-8 border-t-4 border-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Briefcase size={24} className="text-blue-400" />
            <span className="text-2xl font-bold text-white tracking-tight">Skill<span className="text-blue-400">Bridge</span></span>
          </div>
          <p className="text-lg mb-6 max-w-md mx-auto">Connecting skilled workers without certificates to people who need their services.</p>
          <div className="flex justify-center gap-6 text-sm text-slate-400">
            <span>© 2026 SkillBridge Prototype</span>
            <span className="cursor-pointer hover:text-white">Help</span>
            <span className="cursor-pointer hover:text-white">Contact Us</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
