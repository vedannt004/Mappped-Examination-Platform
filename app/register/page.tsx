"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { GraduationCap, ArrowRight, Loader2, UserPlus, ShieldCheck, User } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.error || "Failed to register. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-blue-600 p-2.5 rounded-2xl shadow-lg shadow-blue-200">
            <GraduationCap className="text-white" size={32} strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-black text-gray-900 tracking-tighter">Examination</span>
        </div>

        <Card className="border-none shadow-2xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden bg-white/80 backdrop-blur-xl">
          <CardHeader className="pt-10 pb-6 text-center">
            <CardTitle className="text-3xl font-black text-gray-900 tracking-tight">Create Account</CardTitle>
            <CardDescription className="text-gray-500 font-medium">Join the next generation of learning</CardDescription>
          </CardHeader>
          
          <CardContent className="px-8 flex flex-col gap-6">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-2xl text-sm font-bold text-center animate-in fade-in slide-in-from-top-2">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-600/10 focus:border-blue-600 transition-all font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">I am a...</Label>
                <div className="grid grid-cols-2 gap-4">
                   <button
                     type="button"
                     onClick={() => setRole("student")}
                     className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                       role === 'student' 
                       ? 'border-blue-600 bg-blue-50/50 text-blue-600 shadow-lg shadow-blue-600/5' 
                       : 'border-gray-50 bg-gray-50/50 text-gray-400 grayscale hover:grayscale-0'
                     }`}
                   >
                     <User size={24} strokeWidth={2.5} />
                     <span className="text-xs font-black uppercase tracking-widest">Student</span>
                   </button>
                   <button
                     type="button"
                     onClick={() => setRole("admin")}
                     className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                       role === 'admin' 
                       ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600 shadow-lg shadow-indigo-600/5' 
                       : 'border-gray-50 bg-gray-50/50 text-gray-400 grayscale hover:grayscale-0'
                     }`}
                   >
                     <ShieldCheck size={24} strokeWidth={2.5} />
                     <span className="text-xs font-black uppercase tracking-widest">Teacher</span>
                   </button>
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm shadow-xl shadow-blue-100 group transition-all"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin mr-2" size={20} />
                ) : (
                  <>
                    Create My Account
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </>
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="pb-10 pt-6 flex flex-col gap-6 items-center">
            <p className="text-gray-500 font-medium text-sm">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 font-black hover:underline underline-offset-4">Sign In</Link>
            </p>
          </CardFooter>
        </Card>

        <p className="mt-8 text-center text-gray-400 text-xs font-medium">
          By registering, you agree to our <Link href="#" className="underline hover:text-gray-600">Terms of Service</Link> and <Link href="#" className="underline hover:text-gray-600">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
