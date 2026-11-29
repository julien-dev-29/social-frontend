import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("session_id");
  console.log(sessionId);

  const data = await fetch("http://localhost:8081/api/posts", {
    headers: {
      Cookie: `session_id=${sessionId}`,
    },
  });
  const posts = await data.json();
  console.log(posts);

  return (
    <div>
      <h1>Posts</h1>
      {/* <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul> */}
    </div>
  );
}
