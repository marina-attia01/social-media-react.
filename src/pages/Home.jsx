import { useEffect, useState } from "react";
import api, { getErrorMessage, pickList } from "../services/api.js";
import { buildFormData, getId, useCurrentUser } from "../services/helpers.js";
import PostCard from "../components/PostCard.jsx";
import PostForm from "../components/PostForm.jsx";

const LIMIT = 10;

export default function Home() {
  const currentUser = useCurrentUser();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadPosts(pageNumber) {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/posts?page=${pageNumber}&limit=${LIMIT}`);
      const list = pickList(res, "posts");
      setPosts((old) => (pageNumber === 1 ? list : [...old, ...list]));
      setHasMore(list.length === LIMIT);
      setPage(pageNumber);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPosts(1);
  }, []);

  async function handleCreate({ body, image }) {
    await api.post("/posts", buildFormData({ body, image }));
    // بنعمل refresh للبوستات عشان البوست الجديد يظهر ومعاه كل بياناته
    await loadPosts(1);
  }

  function handleUpdated(updatedPost) {
    setPosts((old) => old.map((p) => (getId(p) === getId(updatedPost) ? updatedPost : p)));
  }

  function handleDeleted(postId) {
    setPosts((old) => old.filter((p) => getId(p) !== postId));
  }

  return (
    <div>
      <div className="card">
        <h3>Create post</h3>
        <PostForm submitLabel="Post" onSubmit={handleCreate} />
      </div>

      <h2>All posts</h2>

      {error && <p className="alert">{error}</p>}

      {posts.map((post) => (
        <PostCard
          key={getId(post)}
          post={post}
          currentUserId={getId(currentUser)}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      ))}

      {!loading && !error && posts.length === 0 && <p>No posts yet.</p>}
      {loading && <p>Loading...</p>}

      {hasMore && !loading && (
        <button className="btn btn-outline" onClick={() => loadPosts(page + 1)}>
          Load more
        </button>
      )}
    </div>
  );
}
