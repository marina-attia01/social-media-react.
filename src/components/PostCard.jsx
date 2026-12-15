import { useState } from "react";
import { Link } from "react-router-dom";
import api, { getErrorMessage } from "../services/api.js";
import { buildFormData, formatDate, getId, getOwner } from "../services/helpers.js";
import Avatar from "./Avatar.jsx";
import PostForm from "./PostForm.jsx";

export default function PostCard({ post, currentUserId, onUpdated, onDeleted, showLink = true }) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const postId = getId(post);
  const owner = getOwner(post);
  const isMine = currentUserId && getId(owner) === currentUserId;
  const commentsCount = post.commentsCount ?? post.comments?.length;

  async function handleUpdate({ body, image }) {
    const res = await api.put(`/posts/${postId}`, buildFormData({ body, image }));
    const updated = res.data?.data?.post || res.data?.data;
    // لو السيرفر مارجعش البوست كامل نحدث النص بس
    onUpdated({ ...post, ...(updated && updated.body ? updated : { body }) });
    setIsEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm("Delete this post?")) return;
    setError("");
    try {
      await api.delete(`/posts/${postId}`);
      onDeleted(postId);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <article className="card post">
      <div className="post-header">
        <Avatar user={owner} />
        <div>
          <strong>{owner.name || "Unknown user"}</strong>
          <small>{formatDate(post.createdAt)}</small>
        </div>
      </div>

      {error && <p className="alert">{error}</p>}

      {isEditing ? (
        <PostForm
          defaultBody={post.body}
          submitLabel="Save"
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          {post.body && <p className="post-body">{post.body}</p>}
          {post.image && <img className="post-image" src={post.image} alt="post" />}
        </>
      )}

      <div className="post-footer">
        {showLink && (
          <Link to={`/posts/${postId}`}>
            {commentsCount !== undefined ? `${commentsCount} comments` : "View comments"}
          </Link>
        )}
        {isMine && !isEditing && (
          <div className="row">
            <button className="btn btn-small" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="btn btn-small btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
