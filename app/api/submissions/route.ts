import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Submission from "@/models/Submission";
import Exam from "@/models/Exam";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "student") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { examId, answers, proctoringLogs } = await req.json();
    await connectDB();

    const exam = await Exam.findById(examId);
    if (!exam) return NextResponse.json({ error: "Exam not found" }, { status: 404 });

    // Simple MCQ grading logic
    let score = 0;
    if (exam.type === "mcq") {
      answers.forEach((ans: any) => {
        const q = exam.questions[ans.questionIndex];
        if (q && q.correctAnswer === ans.answerText) {
          score += q.points || 1;
        }
      });
    }

    const submission = new Submission({
      examId,
      studentId: session.user.id,
      answers,
      proctoringLogs,
      score,
      maxScore: exam.questions.reduce((acc: number, q: any) => acc + (q.points || 1), 0),
      status: exam.type === "mcq" ? "graded" : "pending",
    });

    await submission.save();

    return NextResponse.json(submission, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
