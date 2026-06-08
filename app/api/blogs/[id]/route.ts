// app/api/blogs/[id]/route.ts
import { NextResponse } from "next/server";
import { getBlogs, saveBlogs } from "../../lib/storage";

interface RouteContext {
  params: Promise<{ id: string }>;
}

// 🟢 READ: Get a single blog by ID
export async function GET(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const blogs = getBlogs();
  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return NextResponse.json(
      { error: `Blog with ID ${id} not found.` },
      { status: 404 },
    );
  }

  return NextResponse.json(blog, { status: 200 });
}

// 	🟡 UPDATE: Modify an existing blog entry via PUT
export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { title, content } = body;

    const blogs = getBlogs();
    const blogIndex = blogs.findIndex((b) => b.id === id);

    if (blogIndex === -1) {
      return NextResponse.json(
        { error: `Blog with ID ${id} not found.` },
        { status: 404 },
      );
    }

    // Update fields conditionally or break out validation if required
    blogs[blogIndex] = {
      id,
      title: title || blogs[blogIndex].title,
      content: content || blogs[blogIndex].content,
    };

    saveBlogs(blogs);

    return NextResponse.json(
      { message: "Blog updated successfully", data: blogs[blogIndex] },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update resource." },
      { status: 500 },
    );
  }
}

// 🔴 DELETE: Remove a specific blog entry
export async function DELETE(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const blogs = getBlogs();
  const blogExists = blogs.some((b) => b.id === id);

  if (!blogExists) {
    return NextResponse.json(
      { error: `Blog with ID ${id} not found.` },
      { status: 404 },
    );
  }

  // Filter out the requested blog matching the ID parameter
  const updatedBlogs = blogs.filter((b) => b.id !== id);
  saveBlogs(updatedBlogs);

  return NextResponse.json(
    { message: `Blog with ID ${id} was deleted successfully.` },
    { status: 200 },
  );
}
