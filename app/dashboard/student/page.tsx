"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, LogOut, ArrowRight, User } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function StudentDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session?.user?.role !== "student" && status === "authenticated") router.push("/dashboard/admin");
    fetchClassrooms();
  }, [status, session]);

  const fetchClassrooms = async () => {
    const res = await fetch("/api/classrooms");
    const data = await res.json();
    if (res.ok) setClassrooms(data);
  };

  const joinClassroom = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/classrooms/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: joinCode }),
    });
    const data = await res.json();
    if (res.ok) {
      setShowJoinModal(false);
      setJoinCode("");
      fetchClassrooms();
    } else {
      setError(data.error);
    }
  };

  if (status === "loading") return <div className="p-8 text-blue-600 font-bold animate-pulse">Entering Portal...</div>;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">My Classes</h2>
            <p className="text-gray-500 font-medium">Access your lessons and check assessments</p>
          </div>
          
          <Dialog open={showJoinModal} onOpenChange={setShowJoinModal}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2">
                <Search size={20} /> Join New Class
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[400px] rounded-[2rem] border-none shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black">Join Classroom</DialogTitle>
                <DialogDescription className="font-medium text-gray-500">
                  Enter the 6-character classroom code provided by your teacher.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={joinClassroom} className="space-y-6 py-4 text-center">
                <div className="space-y-2">
                   {error && <p className="text-red-500 text-xs font-bold bg-red-50 py-2 rounded-lg">{error}</p>}
                  <Input
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder="CODE12"
                    className="h-16 text-center text-3xl font-black tracking-[0.5em] bg-gray-50 border-none rounded-2xl uppercase"
                    maxLength={6}
                    required
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-100">
                    Join Classroom
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classrooms.map((cls) => (
            <Card key={cls._id} className="border-none shadow-xl shadow-gray-200/50 rounded-[2rem] overflow-hidden group hover:shadow-2xl hover:shadow-blue-600/5 transition-all duration-500">
              <CardHeader className="bg-white pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <BookOpen size={24} />
                  </div>
                  <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none font-bold rounded-lg px-3">Active</Badge>
                </div>
                <CardTitle className="text-xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">{cls.name}</CardTitle>
                <CardDescription className="text-gray-400 font-medium line-clamp-2 mt-2">{cls.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-50 text-gray-500">
                   <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <User size={16} className="text-gray-400" />
                   </div>
                   <span className="text-xs font-bold">Managed by Teacher</span>
                </div>
              </CardContent>

              <CardFooter className="bg-gray-50/50 p-6">
                <Link href={`/classroom/${cls._id}`} className="w-full">
                  <Button className="w-full bg-white hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-100 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2">
                    Enter Classroom <ArrowRight size={16} />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
