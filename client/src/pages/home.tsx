import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Search, ArrowRight, ShieldCheck, ThumbsUp, Users } from "lucide-react";
import { DUMMY_USERS } from "@/lib/mockData";
import { useState } from "react";
import tailorImg from "@/assets/images/tailor.jpg";
import carpenterImg from "@/assets/images/carpenter.jpg";
import electricianImg from "@/assets/images/electrician.jpg";
import mechanicImg from "@/assets/images/mechanic.jpg";

// Helper to get local image based on photo string
const getLocalImage = (photoStr: string) => {
  if (photoStr.includes('tailor')) return tailorImg;
  if (photoStr.includes('carpenter')) return carpenterImg;
  if (photoStr.includes('electrician')) return electricianImg;
  if (photoStr.includes('mechanic')) return mechanicImg;
  return `https://ui-avatars.com/api/?name=${photoStr}&background=0D8ABC&color=fff&size=150`;
};

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      setLocation('/search');
    }
  };

  const featuredWorkers = DUMMY_USERS.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white pt-12 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-6 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            A platform for real skills, not paper certificates
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Find <span className="text-blue-600">Skilled Workers</span> In Your Area
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Connecting hardworking professionals like tailors, carpenters, and mechanics to people who need them.
          </p>
          
          <form onSubmit={handleSearch} className="bg-white p-2 md:p-3 rounded-2xl shadow-lg border border-slate-200 flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto" data-testid="search-form">
            <div className="flex-1 flex items-center bg-slate-50 rounded-xl px-4 py-2 sm:py-0 border border-slate-100">
              <Search className="text-slate-400 mr-2" size={24} />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What service do you need? (e.g. Tailor, Plumber)" 
                className="border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0 px-0 h-14 shadow-none"
                data-testid="input-search-home"
              />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white h-14 sm:h-auto rounded-xl px-8 text-lg font-medium w-full sm:w-auto" data-testid="btn-search-submit">
              Search Workers
            </Button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="text-slate-500 font-medium">Popular:</span>
            {["Tailor", "Carpenter", "Electrician", "Mechanic"].map((skill) => (
              <span 
                key={skill} 
                onClick={() => setLocation(`/search?category=${skill}`)}
                className="bg-white border border-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works / Value Props */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Create Free Profile</h3>
              <p className="text-slate-600 text-lg">Workers create simple profiles based on what they can do, not where they studied.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Show Proof of Work</h3>
              <p className="text-slate-600 text-lg">Upload photos of finished clothes, furniture, or repairs to prove skills visually.</p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <ThumbsUp size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">Build Trust</h3>
              <p className="text-slate-600 text-lg">Customers leave simple star ratings and reviews helping good workers get more jobs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby/Featured Workers */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Nearby Skilled Workers</h2>
              <p className="text-lg text-slate-600">Discover trusted professionals in your area</p>
            </div>
            <Link href="/search">
              <Button variant="ghost" className="hidden sm:flex text-blue-600 hover:text-blue-700 hover:bg-blue-50 text-lg font-medium gap-2">
                See all workers <ArrowRight size={20} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredWorkers.map((worker) => (
              <Link href={`/profile/${worker.id}`} key={worker.id}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 group h-full flex flex-col" data-testid={`card-worker-${worker.id}`}>
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img 
                      src={worker.photo ? getLocalImage(worker.photo) : getLocalImage(worker.name)} 
                      alt={worker.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-bold flex items-center gap-1 shadow-sm text-slate-800">
                      <Star size={16} className="fill-yellow-400 text-yellow-500" />
                      {worker.rating}
                    </div>
                  </div>
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full mb-3 w-fit">
                      {worker.skill}
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{worker.name}</h3>
                    <div className="flex items-center text-slate-500 text-sm mb-4">
                      <MapPin size={16} className="mr-1" />
                      {worker.location}
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-medium text-slate-600">
                      <span>{worker.experience} years exp.</span>
                      <span className="text-blue-600 flex items-center gap-1">View Profile <ArrowRight size={16} /></span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 sm:hidden flex justify-center">
            <Link href="/search">
              <Button variant="outline" className="w-full border-blue-200 text-blue-600 text-lg py-6 h-auto">
                See all workers
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600 text-white text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Are you a skilled worker?</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 leading-relaxed">
            Join SkillBridge for free today. Create your profile, upload photos of your work, and let customers find you online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button className="bg-white text-blue-600 hover:bg-slate-50 hover:text-blue-700 text-xl font-bold px-10 py-6 h-auto w-full sm:w-auto shadow-lg" data-testid="btn-cta-register">
                Register as Worker
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
