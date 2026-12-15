import { useState } from "react";
import api, { getErrorMessage } from "../services/api.js";
import { buildFormData, formatDate, getId, getOwner } from "../services/helpers.js";
import Avatar from "./Avatar.jsx";
import CommentForm from "./CommentForm.jsx";

export default function CommentCard({ comment, postId, currentUserId, onUpdated, onDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const commentId = getId(comment);
  const owner = getOwner(comment);
  const isMine = currentUserId && getId(owner) === currentUserId;

  async function handleUpdate(content) {
    await api.put(`/posts/${postId}/comments/${commentId}`, buildFormData({ content }));
    onUpdated({ ...comment, content });
    setIsEditing(false);
  }

  async function handleDelete() {
    if (!window.confirm("Delete this comment?")) return;
    setError("");
    try {
      await api.delete(`/posts/${postId}/comments/${commentId}`);
      onDeleted(commentId);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="comment">
      <Avatar user={owner} />
      <div className="comment-content">
        <strong>{owner.name || "Unknown user"}</strong>
        <small>{formatDate(comment.createdAt)}</small>

        {error && <p className="alert">{error}</p>}

        {isEditing ? (
          <CommentForm
            defaultContent={comment.content}
            submitLabel="Save"
            onSubmit={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <p>{comment.content}</p>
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
    </div>
  );
}
