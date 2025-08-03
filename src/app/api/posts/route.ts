import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, res: NextResponse) {
  const data = await req.json();
  if (data) {
    try {
      const blog = await prisma.blog.create({
        data: { ...data },
      });
      return NextResponse.json(
        { msg: "Successfully created post", data: blog },
        { status: 200 }
      );
    } catch (error) {
      return NextResponse.json(
        { msg: "Internal server error" },
        { status: 500 }
      );
    }
  } else {
    return NextResponse.json(
      { msg: "All fields are required" },
      { status: 400 }
    );
  }
}

export async function GET() {
  try {
    const allBlogs = await prisma.blog.findMany();
    return NextResponse.json(
      { msg: "Successfully created post", data: allBlogs },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json({ msg: "Internal server error" }, { status: 500 });
  }
}
