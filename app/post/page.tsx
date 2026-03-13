type Post = {
  id: number;
  title: string;
  content: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });

  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <div style={{ padding: 20 }}>
      <h1>Posts</h1>

      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            <b>{p.title}</b>
            <p>{p.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}