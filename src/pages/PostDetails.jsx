import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage, pickList } from "../services/api.js";
import { buildFormData, getId, useCurrentUser } from "../services/helpers.js";
import PostCard from "../components/PostCard.jsx";
import CommentCard from "../components/CommentCard.jsx";
import CommentForm from "../components/CommentForm.jsx";

export default function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const currentUser = useCurrentUser();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadComments() {
    const res = await api.get(`/posts/${postId}/comments?page=1&limit=50`);
    setComments(pickList(res, "comments"));
  }

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError("");
      try {
        // بنحاول نجيب البوست لوحده، ولو الـ endpoint مش موجود بندور عليه في اللستة
        let foundPost = null;
        try {
          const res = await api.get(`/posts/${postId}`);
          foundPost = res.data?.data?.post || res.data?.data;
        } catch {
          const res = await api.get("/posts?page=1&limit=100");
          foundPost = pickList(res, "posts").find((p) => getId(p) === postId);
        }
        if (!foundPost) {
          setError("Post not found");
        } else {
          setPost(foundPost);
          await loadComments();
        }
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [postId]);

  async function handleCreateComment(content) {
    await api.post(`/posts/${postId}/comments`, buildFormData({ content }));
    await loadComments();
  }

  function handleCommentUpdated(updated) {
    setComments((old) => old.map((c) => (getId(c) === getId(updated) ? updated : c)));
  }

  function handleCommentDeleted(commentId) {
    setComments((old) => old.filter((c) => getId(c) !== commentId));
  }

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <div>
        <p className="alert">{error}</p>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">← Back</Link>

      <PostCard
        post={post}
        currentUserId={getId(currentUser)}
        showLink={false}
        onUpdated={setPost}
        onDeleted={() => navigate("/")}
      />

      <div className="card">
        <h3>Comments ({comments.length})</h3>

        <CommentForm submitLabel="Comment" onSubmit={handleCreateComment} />

        {comments.length === 0 && <p>No comments yet.</p>}

        {comments.map((comment) => (
          <CommentCard
            key={getId(comment)}
            comment={comment}
            postId={postId}
            currentUserId={getId(currentUser)}
            onUpdated={handleCommentUpdated}
            onDeleted={handleCommentDeleted}
          />
        ))}
      </div>
    </div>
  );
}
