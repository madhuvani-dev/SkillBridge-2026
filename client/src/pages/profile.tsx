import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Phone, CheckCircle2, MessageSquare, Briefcase, Calendar } from "lucide-react";
import { DUMMY_USERS } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import tailorImg from "@/assets/images/tailor.jpg";
import carpenterImg from "@/assets/images/carpenter.jpg";
import electricianImg from "@/assets/images/electrician.jpg";
import mechanicImg from "@/assets/images/mechanic.jpg";

const getLocalImage = (photoStr: string, name: string) => {
  if (photoStr.includes('tailor')) return tailorImg;
  if (photoStr.includes('carpenter')) return carpenterImg;
  if (photoStr.includes('electrician')) return electricianImg;
  if (photoStr.includes('mechanic')) return mechanicImg;
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=0D8ABC&color=fff&size=200`;
};

export default function Profile() {
  const [, params] = useRoute("/profile/:id");
  const { toast } = useToast();
  
  const workerId = params?.id || "1";
  const worker = DUMMY_USERS.find(w => w.id === workerId) || DUMMY_USERS[0];

  const handleContact = () => {
    toast({
      title: "Contact Info Revealed",
      description: `You can call ${worker.name} at ${worker.phone}`,
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Profile Header */}
      <div className="bg-white border-b border-slate-200 pt-10 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden border-4 border-white shadow-xl flex-shrink-0 bg-slate-100">
              <img 
                src={getLocalImage(worker.photo, worker.name)} 
                alt={worker.name} 
                className="w-full h-full object-cover"
                data-testid="img-profile-avatar"
              />
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="inline-flex bg-blue-100 text-blue-800 text-sm font-bold px-4 py-1.5 rounded-full">
                {worker.skill}
              </div>
              
              <h1 className="text-4xl font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
                {worker.name}
                <CheckCircle2 className="text-green-500 w-6 h-6" />
              </h1>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-600 text-lg">
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg">
                  <MapPin size={18} className="text-slate-400" />
                  {worker.location}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg">
                  <Calendar size={18} className="text-slate-400" />
                  {worker.experience} Years Experience
                </div>
                <div className="flex items-center gap-1.5 bg-yellow-50 text-yellow-800 px-3 py-1 rounded-lg font-bold">
                  <Star size={18} className="fill-yellow-400 text-yellow-500" />
                  {worker.rating} ({worker.reviews} reviews)
                </div>
              </div>
              
              <p className="text-xl text-slate-700 leading-relaxed max-w-2xl mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                "{worker.description}"
              </p>
              
              <div className="pt-4">
                <Button 
                  onClick={handleContact} 
                  className="bg-green-600 hover:bg-green-700 text-white text-xl font-bold px-10 py-7 h-auto rounded-2xl w-full md:w-auto shadow-lg shadow-green-200 flex items-center gap-3"
                  data-testid="btn-contact-worker"
                >
                  <Phone size={24} />
                  Call {worker.name} Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Gallery */}
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-200 pb-3 flex items-center gap-2">
              <Briefcase className="text-blue-600" /> Proof of Work Photos
            </h2>
            
            {worker.gallery && worker.gallery.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {worker.gallery.map((img, i) => (
                  <div key={i} className="rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3] bg-slate-100">
                    <img src={img} alt={`Work by ${worker.name}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-8 rounded-xl border border-slate-200 border-dashed text-center text-slate-500 flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Briefcase className="text-slate-400 w-8 h-8" />
                </div>
                <p className="text-lg">No work photos uploaded yet.</p>
                <p className="text-sm">This worker relies on their community reputation.</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Reviews */}
        <div>
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 sticky top-24">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <MessageSquare className="text-blue-600" /> Reviews
            </h2>
            
            <div className="mb-6 flex items-center gap-4">
              <div className="text-5xl font-black text-slate-800">{worker.rating}</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-5 h-5 ${s <= Math.round(worker.rating) ? "fill-yellow-400 text-yellow-400" : "fill-slate-100 text-slate-200"}`} />
                  ))}
                </div>
                <div className="text-slate-500 text-sm font-medium">Based on {worker.reviews} reviews</div>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Sample Reviews */}
              <div className="border-b border-slate-100 pb-4">
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-slate-700 italic mb-2">"Very honest and hard working. Completed the job perfectly."</p>
                <div className="text-sm font-bold text-slate-900">- Rahul S.</div>
              </div>
              
              <div className="pb-2">
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className={s <= 4 ? "fill-yellow-400 text-yellow-400" : "fill-slate-100 text-slate-200"} />)}
                </div>
                <p className="text-slate-700 italic mb-2">"Good pricing and knew exactly how to fix the problem without much explaining."</p>
                <div className="text-sm font-bold text-slate-900">- Priya M.</div>
              </div>
            </div>
            
            <Button variant="outline" className="w-full mt-6 border-slate-300 text-slate-700 text-base py-5">
              Write a Review
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}
