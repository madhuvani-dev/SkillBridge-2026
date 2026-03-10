import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Star, Phone, CheckCircle2, MessageSquare, Briefcase, Calendar, Send } from "lucide-react";
import { DUMMY_USERS } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";
import tailorImg from "@/assets/images/tailor.jpg";
import carpenterImg from "@/assets/images/carpenter.jpg";
import electricianImg from "@/assets/images/electrician.jpg";
import mechanicImg from "@/assets/images/mechanic.jpg";

const getLocalImage = (photoStr: string, name: string) => {
  if (photoStr?.includes('tailor')) return tailorImg;
  if (photoStr?.includes('carpenter')) return carpenterImg;
  if (photoStr?.includes('electrician')) return electricianImg;
  if (photoStr?.includes('mechanic')) return mechanicImg;
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff&size=200`;
};

export default function Profile() {
  const [, params] = useRoute("/profile/:id");
  const { toast } = useToast();
  const workerId = params?.id || "1";
  
  const [worker, setWorker] = useState(DUMMY_USERS.find(w => w.id === workerId) || DUMMY_USERS[0]);
  const [reviews, setReviews] = useState([
    { id: 1, name: "Rahul S.", rating: 5, comment: "Very honest and hard working. Completed the job perfectly." },
    { id: 2, name: "Priya M.", rating: 4, comment: "Good pricing and knew exactly how to fix the problem." }
  ]);
  
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });

  const handleContact = () => {
    toast({ title: "Phone Number", description: `Call ${worker.name} at ${worker.phone}` });
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    
    setReviews([
      { id: Date.now(), ...newReview },
      ...reviews
    ]);
    setNewReview({ name: "", rating: 5, comment: "" });
    toast({ title: "Review Shared", description: "Thank you for your feedback!" });
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="border-b border-slate-100 py-12 bg-slate-50/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <img 
              src={getLocalImage(worker.photo, worker.name)} 
              alt={worker.name} 
              className="w-40 h-40 rounded-2xl object-cover shadow-md border-4 border-white"
            />
            <div className="flex-1 text-center md:text-left">
              <span className="text-blue-600 font-bold uppercase tracking-wider text-xs">{worker.skill}</span>
              <h1 className="text-3xl font-bold text-slate-900 mt-1 flex items-center justify-center md:justify-start gap-2">
                {worker.name} <CheckCircle2 size={20} className="text-green-500" />
              </h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-3 text-slate-600">
                <span className="flex items-center gap-1"><MapPin size={16} /> {worker.location}</span>
                <span className="flex items-center gap-1"><Calendar size={16} /> {worker.experience} yrs exp.</span>
                <span className="flex items-center gap-1 text-orange-600 font-bold"><Star size={16} className="fill-orange-600" /> {worker.rating}</span>
              </div>
              <p className="mt-4 text-slate-600 text-lg leading-relaxed max-w-2xl">{worker.description}</p>
              <Button onClick={handleContact} className="mt-6 bg-blue-600 text-white px-8 py-6 h-auto text-lg rounded-xl shadow-lg">
                Call {worker.name} Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl mt-12 grid md:grid-cols-2 gap-12">
        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">Work Photos</h2>
          <div className="grid grid-cols-2 gap-4">
            {worker.gallery?.map((img, i) => (
              <img key={i} src={img} className="rounded-xl aspect-square object-cover border" alt="Work" />
            )) || <p className="text-slate-400">No photos yet</p>}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">Reviews</h2>
          
          <form onSubmit={submitReview} className="bg-slate-50 p-6 rounded-xl mb-8 space-y-4 border">
            <h3 className="font-bold text-sm text-slate-700 uppercase">Write a review</h3>
            <Input 
              placeholder="Your Name" 
              value={newReview.name} 
              onChange={e => setNewReview({...newReview, name: e.target.value})} 
              className="bg-white"
            />
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Rating:</span>
              <select 
                value={newReview.rating} 
                onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                className="bg-white border rounded px-2 py-1"
              >
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
              </select>
            </div>
            <Textarea 
              placeholder="What do you think of their work?" 
              value={newReview.comment}
              onChange={e => setNewReview({...newReview, comment: e.target.value})}
              className="bg-white"
            />
            <Button type="submit" className="w-full bg-slate-800">Submit Review</Button>
          </form>

          <div className="space-y-6">
            {reviews.map(r => (
              <div key={r.id} className="border-b pb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold">{r.name}</span>
                  <span className="flex items-center text-orange-500 text-sm"><Star size={14} className="fill-orange-500" /> {r.rating}</span>
                </div>
                <p className="text-slate-600 italic">"{r.comment}"</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
