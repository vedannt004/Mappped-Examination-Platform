import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Submission from "@/models/Submission";
import Exam from "@/models/Exam";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get("studentId");
  const examId = searchParams.get("examId");
  const classId = searchParams.get("classId");

  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();

    if (classId && session.user.role === "admin") {
      // Get classroom-wide performance (Admin view)
      const exams = await Exam.find({ classId });
      const examIds = exams.map(e => e._id);
      const submissions = await Submission.find({ examId: { $in: examIds } }).populate("studentId", "name email");
      
      // Aggregate data by student
      const studentMap: any = {};
      submissions.forEach((sub: any) => {
        const student = sub.studentId;
        if (!student) return;
        const sid = student._id.toString();
        if (!studentMap[sid]) {
          studentMap[sid] = {
            _id: sid,
            name: student.name,
            email: student.email,
            totalExams: 0,
            totalScore: 0,
            totalMaxScore: 0,
          };
        }
        studentMap[sid].totalExams += 1;
        studentMap[sid].totalScore += sub.score || 0;
        studentMap[sid].totalMaxScore += sub.maxScore || 100;
      });
      
      return NextResponse.json(Object.values(studentMap));
    }

    if (examId && session.user.role === "admin") {
      // Get all submissions for a specific exam (Admin view)
      const submissions = await Submission.find({ examId }).populate("studentId", "name email");
      return NextResponse.json(submissions);
    }

    if (studentId) {
       // Get performance trend for a specific student (Admin or Student view)
       if (session.user.role === "student" && session.user.id !== studentId) {
          return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
       }
       
       let query: any = { studentId };
       if (classId) {
         const exams = await Exam.find({ classId });
         query.examId = { $in: exams.map(e => e._id) };
       }

       const submissions = await Submission.find(query)
          .populate("examId", "title type createdAt")
          .sort({ submittedAt: 1 });
          
       return NextResponse.json(submissions);
    }

    return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
