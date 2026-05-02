import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import connectDB from "@/lib/db";
import Classroom from "@/models/Classroom";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, description } = await req.json();
    await connectDB();

    const code = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6 chars

    const newClassroom = new Classroom({
      name,
      description,
      code,
      adminId: session.user.id,
    });

    await newClassroom.save();

    return NextResponse.json(newClassroom, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    let classrooms;
    if (session.user.role === "admin") {
      classrooms = await Classroom.find({ adminId: session.user.id });
    } else {
      classrooms = await Classroom.find({ students: session.user.id });
    }

    return NextResponse.json(classrooms);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
