import { useState } from "react";
import client from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import Button from "./ui/Button.jsx";
import Input from "./ui/Input.jsx";
import Modal from "./ui/Modal.jsx";
import EmptyState from "./ui/EmptyState.jsx";

export default function CommentSection({ postId, comments, onChange }) {
  const { user } = useAuth();
  const { addToast } = useToast();
  
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [error, setError] = useState("");
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const addComment = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setError("");
    setSubmitting(true);
    try {
      await client.post(`/posts/${postId}/comments/`, { content });
      setContent("");
      addToast("Comment posted!", "success");
      onChange();
    } catch {
      setError("Could not post comment.");
      addToast("Failed to post comment.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const saveEdit = async (id) => {
    if (!editContent.trim()) return;
    try {
      await client.patch(`/comments/${id}/`, { content: editContent });
      setEditingId(null);
      addToast("Comment updated.", "success");
      onChange();
    } catch {
      addToast("Could not update comment.", "error");
    }
  };

  const triggerDelete = (id) => {
    setCommentToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDeleteComment = async () => {
    if (!commentToDelete) return;
    setDeleteLoading(true);
    try {
      await client.delete(`/comments/${commentToDelete}/`);
      addToast("Comment deleted.", "success");
      onChange();
    } catch {
      addToast("Could not delete comment.", "error");
    } finally {
      setDeleteLoading(false);
      setShowDeleteModal(false);
      setCommentToDelete(null);
    }
  };

  return (
    <section className="mt-8 pt-8 border-t border-border-base">
      <h3 className="text-xl font-bold text-text-base mb-4">
        Comments ({comments.length})
      </h3>

      {error && (
        <div className="mb-4 p-3 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-xs font-semibold text-state-error animate-fadeIn">
          {error}
        </div>
      )}

      {/* Add comment form */}
      <form onSubmit={addComment} className="flex gap-3 items-start mb-6">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm">
          {user?.username ? user.username[0].toUpperCase() : "U"}
        </div>
        <div className="flex-1 flex flex-col sm:flex-row gap-2.5 items-end">
          <Input
            textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts on this post..."
            required
            rows={2}
            className="flex-1"
            style={{ minHeight: "68px" }}
            disabled={submitting}
          />
          <Button
            type="submit"
            variant="primary"
            loading={submitting}
            className="h-11 shadow-sm w-full sm:w-auto"
          >
            Comment
          </Button>
        </div>
      </form>

      {/* Comments List */}
      {comments.length === 0 ? (
        <EmptyState
          title="No comments yet"
          description="Be the first to share your feedback and join the discussion."
          icon="comments"
        />
      ) : (
        <ul className="space-y-4">
          {comments.map((c) => (
            <li
              key={c.id}
              className="flex gap-3 bg-bg-surface border border-border-base rounded-2xl p-4 shadow-sm"
            >
              {/* User avatar initials */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500 font-bold text-xs mt-0.5">
                {c.author_username ? c.author_username[0].toUpperCase() : "U"}
              </div>

              {/* Comment bubble container */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span className="text-sm font-bold text-text-base">
                    @{c.author_username}
                  </span>
                  
                  {user?.id === c.author && (
                    <div className="flex gap-3 text-xs">
                      {editingId === c.id ? (
                        <>
                          <button
                            className="font-bold text-brand-primary hover:text-brand-hover transition-colors"
                            onClick={() => saveEdit(c.id)}
                          >
                            Save
                          </button>
                          <button
                            className="font-bold text-text-muted hover:text-text-base transition-colors"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="font-bold text-brand-primary hover:text-brand-hover transition-colors"
                            onClick={() => startEdit(c)}
                          >
                            Edit
                          </button>
                          <button
                            className="font-bold text-state-error hover:text-red-600 transition-colors"
                            onClick={() => triggerDelete(c.id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {editingId === c.id ? (
                  <div className="mt-2 flex flex-col sm:flex-row gap-2 items-end">
                    <Input
                      textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      rows={2}
                      className="flex-1"
                      style={{ minHeight: "68px" }}
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => saveEdit(c.id)}
                      className="w-full sm:w-auto"
                    >
                      Save Change
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary leading-relaxed break-words">
                    {c.content}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Comment Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteComment}
        confirmText="Delete Comment"
        loading={deleteLoading}
        title="Delete Comment"
      >
        Are you sure you want to delete this comment? This action is permanent and cannot be undone.
      </Modal>
    </section>
  );
}
