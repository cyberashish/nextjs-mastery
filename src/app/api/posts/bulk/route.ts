import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
  const data = await req.json();
  if(data){
     try{
        const allBlogs = await prisma.blog.createMany({
            data:[...data]
         });
         return NextResponse.json({data:allBlogs , msg:"Successfully created all blogs"},{status:200})
     }catch(error){
        return NextResponse.json({msg:"Internal server error"},{status:500})
     }
  }else{
    return NextResponse.json({msg:"All fields are required"},{status:400})
  }
}