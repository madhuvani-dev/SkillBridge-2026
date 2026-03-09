import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Phone, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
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
        title: "Login Successful",
        description: "Welcome back to your dashboard.",
      });
      setLocation("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4 py-12 bg-slate-50">
      <Card className="w-full max-w-md border-0 shadow-xl" data-testid="card-login">
        <div className="bg-slate-800 p-6 rounded-t-xl text-center border-b-4 border-blue-500">
          <div className="mx-auto w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4 text-blue-400">
            <Lock size={32} />
          </div>
          <CardTitle className="text-3xl font-bold text-white mb-2">Welcome Back</CardTitle>
          <CardDescription className="text-slate-300 text-lg">
            Login to update your profile and photos
          </CardDescription>
        </div>
        
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <Phone size={18} className="text-slate-500" /> Phone Number
              </Label>
              <Input 
                id="phone" 
                type="tel" 
                placeholder="Enter your registered number" 
                required 
                className="h-14 text-lg px-4 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                data-testid="input-login-phone"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-base font-medium text-slate-700 flex items-center gap-2">
                <Lock size={18} className="text-slate-500" /> Password or OTP
              </Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Enter password" 
                required 
                defaultValue="password123"
                className="h-14 text-lg px-4 bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                data-testid="input-login-password"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-slate-800 hover:bg-slate-900 text-white h-14 text-xl font-bold rounded-xl mt-4"
              disabled={isLoading}
              data-testid="btn-login-submit"
            >
              {isLoading ? "Logging in..." : "Login to Dashboard"}
            </Button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-lg text-slate-600">
              Don't have a profile yet?{" "}
              <Link href="/register">
                <span className="text-blue-600 font-bold hover:underline cursor-pointer">Register Free</span>
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
