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
import { Plus, BookOpen, Users, LogOut, Copy, Check, MoreVertical } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [className, setClassName] = useState("");
  const [classDesc, setClassDesc] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session?.user?.role !== "admin" && status === "authenticated") router.push("/dashboard/student");
    fetchClassrooms();
  }, [status, session]);

  const fetchClassrooms = async () => {
    const res = await fetch("/api/classrooms");
    const data = await res.json();
    if (res.ok) setClassrooms(data);
  };

  const createClassroom = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/classrooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: className, description: classDesc }),
    });
    if (res.ok) {
      setShowCreateModal(false);
      setClassName("");
      setClassDesc("");
      fetchClassrooms();
    }
  };

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (status === "loading") return <div className="p-8 text-blue-600 font-bold animate-pulse">Initializing Hub...</div>;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">My Classrooms</h2>
            <p className="text-gray-500 font-medium">Manage your students and assessments</p>
          </div>
          
          <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 rounded-2xl font-bold shadow-lg shadow-blue-100 flex items-center gap-2">
                <Plus size={20} /> Create New Class
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-none shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black">Create Classroom</DialogTitle>
                <DialogDescription className="font-medium text-gray-500">
                  Fill in the details to start your new classroom.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={createClassroom} className="space-y-6 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Class Name</label>
                  <Input
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="e.g. Advanced Mathematics"
                    className="h-12 bg-gray-50 border-none rounded-xl font-medium"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Description</label>
                  <Input
                    value={classDesc}
                    onChange={(e) => setClassDesc(e.target.value)}
                    placeholder="Brief overview of the class"
                    className="h-12 bg-gray-50 border-none rounded-xl font-medium"
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-100">
                    Create Classroom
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
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-900 rounded-full">
                    <MoreVertical size={20} />
                  </Button>
                </div>
                <CardTitle className="text-xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">{cls.name}</CardTitle>
                <CardDescription className="text-gray-400 font-medium line-clamp-2 mt-2">{cls.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center gap-4 py-4 border-t border-gray-50">
                   <div className="flex -space-x-3 overflow-hidden">
                      {[1,2,3].map(i => (
                        <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                           {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                      {cls.students.length > 3 && (
                        <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-blue-50 flex items-center justify-center text-[10px] font-bold text-blue-600">
                           +{cls.students.length - 3}
                        </div>
                      )}
                   </div>
                   <span className="text-xs font-bold text-gray-500">{cls.students.length} Students enrolled</span>
                </div>
              </CardContent>

              <CardFooter className="bg-gray-50/50 p-6 flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Code:</span>
                  <span className="text-xs font-bold text-blue-600">{cls.code}</span>
                  <button onClick={() => handleCopy(cls.code, cls._id)} className="text-gray-300 hover:text-blue-600 transition-colors">
                    {copiedId === cls._id ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                  </button>
                </div>
                
                <Link href={`/classroom/${cls._id}`}>
                  <Button size="sm" className="bg-white hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-100 rounded-xl font-bold transition-all shadow-sm">
                    Manage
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
