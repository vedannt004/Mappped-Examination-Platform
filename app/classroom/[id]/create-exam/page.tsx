"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Plus, Trash2, ArrowLeft, Brain, Code, FileText, Clock, Calendar, CheckCircle2, LayoutGrid, Settings2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function CreateExam() {
  const { id: classId } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [examType, setExamType] = useState<string>("mcq");
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState(60);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [questions, setQuestions] = useState<any[]>([{ questionText: "", options: ["", "", "", ""], correctAnswer: "", points: 1, testCases: [] }]);

  const addQuestion = () => {
    setQuestions([...questions, { questionText: "", options: ["", "", "", ""], correctAnswer: "", points: 1, testCases: [] }]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const newQuestions = [...questions];
    newQuestions[index][field] = value;
    setQuestions(newQuestions);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/exams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          title, 
          classId, 
          type: examType, 
          duration, 
          startTime: new Date(startTime), 
          endTime: new Date(endTime), 
          questions 
        }),
      });

      if (res.ok) {
        router.push(`/classroom/${classId}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto pb-20">
        {/* Header Actions */}
        <div className="flex items-center justify-between mb-8">
           <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-bold transition-all group">
             <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
               <ArrowLeft size={18} />
             </div>
             Discard Draft
           </button>
           
           <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-white border-blue-100 text-blue-600 font-bold py-1 px-4 rounded-lg">Draft Auto-Saved</Badge>
              <Button 
                onClick={handleSubmit} 
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm px-8 h-12 shadow-xl shadow-blue-100"
              >
                {loading ? "Publishing..." : "Publish Assessment"}
              </Button>
           </div>
        </div>

        {/* Builder Layout */}
        <div className="space-y-10">
          <section>
            <div className="flex items-center gap-3 mb-6">
               <div className="bg-blue-50 p-2 rounded-xl text-blue-600">
                  <Settings2 size={20} />
               </div>
               <h2 className="text-xl font-black text-gray-900 tracking-tight">Assessment Configuration</h2>
            </div>
            
            <Card className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] overflow-hidden">
               <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Title</Label>
                          <Input 
                            placeholder="e.g. Data Structures & Algorithms Quiz" 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white font-bold"
                          />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Duration (Min)</Label>
                             <div className="relative">
                                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <Input 
                                  type="number" 
                                  value={duration}
                                  onChange={(e) => setDuration(parseInt(e.target.value))}
                                  className="h-14 pl-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white font-bold"
                                />
                             </div>
                          </div>
                          <div className="space-y-2">
                             <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Type</Label>
                             <Select value={examType} onValueChange={setExamType}>
                                <SelectTrigger className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 font-bold">
                                   <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                                   <SelectItem value="mcq" className="font-bold py-3 focus:bg-blue-50 focus:text-blue-600">Multiple Choice (MCQ)</SelectItem>
                                   <SelectItem value="subjective" className="font-bold py-3 focus:bg-blue-50 focus:text-blue-600">Subjective Response</SelectItem>
                                   <SelectItem value="dsa" className="font-bold py-3 focus:bg-blue-50 focus:text-blue-600">Coding (DSA)</SelectItem>
                                </SelectContent>
                             </Select>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <div className="space-y-2">
                          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Schedule Window</Label>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <Input 
                                  type="datetime-local" 
                                  value={startTime}
                                  onChange={(e) => setStartTime(e.target.value)}
                                  className="h-14 pl-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white font-bold text-xs"
                                />
                             </div>
                             <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <Input 
                                  type="datetime-local" 
                                  value={endTime}
                                  onChange={(e) => setEndTime(e.target.value)}
                                  className="h-14 pl-12 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white font-bold text-xs"
                                />
                             </div>
                          </div>
                       </div>
                       <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-50">
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Proctoring</p>
                          <p className="text-xs font-medium text-blue-400 leading-relaxed">AI behavioral monitoring, clipboard tracking, and tab-switch detection will be enabled for this assessment.</p>
                       </div>
                    </div>
                  </div>
               </CardContent>
            </Card>
          </section>

          {/* Question Builder */}
          <section>
             <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                   <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600">
                      <LayoutGrid size={20} />
                   </div>
                   <h2 className="text-xl font-black text-gray-900 tracking-tight">Question Builder ({questions.length})</h2>
                </div>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={addQuestion}
                  className="rounded-xl border-gray-100 font-bold hover:bg-gray-50"
                >
                  <Plus size={18} className="mr-2" /> Add Question
                </Button>
             </div>

             <div className="space-y-8">
                {questions.map((q, qIndex) => (
                  <Card key={qIndex} className="border-none shadow-xl shadow-gray-200/50 rounded-[2.5rem] group relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <CardHeader className="flex flex-row items-center justify-between pb-4">
                       <CardTitle className="flex items-center gap-4">
                          <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm"># {qIndex + 1}</span>
                          <Badge variant="secondary" className="bg-blue-50 text-blue-600 font-bold border-none">Question Content</Badge>
                       </CardTitle>
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeQuestion(qIndex)}
                        className="text-gray-300 hover:text-red-500 rounded-full"
                       >
                         <Trash2 size={20} />
                       </Button>
                    </CardHeader>
                    
                    <CardContent className="px-8 pb-10 flex flex-col gap-8">
                       <div className="space-y-4">
                          <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Question Prompt</Label>
                          <Textarea 
                            placeholder="Type your question here..." 
                            value={q.questionText}
                            onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                            className="min-h-[120px] rounded-[2rem] border-gray-100 bg-gray-50/50 focus:bg-white font-medium p-6"
                          />
                       </div>

                       {examType === "mcq" && (
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {q.options.map((opt: string, oIndex: number) => (
                              <div key={oIndex} className="space-y-2 group/opt relative">
                                 <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-6">Option {oIndex + 1}</Label>
                                 <div className="flex items-center gap-3">
                                    <button 
                                      type="button"
                                      onClick={() => updateQuestion(qIndex, 'correctAnswer', opt)}
                                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                                        q.correctAnswer === opt && opt !== "" 
                                        ? 'bg-blue-600 border-blue-600 text-white' 
                                        : 'bg-white border-gray-100 text-transparent'
                                      }`}
                                    >
                                       <CheckCircle2 size={14} strokeWidth={3} />
                                    </button>
                                    <Input 
                                      value={opt}
                                      onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                      className="h-12 rounded-xl border-gray-100 bg-gray-50/50 focus:bg-white font-bold"
                                      placeholder={`Enter option ${oIndex + 1}...`}
                                    />
                                 </div>
                              </div>
                            ))}
                         </div>
                       )}

                       {examType === "dsa" && (
                         <div className="bg-orange-50/50 p-8 rounded-[2rem] border border-orange-50 space-y-6">
                            <div className="flex items-center gap-2">
                               <Code size={18} className="text-orange-500" />
                               <span className="text-sm font-black text-orange-600 uppercase tracking-widest">Test Case Engineering</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <div className="space-y-4">
                                  <Label className="text-[10px] font-black text-orange-400 uppercase tracking-widest ml-1">Input Sample</Label>
                                  <Textarea 
                                    placeholder="Standard input string/format..." 
                                    className="bg-white/80 border-orange-100 rounded-2xl"
                                    onChange={(e) => updateQuestion(qIndex, 'testCases', [{ input: e.target.value, expectedOutput: q.testCases[0]?.expectedOutput }])}
                                  />
                               </div>
                               <div className="space-y-4">
                                  <Label className="text-[10px] font-black text-orange-400 uppercase tracking-widest ml-1">Expected Output</Label>
                                  <Textarea 
                                    placeholder="Resulting output string/format..." 
                                    className="bg-white/80 border-orange-100 rounded-2xl"
                                    onChange={(e) => updateQuestion(qIndex, 'testCases', [{ input: q.testCases[0]?.input, expectedOutput: e.target.value }])}
                                  />
                               </div>
                            </div>
                         </div>
                       )}
                    </CardContent>
                  </Card>
                ))}
             </div>

             <div className="mt-10 flex justify-center">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={addQuestion}
                  className="rounded-2xl border-dashed border-2 border-gray-200 h-20 w-full max-w-md font-bold text-gray-400 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="bg-gray-100 p-2 rounded-xl mr-4 group-hover:bg-blue-100 transition-colors">
                     <Plus size={20} />
                  </div>
                  Add Another Question to Builder
                </Button>
             </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
