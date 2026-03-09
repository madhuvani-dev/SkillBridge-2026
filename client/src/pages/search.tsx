import { useState } from "react";
import { Link, useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Search as SearchIcon, Filter, ArrowRight } from "lucide-react";
import { DUMMY_USERS, SKILL_CATEGORIES } from "@/lib/mockData";
import tailorImg from "@/assets/images/tailor.jpg";
import carpenterImg from "@/assets/images/carpenter.jpg";
import electricianImg from "@/assets/images/electrician.jpg";
import mechanicImg from "@/assets/images/mechanic.jpg";

const getLocalImage = (photoStr: string, name: string) => {
  if (photoStr.includes('tailor')) return tailorImg;
  if (photoStr.includes('carpenter')) return carpenterImg;
  if (photoStr.includes('electrician')) return electricianImg;
  if (photoStr.includes('mechanic')) return mechanicImg;
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff&size=150`;
};

export default function Search() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);

  // Filter logic
  const filteredWorkers = DUMMY_USERS.filter(worker => {
    const matchesCategory = activeCategory === "All" || worker.skill.toLowerCase() === activeCategory.toLowerCase();
    const searchLower = searchQuery.toLowerCase();
    const matchesQuery = !searchQuery || 
                         worker.name.toLowerCase().includes(searchLower) || 
                         worker.skill.toLowerCase().includes(searchLower) ||
                         worker.location.toLowerCase().includes(searchLower);
    
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Search Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-16 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, skill, or location..." 
                className="pl-12 h-14 text-lg bg-slate-50 border-slate-200 focus-visible:ring-blue-500 rounded-xl"
                data-testid="input-search-page"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar no-scrollbar">
              <Button 
                variant={activeCategory === "All" ? "default" : "outline"}
                className={`h-14 px-6 text-base whitespace-nowrap rounded-xl ${activeCategory === "All" ? "bg-slate-800 text-white" : "bg-white text-slate-700"}`}
                onClick={() => setActiveCategory("All")}
              >
                All Skills
              </Button>
              {SKILL_CATEGORIES.slice(0, 5).map(cat => (
                <Button 
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  className={`h-14 px-6 text-base whitespace-nowrap rounded-xl ${activeCategory === cat ? "bg-blue-600 text-white" : "bg-white text-slate-700"}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800">
            {filteredWorkers.length} {filteredWorkers.length === 1 ? 'Worker' : 'Workers'} Found
          </h2>
          <Button variant="outline" className="flex items-center gap-2 text-slate-600">
            <Filter size={18} /> Sort
          </Button>
        </div>

        {filteredWorkers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredWorkers.map((worker) => (
              <Link href={`/profile/${worker.id}`} key={worker.id}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-200 group h-full flex flex-col bg-white" data-testid={`search-card-${worker.id}`}>
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img 
                      src={getLocalImage(worker.photo, worker.name)} 
                      alt={worker.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                      <div className="text-white font-bold text-xl">{worker.name}</div>
                      <div className="text-white/90 text-sm font-medium">{worker.skill}</div>
                    </div>
                  </div>
                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center text-slate-600 font-medium">
                        <MapPin size={18} className="mr-1 text-slate-400" />
                        {worker.location}
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-50 text-yellow-800 px-2 py-1 rounded text-sm font-bold">
                        <Star size={14} className="fill-yellow-400 text-yellow-500" />
                        {worker.rating}
                      </div>
                    </div>
                    
                    <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                      {worker.description}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 w-full">
                      <Button variant="ghost" className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-bold flex justify-between items-center group-hover:bg-blue-50">
                        View Profile <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center max-w-2xl mx-auto mt-12 shadow-sm">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchIcon size={40} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">No workers found</h3>
            <p className="text-lg text-slate-600 mb-8">Try changing your search terms or selecting a different category.</p>
            <Button onClick={() => {setSearchQuery(""); setActiveCategory("All");}} className="bg-blue-600 text-white text-lg px-8 py-6 h-auto">
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
