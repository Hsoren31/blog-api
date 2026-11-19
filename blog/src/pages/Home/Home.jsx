import { usePosts } from "../../hooks/usePosts";
import PostList from "../../components/PostList";
import "./Home.css";

export default function Home() {
  const { posts, loading, error } = usePosts();

  if (loading) return <h2>Loading...</h2>;

  return (
    <section id="home">
      {error && <p>{error}</p>}
      <PostList posts={posts} />
    </section>
  );
}
