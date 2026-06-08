interface Blog {
  id: string;
  title: string;
  content: string;
}

// 🟢 GET Request: Done entirely on the server before hitting the browser
async function getBlogsData() {
  // Use absolute URL when fetching on the server side
  const res = await fetch("http://localhost:3000/api/blogs", {
    cache: "no-store", // This simulates SSR (fetches fresh data every time)
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function BlogsServerPage() {
  const blogs: Blog[] = await getBlogsData();

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Blogs (Fetched via Server Component)
      </h1>
      <div className="space-y-4">
        {blogs.map((blog) => (
          <div key={blog.id} className="border p-4 rounded shadow-sm">
            <h2 className="text-xl font-semibold">{blog.title}</h2>
            <p className="text-gray-400 mt-2">{blog.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
