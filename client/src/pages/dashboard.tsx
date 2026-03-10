import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Image as ImageIcon, MessageSquare, Save, LogOut, Camera, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import tailorImg from "@/assets/images/tailor.jpg";

export default function Dashboard() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState({
    name: "Rajesh Kumar",
    location: "Village Rampur, Bihar",
    skill: "Tailor",
    experience: "15",
    description: "I have been stitching clothes for 15 years.",
    photo: tailorImg
  });

  const [gallery, setGallery] = useState<string[]>([
    "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1605280263929-1c429624ee4d?auto=format&fit=crop&w=500&q=60"
  ]);

  useEffect(() => {
    const saved = localStorage.getItem("skillbridge_profile_v2");
    const savedGallery = localStorage.getItem("skillbridge_gallery");
    if (saved) setProfile(JSON.parse(saved));
    if (savedGallery) setGallery(JSON.parse(savedGallery));
  }, []);

  const save = () => {
    localStorage.setItem("skillbridge_profile_v2", JSON.stringify(profile));
    localStorage.setItem("skillbridge_gallery", JSON.stringify(gallery));
    toast({ title: "Saved", description: "Your changes are now live!" });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (isGallery) {
          setGallery([...gallery, base64]);
        } else {
          setProfile({ ...profile, photo: base64 });
        }
        toast({ title: "Photo Ready", description: "Don't forget to click Save!" });
      };
      reader.readAsDataURL(file);
    }
  };

  const deleteFromGallery = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white border-b px-4 py-8">
        <div className="container mx-auto max-w-4xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <img src={profile.photo} className="w-16 h-16 rounded-full object-cover border-2 border-blue-100" />
              <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={16} className="text-white" />
              </div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={e => handlePhotoUpload(e)} />
            </div>
            <div>
              <h1 className="text-xl font-bold">{profile.name}</h1>
              <p className="text-slate-500 text-sm">Member since 2026</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={save} className="bg-blue-600"><Save size={18} className="mr-2" /> Save</Button>
            <Button variant="outline" onClick={() => setLocation("/")}><LogOut size={18} /></Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl mt-8">
        <Tabs defaultValue="profile">
          <TabsList className="bg-white border p-1 rounded-lg mb-6">
            <TabsTrigger value="profile">Profile Details</TabsTrigger>
            <TabsTrigger value="gallery">My Work Photos</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="p-6">
              <div className="grid gap-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input value={profile.location} onChange={e => setProfile({...profile, location: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>About Your Work</Label>
                  <Textarea rows={4} value={profile.description} onChange={e => setProfile({...profile, description: e.target.value})} />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="gallery">
            <Card className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {gallery.map((img, i) => (
                  <div key={i} className="relative group rounded-lg overflow-hidden border">
                    <img src={img} className="aspect-square object-cover" />
                    <button onClick={() => deleteFromGallery(i)} className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <div 
                  onClick={() => galleryInputRef.current?.click()}
                  className="aspect-square border-2 border-dashed rounded-lg flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer"
                >
                  <Plus size={32} />
                  <span className="text-sm mt-2">Add Photo</span>
                  <input type="file" ref={galleryInputRef} className="hidden" accept="image/*" onChange={e => handlePhotoUpload(e, true)} />
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
