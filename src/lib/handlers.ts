import { prisma } from "./prisma";

export async function getAllBlogs(){
    try{
      const allBlogs = await prisma.blog.findMany();
      return allBlogs;
    }catch(error){
        console.log(error);
        return [];
    }
}

export async function getBlogsBySlug(){
  try{
    const blogs = await prisma.blog.findMany({
        select:{
            slug:true
        }
    });
    return blogs;
  }catch(error){
    console.log(error);
    return [];
  }
}

export async function getBlog(slug:string){
    try{
      const blog = await prisma.blog.findUnique({
        where:{
            slug:slug
        }
      });
      return blog;
    }catch(error){
        console.log(error);
        return [];
    }
}