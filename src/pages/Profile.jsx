import { useEffect, useState } from "react";
import api, { getErrorMessage, pickList } from "../services/api.js";
import { getId, useCurrentUser } from "../services/helpers.js";
import Avatar from "../components/Avatar.jsx";
import PostCard from "../components/PostCard.jsx";

export default function Profile() {
  const user = useCurrentUser();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    async function loadMyPosts() {
      setError("");
      try {
        const res = await api.get("/posts/feed?only=me&page=1&limit=50");
        setPosts(pickList(res, "posts"));
      } catch {
        // لو الـ feed مش شغال بنجيب كل البوستات ونفلتر بتاعتي
        try {
          const res = await api.get("/posts?page=1&limit=100");
          const mine = pickList(res, "posts").filter((p) => {
            const owner = p.user;
            return (typeof owner === "object" ? getId(owner) : owner) === getId(user);
          });
          setPosts(mine);
        } catch (err) {
          setError(getErrorMessage(err));
        }
      } finally {
        setLoading(false);
      }
    }
    loadMyPosts();
  }, [user]);

  function handleUpdated(updatedPost) {
    setPosts((old) => old.map((p) => (getId(p) === getId(updatedPost) ? updatedPost : p)));
  }

  function handleDeleted(postId) {
    setPosts((old) => old.filter((p) => getId(p) !== postId));
  }

  if (!user) return <p>Loading profile...</p>;

  return (
    <div>
      <div className="card profile">
        <Avatar user={user} />
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          {user.gender && <p>Gender: {user.gender}</p>}
          {user.dateOfBirth && <p>Birth date: {String(user.dateOfBirth).slice(0, 10)}</p>}
        </div>
      </div>

      <h3>My posts</h3>

      {error && <p className="alert">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && !error && posts.length === 0 && <p>You have no posts yet.</p>}

      {posts.map((post) => (
        <PostCard
          key={getId(post)}
          post={post}
          currentUserId={getId(user)}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      ))}
    </div>
  );
}
