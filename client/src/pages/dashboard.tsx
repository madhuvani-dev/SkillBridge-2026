import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Image as ImageIcon, MessageSquare, Save, LogOut, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import tailorImg from "@/assets/images/tailor.jpg";

export default function Dashboard() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isSaving, setIsSaving] = useState(false);

  // Mock current user data with localStorage persistence
  const [profile, setProfile] = useState({
    name: "Rajesh Kumar",
    phone: "9876543210",
    location: "Village Rampur, Bihar",
    skill: "Tailor",
    experience: "15",
    description: "I have been stitching clothes for women and men for 15 years. Specialized in wedding suits and traditional wear."
  });

  // Load profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("skillbridge_profile");
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error("Failed to load profile from localStorage");
      }
    }
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Save to localStorage
    localStorage.setItem("skillbridge_profile", JSON.stringify(profile));
    
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Profile Updated",
        description: "Your details have been successfully saved.",
      });
    }, 800);
  };

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
    setLocation("/");
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-800 pt-10 pb-24 border-b-4 border-blue-500">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6">
            <div className="flex items-center gap-6 text-white w-full md:w-auto">
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-slate-600 overflow-hidden bg-slate-200">
                  <img src={tailorImg} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <button className="absolute bottom-0 right-0 bg-blue-500 p-2 rounded-full text-white border-2 border-slate-800 hover:bg-blue-600 transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">My Dashboard</h1>
                <p className="text-slate-300 text-lg">Welcome back, {profile.name}</p>
              </div>
            </div>
            
            <Button onClick={handleLogout} variant="outline" className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 flex items-center gap-2 w-full md:w-auto">
              <LogOut size={18} /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl -mt-16 relative z-10">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white shadow-md p-1 h-16 rounded-xl mb-8">
            <TabsTrigger value="profile" className="text-lg font-medium data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg" data-testid="tab-profile">
              <User className="mr-2" size={20} /> <span className="hidden sm:inline">Edit Profile</span><span className="sm:hidden">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="gallery" className="text-lg font-medium data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg" data-testid="tab-gallery">
              <ImageIcon className="mr-2" size={20} /> <span className="hidden sm:inline">My Work Photos</span><span className="sm:hidden">Photos</span>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="text-lg font-medium data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 rounded-lg" data-testid="tab-reviews">
              <MessageSquare className="mr-2" size={20} /> <span className="hidden sm:inline">Customer Reviews</span><span className="sm:hidden">Reviews</span>
            </TabsTrigger>
          </TabsList>
          
          {/* Edit Profile Tab */}
          <TabsContent value="profile">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <div className="bg-blue-50 p-6 border-b border-blue-100">
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <User className="text-blue-600" /> Personal Details
                </CardTitle>
              </div>
              <CardContent className="p-8">
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-base text-slate-700">Full Name</Label>
                      <Input 
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="h-12 text-lg bg-slate-50" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-base text-slate-700">Phone Number (Can't change)</Label>
                      <Input 
                        value={profile.phone}
                        disabled
                        className="h-12 text-lg bg-slate-100 text-slate-500" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-base text-slate-700">Location</Label>
                      <Input 
                        value={profile.location}
                        onChange={(e) => setProfile({...profile, location: e.target.value})}
                        className="h-12 text-lg bg-slate-50" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-base text-slate-700">Years of Experience</Label>
                      <Input 
                        type="number"
                        value={profile.experience}
                        onChange={(e) => setProfile({...profile, experience: e.target.value})}
                        className="h-12 text-lg bg-slate-50" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-base text-slate-700">About My Work (Description)</Label>
                    <Textarea 
                      value={profile.description}
                      onChange={(e) => setProfile({...profile, description: e.target.value})}
                      rows={5}
                      className="text-lg bg-slate-50 p-4 resize-none"
                      placeholder="Describe what kind of work you do, your specialty..."
                    />
                    <p className="text-sm text-slate-500">Customers will read this to understand your skills.</p>
                  </div>

                  <Button 
                    type="submit" 
                    className="bg-green-600 hover:bg-green-700 text-white h-14 px-8 text-lg font-bold rounded-xl flex items-center gap-2 mt-4"
                    disabled={isSaving}
                    data-testid="btn-save-profile"
                  >
                    {isSaving ? "Saving..." : <><Save size={20} /> Save Changes</>}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Work Gallery Tab */}
          <TabsContent value="gallery">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <div className="bg-blue-50 p-6 border-b border-blue-100 flex justify-between items-center flex-wrap gap-4">
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <ImageIcon className="text-blue-600" /> Work Photos
                </CardTitle>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2">
                  <Camera size={18} /> Upload New Photo
                </Button>
              </div>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {/* Dummy Gallery Items */}
                  <div className="relative group rounded-xl overflow-hidden border-2 border-slate-200 aspect-[4/3] bg-slate-100">
                    <img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=500&q=60" alt="Work 1" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button variant="destructive" size="sm">Delete</Button>
                    </div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden border-2 border-slate-200 aspect-[4/3] bg-slate-100">
                    <img src="https://images.unsplash.com/photo-1605280263929-1c429624ee4d?auto=format&fit=crop&w=500&q=60" alt="Work 2" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button variant="destructive" size="sm">Delete</Button>
                    </div>
                  </div>
                  
                  {/* Empty State Upload Button */}
                  <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center aspect-[4/3] cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-colors text-slate-500 hover:text-blue-600">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                      <Camera size={28} />
                    </div>
                    <span className="font-medium text-lg">Add Photo</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Reviews Tab */}
          <TabsContent value="reviews">
             <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <div className="bg-blue-50 p-6 border-b border-blue-100">
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <MessageSquare className="text-blue-600" /> What Customers Say
                </CardTitle>
              </div>
              <CardContent className="p-8">
                <div className="flex items-center gap-6 mb-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-6xl font-black text-slate-800">4.8</div>
                  <div>
                    <div className="text-yellow-400 text-2xl mb-1">★★★★★</div>
                    <div className="text-slate-600 text-lg">Overall Rating from 24 customers</div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  {/* Review Items */}
                  <div className="border border-slate-100 p-6 rounded-xl shadow-sm bg-white">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-bold text-lg text-slate-800">Rahul Sharma</div>
                        <div className="text-sm text-slate-500">2 weeks ago</div>
                      </div>
                      <div className="text-yellow-400 text-xl tracking-widest">★★★★★</div>
                    </div>
                    <p className="text-slate-700 text-lg italic">"Very honest and hard working. Stitched my suit perfectly on time."</p>
                  </div>
                  
                  <div className="border border-slate-100 p-6 rounded-xl shadow-sm bg-white">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="font-bold text-lg text-slate-800">Priya Singh</div>
                        <div className="text-sm text-slate-500">1 month ago</div>
                      </div>
                      <div className="text-yellow-400 text-xl tracking-widest">★★★★<span className="text-slate-200">★</span></div>
                    </div>
                    <p className="text-slate-700 text-lg italic">"Good finishing but took one extra day. Overall very good work."</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
