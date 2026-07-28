import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import client from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";
import CommentSection from "../components/CommentSection.jsx";
import Button from "../components/ui/Button.jsx";
import Modal from "../components/ui/Modal.jsx";
import { PostDetailSkeleton } from "../components/ui/Skeleton.jsx";

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadPost = useCallback(() => {
    return client
      .get(`/posts/${id}/`)
      .then((res) => setPost(res.data))
      .catch(() => setError("Post not found."));
  }, [id]);

  useEffect(() => {
    loadPost().finally(() => setLoading(false));
  }, [loadPost]);

  const handleDeletePost = async () => {
    setDeleting(true);
    try {
      await client.delete(`/posts/${id}/`);
      addToast("Post deleted successfully.", "success");
      navigate("/");
    } catch {
      addToast("Failed to delete post. Please try again.", "error");
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) return <PostDetailSkeleton />;

  if (error) {
    return (
      <div className="max-w-md mx-auto my-12 text-center">
        <div className="p-4 rounded-2xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-state-error mb-4 font-semibold text-sm">
          {error}
        </div>
        <Link to="/">
          <Button variant="secondary">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  if (!post) return null;

  const isAuthor = user?.id === post.author;

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6 animate-fadeIn">
      {/* Back button link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-hover transition-colors"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to posts
      </Link>

      {/* Main post body card */}
      <article className="rounded-3xl border border-border-base bg-bg-surface p-6 md:p-8 shadow-sm">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-base leading-tight">
            {post.title}
          </h1>

          {/* Author/Date and Action buttons bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-border-base/50 text-sm text-text-muted">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary font-bold text-[10px]">
                {post.author_username ? post.author_username[0].toUpperCase() : "U"}
              </div>
              <span>by <strong className="text-text-secondary">@{post.author_username}</strong></span>
            </div>
            
            {isAuthor && (
              <div className="flex items-center gap-2">
                <Link to={`/posts/${post.id}/edit`}>
                  <Button variant="secondary" size="sm">
                    <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-2.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Edit
                  </Button>
                </Link>
                <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
                  <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </Button>
              </div>
            )}
          </div>

          {/* Post Content */}
          <p className="whitespace-pre-wrap text-text-secondary leading-relaxed pt-3 text-base">
            {post.content}
          </p>
        </div>
      </article>

      {/* Inline comments section */}
      <CommentSection
        postId={post.id}
        comments={post.comments || []}
        onChange={loadPost}
      />

      {/* Delete confirmation modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeletePost}
        confirmText="Delete Post"
        loading={deleting}
        title="Delete Blog Post"
      >
        Are you sure you want to delete this blog post? This action is permanent and cannot be undone. All comments on this post will be deleted as well.
      </Modal>
    </div>
  );
}
