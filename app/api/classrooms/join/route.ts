import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Classroom from "@/models/Classroom";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "student") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { code } = await req.json();
    await connectDB();

    const classroom = await Classroom.findOne({ code });
    if (!classroom) {
      return NextResponse.json({ error: "Invalid classroom code" }, { status: 404 });
    }

    if (classroom.students.includes(session.user.id)) {
      return NextResponse.json({ error: "Already joined" }, { status: 400 });
    }

    classroom.students.push(session.user.id);
    await classroom.save();

    return NextResponse.json({ message: "Joined successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
