import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Briefcase, MapPin, Phone } from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Registration Successful",
        description: "Welcome to SkillBridge! Let's set up your profile.",
      });
      setLocation("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4 py-12 bg-slate-50">
      <Card className="w-full max-w-lg border-0 shadow-xl" data-testid="card-register">
        <div className="bg-blue-600 p-6 rounded-t-xl text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 text-white">
            <UserPlus size={32} />
          </div>
          <CardTitle className="text-3xl font-bold text-white mb-2">Join SkillBridge</CardTitle>
          <CardDescription className="text-blue-100 text-lg">
            Create your free profile to get discovered by customers
          </CardDescription>
        </div>
        
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <UserPlus size={18} className="text-blue-600" /> Full Name
              </Label>
              <Input 
                id="name" 
                placeholder="e.g. Rajesh Kumar" 
                required 
                className="h-12 text-lg px-4 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                data-testid="input-register-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <Phone size={18} className="text-blue-600" /> Phone Number
              </Label>
              <Input 
                id="phone" 
                type="tel" 
                placeholder="10-digit mobile number" 
                required 
                className="h-12 text-lg px-4 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                data-testid="input-register-phone"
              />
              <p className="text-sm text-slate-500">We'll use this to send you booking requests.</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" /> Location (Village/Town)
              </Label>
              <Input 
                id="location" 
                placeholder="e.g. Rampur, Bihar" 
                required 
                className="h-12 text-lg px-4 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                data-testid="input-register-location"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skill" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <Briefcase size={18} className="text-blue-600" /> Main Skill
              </Label>
              <Select required>
                <SelectTrigger className="h-12 text-lg bg-slate-50 border-slate-200 focus:ring-blue-500" data-testid="select-register-skill">
                  <SelectValue placeholder="Select your main profession" />
                </SelectTrigger>
                <SelectContent>
                  {SKILL_CATEGORIES.map((skill) => (
                    <SelectItem key={skill} value={skill.toLowerCase()} className="text-lg py-3">
                      {skill}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white h-14 text-xl font-bold rounded-xl mt-4"
              disabled={isLoading}
              data-testid="btn-register-submit"
            >
              {isLoading ? "Creating Account..." : "Create My Profile"}
            </Button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-lg text-slate-600">
              Already have a profile?{" "}
              <Link href="/login">
                <span className="text-blue-600 font-bold hover:underline cursor-pointer">Login here</span>
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
