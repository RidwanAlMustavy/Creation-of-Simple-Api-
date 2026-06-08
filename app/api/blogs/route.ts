// app/api/blogs/route.ts
import { NextResponse } from "next/server";
import { getBlogs, saveBlogs, Blog } from "../lib/storage";

// 🟢 READ: Get all blogs
export async function GET() {
  const blogs = getBlogs();
  return NextResponse.json(blogs, { status: 200 });
}

// 🔵 CREATE: Add a new blog
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content } = body;

    // Strict Data Validation
    if (!title || !content) {
      return NextResponse.json(
        { error: "Bad Request: Title and Content are required fields." },
        { status: 400 },
      );
    }

    const blogs = getBlogs();

    // Construct the new item
    const newBlog: Blog = {
      id: Date.now().toString(), // Generates a unique string timestamp ID
      title,
      content,
    };

    blogs.push(newBlog);
    saveBlogs(blogs);

    return NextResponse.json(
      { message: "Blog created successfully!", data: newBlog },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error: Invalid payload structured received." },
      { status: 500 },
    );
  }
}
