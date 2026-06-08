// app/api/lib/storage.ts
import fs from "fs";
import path from "path";

// Locate the JSON file path in the root data folder
const filePath = path.join(process.cwd(), "data", "blogs.json");

export interface Blog {
  id: string;
  title: string;
  content: string;
}

// Read data from the file
export function getBlogs(): Blog[] {
  try {
    const fileData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    // Return empty array if file doesn't exist yet
    return [];
  }
}

// Save data back to the file
export function saveBlogs(blogs: Blog[]): void {
  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2), "utf8");
}
