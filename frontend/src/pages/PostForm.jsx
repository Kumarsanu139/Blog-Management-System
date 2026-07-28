import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import client from "../api/client.js";
import { useToast } from "../context/ToastContext.jsx";
import Card from "../components/ui/Card.jsx";
import Input from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";

export default function PostForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      client
        .get(`/posts/${id}/`)
        .then((res) => {
          setTitle(res.data.title);
          setContent(res.data.content);
        })
        .catch(() => {
          setError("Could not load post details.");
          addToast("Error fetching post data.", "error");
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit, addToast]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isEdit) {
        await client.put(`/posts/${id}/`, { title, content });
        addToast("Post updated successfully!", "success");
        navigate(`/posts/${id}`);
      } else {
        const res = await client.post("/posts/", { title, content });
        addToast("Post published successfully!", "success");
        navigate(`/posts/${res.data.id}`);
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Could not save the post. Check your input."
      );
      addToast("Failed to save post. Please review inputs.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-6 space-y-6">
        <div className="h-6 w-24 bg-border-base animate-pulse rounded-lg" />
        <Card className="space-y-4">
          <div className="h-8 w-1/3 bg-border-base animate-pulse rounded-lg" />
          <div className="h-12 w-full bg-border-base animate-pulse rounded-lg" />
          <div className="h-40 w-full bg-border-base animate-pulse rounded-lg" />
          <div className="flex gap-2">
            <div className="h-10 w-24 bg-border-base animate-pulse rounded-lg" />
            <div className="h-10 w-24 bg-border-base animate-pulse rounded-lg" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6 animate-fadeIn">
      {/* Back button/Cancel link */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-hover transition-colors focus:outline-none"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to previous page
      </button>

      <Card className="shadow-md border border-border-base">
        <h1 className="text-3xl font-extrabold tracking-tight text-text-base mb-2">
          {isEdit ? "Edit Blog Post" : "Create New Post"}
        </h1>
        <p className="text-sm text-text-secondary mb-6">
          {isEdit
            ? "Modify your post details and update your published content."
            : "Share your thoughts. Complete the title and content to publish."}
        </p>

        {error && (
          <div className="mb-5 p-3 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/20 text-xs font-semibold text-state-error flex gap-2 items-center animate-fadeIn">
            <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your blog post a catchy title..."
            required
            maxLength={200}
            disabled={submitting}
          />

          <Input
            label="Post Content"
            textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your story here... Markdown is supported by paragraph breaks."
            required
            rows={12}
            disabled={submitting}
          />

          <div className="flex items-center gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
            >
              {isEdit ? "Update Post" : "Publish Post"}
            </Button>
            
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              disabled={submitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
