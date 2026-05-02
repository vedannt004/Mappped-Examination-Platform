import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Classroom from "@/models/Classroom";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, content } = await req.json();
    await connectDB();

    const classroom = await Classroom.findById(params.id);
    if (!classroom) return NextResponse.json({ error: "Not found" }, { status: 404 });

    classroom.materials.push({ title, content });
    await classroom.save();

    return NextResponse.json(classroom.materials[classroom.materials.length - 1]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
